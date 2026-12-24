// Vercel Serverless Function: 为"客户上传"生成 COS 预签名 PUT URL
// 浏览器拿到 URL 后直接 PUT 到 COS，不经过 Vercel（因此不限大小）
const crypto = require('crypto');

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
  const end = now + (expires || 1800);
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

const ALLOWED_EXT = ['jpg','jpeg','png','webp','gif','heic','heif','mp4','mov','m4v','webm','avi','mkv'];

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  try {
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch (e) { body = {}; }
    }
    body = body || {};
    const origName = String(body.name || 'file');
    let ext = (origName.split('.').pop() || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!ext || ALLOWED_EXT.indexOf(ext) === -1) ext = 'bin';

    const bucket = process.env.COS_BUCKET;
    const region = process.env.COS_REGION;
    const secretId = process.env.TENCENT_SECRET_ID;
    const secretKey = process.env.TENCENT_SECRET_KEY;
    if (!bucket || !region || !secretId || !secretKey) {
      res.status(500).json({ error: 'server not configured' });
      return;
    }

    const now = new Date();
    const ym = now.getUTCFullYear() + String(now.getUTCMonth() + 1).padStart(2, '0');
    const rnd = crypto.randomBytes(8).toString('hex');
    const key = 'customer-uploads/' + ym + '/' + Date.now().toString(36) + '-' + rnd + '.' + ext;

    const url = presignPutUrl({ bucket, region, key, secretId, secretKey, expires: 1800 });
    const publicUrl = 'https://' + bucket + '.cos.' + region + '.myqcloud.com/' + key;
    res.status(200).json({ key, url, publicUrl, expires: 1800 });
  } catch (err) {
    res.status(500).json({ error: 'sign failed' });
  }
};
