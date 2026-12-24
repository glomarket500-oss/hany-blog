// Vercel Serverless Function: 接收客户提交（需求 / 收货回传）
// 1) 发邮件通知 Vicky（Gmail SMTP）
// 2) 客户勾选"同意公开展示"时，把回传内容写入 COS 的 vicky-data/gallery.js
const crypto = require('crypto');
const tls = require('tls');

/* ---------- COS 预签名 PUT（用于写 gallery.js） ---------- */
function hmacSha1(key, msg) {
  return crypto.createHmac('sha1', String(key)).update(String(msg), 'utf8').digest('hex');
}
function sha1Hex(msg) {
  return crypto.createHash('sha1').update(String(msg), 'utf8').digest('hex');
}
function presignPutUrl({ bucket, region, key, secretId, secretKey, expires }) {
  const host = bucket + '.cos.' + region + '.myqcloud.com';
  const now = Math.floor(Date.now() / 1000);
  const start = now - 60;
  const end = now + (expires || 300);
  const keyTime = start + ';' + end;
  const signKey = hmacSha1(secretKey, keyTime);
  const httpString = 'put\n/' + key + '\n\nhost=' + host + '\n';
  const stringToSign = 'sha1\n' + keyTime + '\n' + sha1Hex(httpString) + '\n';
  const signature = hmacSha1(signKey, stringToSign);
  const params = 'q-sign-algorithm=sha1&q-ak=' + secretId +
    '&q-sign-time=' + keyTime + '&q-key-time=' + keyTime +
    '&q-header-list=host&q-url-param-list=&q-signature=' + signature;
  return 'https://' + host + '/' + key + '?' + params;
}

/* ---------- 极简 SMTP（Gmail 465 TLS） ---------- */
function sendSmtpMail({ host, user, pass, to, cc, subject, text }) {
  host = host || 'smtp.gmail.com';
  return new Promise((resolve, reject) => {
    const socket = tls.connect({ host: host, port: 465, servername: host }, () => {});
    let buf = '';
    let lines = [];
    let queue = [];
    let waiter = null;

    function flush() {
      while (queue.length && waiter) {
        const resp = queue.shift();
        const w = waiter; waiter = null;
        w(null, resp);
      }
    }
    socket.on('data', (d) => {
      buf += d.toString('utf8');
      let idx;
      while ((idx = buf.indexOf('\r\n')) !== -1) {
        const line = buf.slice(0, idx);
        buf = buf.slice(idx + 2);
        lines.push(line);
        const last = line.length >= 4 ? line.charAt(3) !== '-' : true;
        if (last) {
          queue.push(lines.join('\n'));
          lines = [];
        }
      }
      flush();
    });
    socket.on('error', (e) => { if (waiter) { const w = waiter; waiter = null; w(e); } else reject(e); });
    socket.setTimeout(20000, () => { socket.destroy(new Error('SMTP timeout')); });

    function read() {
      return new Promise((res, rej) => {
        if (queue.length) return res(queue.shift());
        waiter = (err, resp) => err ? rej(err) : res(resp);
      });
    }
    function write(s) { socket.write(s + '\r\n'); }
    function expect(resp, code) {
      if (!resp || resp.indexOf(code) !== 0) throw new Error('SMTP unexpected: ' + String(resp || '').replace(/\n/g, ' ').slice(0, 120));
    }

    (async () => {
      try {
        expect(await read(), '220');
        write('EHLO localhost'); expect(await read(), '250');
        write('AUTH LOGIN'); expect(await read(), '334');
        write(Buffer.from(user).toString('base64')); expect(await read(), '334');
        write(Buffer.from(pass).toString('base64')); expect(await read(), '235');
        write('MAIL FROM:<' + user + '>'); expect(await read(), '250');
        write('RCPT TO:<' + to + '>'); expect(await read(), '250');
        if (cc) { write('RCPT TO:<' + cc + '>'); expect(await read(), '250'); }
        write('DATA'); expect(await read(), '354');
        const b64 = Buffer.from(text, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n');
        const msg = [
          'From: ' + user,
          'To: ' + to,
          cc ? 'Cc: ' + cc : null,
          'Subject: =?UTF-8?B?' + Buffer.from(subject, 'utf8').toString('base64') + '?=',
          'MIME-Version: 1.0',
          'Content-Type: text/plain; charset=UTF-8',
          'Content-Transfer-Encoding: base64',
          '',
          b64,
        ].filter(function (x) { return x !== null; }).join('\r\n');
        socket.write(msg + '\r\n.\r\n');
        expect(await read(), '250');
        write('QUIT');
        try { await read(); } catch (e) {}
        socket.end();
        resolve();
      } catch (e) {
        try { socket.destroy(); } catch (e2) {}
        reject(e);
      }
    })();
  });
}

/* ---------- 读/写 gallery.js ---------- */
async function appendGallery(item, env) {
  const host = env.COS_BUCKET + '.cos.' + env.COS_REGION + '.myqcloud.com';
  const key = 'vicky-data/gallery.js';
  const publicUrl = 'https://' + host + '/' + key;
  let list = [];
  try {
    const r = await fetch(publicUrl + '?t=' + Date.now(), { method: 'GET' });
    if (r.ok) {
      const js = await r.text();
      const m = js.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
      if (m) list = JSON.parse(m[1]);
    }
  } catch (e) { list = []; }
  if (!Array.isArray(list)) list = [];
  list.unshift(item);
  if (list.length > 300) list = list.slice(0, 300);
  const body = 'window.VICKY_GALLERY = ' + JSON.stringify(list) + ';\n';
  const url = presignPutUrl({ bucket: env.COS_BUCKET, region: env.COS_REGION, key, secretId: env.TENCENT_SECRET_ID, secretKey: env.TENCENT_SECRET_KEY, expires: 300 });
  const put = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/javascript; charset=utf-8' }, body });
  if (!put.ok) throw new Error('gallery write failed ' + put.status);
}

function str(v, max) {
  return String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max || 2000);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ error: 'method not allowed' }); return; }

  try {
    let body = req.body;
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
    body = body || {};
    if (body.website) { res.status(200).json({ ok: true }); return; } // honeypot

    const env = {
      TENCENT_SECRET_ID: process.env.TENCENT_SECRET_ID,
      TENCENT_SECRET_KEY: process.env.TENCENT_SECRET_KEY,
      COS_BUCKET: process.env.COS_BUCKET,
      COS_REGION: process.env.COS_REGION,
      GMAIL_USER: process.env.GMAIL_USER,
      GMAIL_APP_PASSWORD: process.env.GMAIL_APP_PASSWORD,
      QQMAIL_USER: process.env.QQMAIL_USER,
      QQMAIL_AUTH_CODE: process.env.QQMAIL_AUTH_CODE,
    };
    const canMail = (env.GMAIL_USER && env.GMAIL_APP_PASSWORD) || (env.QQMAIL_USER && env.QQMAIL_AUTH_CODE);
    if (!canMail || !env.COS_BUCKET || !env.TENCENT_SECRET_ID) {
      res.status(500).json({ error: 'server not configured' });
      return;
    }

    const kind = body.kind === 'delivery' ? 'delivery' : 'inquiry';
    const name = str(body.name, 120);
    const company = str(body.company, 160);
    const country = str(body.country, 80);
    const contact = str(body.contact, 200);
    const product = str(body.product, 300);
    const qty = str(body.qty, 120);
    const target = str(body.target, 120);
    const notes = str(body.notes, 4000);
    const order = str(body.order, 120);
    const consent = body.consent === true;

    if (!name || !notes) { res.status(400).json({ error: 'missing fields' }); return; }
    if (kind === 'inquiry' && (!product || !contact)) { res.status(400).json({ error: 'missing fields' }); return; }

    const host = env.COS_BUCKET + '.cos.' + env.COS_REGION + '.myqcloud.com';
    const allowedPrefix = 'https://' + host + '/customer-uploads/';
    const files = (Array.isArray(body.files) ? body.files : []).slice(0, 30).map(function (f) {
      return {
        url: str(f && f.url, 600),
        name: str(f && f.name, 200),
        type: str(f && f.type, 100),
        size: Number(f && f.size) || 0,
      };
    }).filter(function (f) { return f.url.indexOf(allowedPrefix) === 0; });

    const nowIso = new Date().toISOString();
    const kindText = kind === 'delivery' ? '客户回传（收货实拍/反馈）' : '新需求';
    const lines = [
      '网站收到一条' + kindText,
      '',
      '姓名: ' + name,
      '公司: ' + company,
      '国家: ' + country,
      '联系: ' + contact,
      kind === 'inquiry' ? '产品: ' + product : '订单号: ' + order,
      kind === 'inquiry' ? '数量: ' + qty : '',
      kind === 'inquiry' ? '目标价: ' + target : '',
      '说明: ' + notes,
      '同意公开展示: ' + (consent ? '是' : '否'),
      '',
      '文件（' + files.length + '）:',
      files.length ? files.map(function (f) { return '- ' + f.url + (f.name ? '  (' + f.name + ')' : ''); }).join('\n') : '（无）',
      '',
      '提交时间: ' + nowIso,
      '',
      '海哥',
    ].filter(function (x) { return x !== ''; });

    let mailErr = null;
    const providers = [];
    if (env.GMAIL_USER && env.GMAIL_APP_PASSWORD) providers.push({ host: 'smtp.gmail.com', user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD });
    if (env.QQMAIL_USER && env.QQMAIL_AUTH_CODE) providers.push({ host: 'smtp.qq.com', user: env.QQMAIL_USER, pass: env.QQMAIL_AUTH_CODE });
    let mailSent = false;
    for (const p of providers) {
      try {
        await sendSmtpMail({
          host: p.host,
          user: p.user,
          pass: p.pass,
          to: 'vky666@gmail.com',
          cc: '1937174845@qq.com',
          subject: '[' + (kind === 'delivery' ? '客户回传' : '新需求') + '] ' + name + (country ? ' · ' + country : ''),
          text: lines.join('\n'),
        });
        mailSent = true;
        break;
      } catch (e) { mailErr = e; console.error('mail provider failed:', p.host, e && e.message); }
    }
    if (!mailSent) mailErr = mailErr || new Error('no mail provider');

    let galleryErr = null;
    if (consent && kind === 'delivery') {
      try {
        await appendGallery({
          id: crypto.randomBytes(8).toString('hex'),
          date: nowIso.slice(0, 10),
          name: name,
          company: company,
          country: country,
          text: notes,
          files: files.map(function (f) {
            const isVideo = /\.(mp4|mov|m4v|webm|avi|mkv)$/i.test(f.url) || /^video\//i.test(f.type);
            return { url: f.url, type: isVideo ? 'video' : 'image' };
          }),
        }, env);
      } catch (e) { galleryErr = e; }
    }

    if (mailErr && !(consent && kind === 'delivery' && !galleryErr)) {
      res.status(500).json({ error: 'send failed' });
      return;
    }
    res.status(200).json({ ok: true, gallery: consent && kind === 'delivery' && !galleryErr });
  } catch (err) {
    res.status(500).json({ error: 'submit failed' });
  }
};
