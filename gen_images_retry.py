import os, base64, requests, time
from PIL import Image
import io

key = os.environ.get("SILICONFLOW_API_KEY")
BASE = r"C:\Users\a\Desktop\MianAI知识库\MianAI知识库\vault\hany博主\框架"
SLUG = "2026-12-31-ai-law-first-review"
prompts = {
    "scene2": "Photorealistic data center aisle, GPU servers with certification badges, engineer checking compliance logs on tablet, cool blue lighting, industrial aesthetic, no text",
    "scene4": "Photorealistic home office, veteran businessman writing on whiteboard, AI law draft on desk, morning light, contemplative mood, no text",
}

for name, prompt in prompts.items():
    payload = {
        "model": "Kwai-Kolors/Kolors",
        "prompt": prompt,
        "image_size": "1024x1024",
        "batch_size": 1,
        "num_inference_steps": 20,
        "guidance_scale": 7.5,
    }
    print(f"Generating {name}...")
    r = requests.post(
        "https://api.siliconflow.cn/v1/images/generations",
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        json=payload,
        timeout=120,
    )
    if r.status_code != 200:
        print(f"API error: {r.status_code} - {r.text}")
        time.sleep(10)
        r = requests.post(
            "https://api.siliconflow.cn/v1/images/generations",
            headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
            json=payload,
            timeout=120,
        )
    if r.status_code != 200:
        print(f"Retry failed: {r.status_code}")
        continue
    data = r.json()
    img_url = data["images"][0].get("url") or data["images"][0].get("b64_json")
    if img_url.startswith("http"):
        img_data = requests.get(img_url, timeout=60).content
    else:
        img_data = base64.b64decode(img_url)
    img = Image.open(io.BytesIO(img_data))
    if img.mode == "RGBA":
        img = img.convert("RGB")
    img.save(os.path.join(BASE, f"hany-{SLUG}-{name}.jpg"), "JPEG", quality=92)
    img.save(os.path.join(BASE, f"hany-{SLUG}-{name}.webp"), "WEBP", quality=82)
    print(f"Saved {name}")
    time.sleep(10)
