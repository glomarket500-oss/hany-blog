import os
import base64
import requests
from PIL import Image
import io
import time

SILICONFLOW_API_KEY = os.environ.get("SILICONFLOW_API_KEY")
if not SILICONFLOW_API_KEY:
    print("ERROR: SILICONFLOW_API_KEY not set")
    exit(1)

API_URL = "https://api.siliconflow.cn/v1/images/generations"
HEADERS = {
    "Authorization": f"Bearer {SILICONFLOW_API_KEY}",
    "Content-Type": "application/json"
}

BASE_DIR = r"C:\Users\a\Desktop\MianAI知识库\MianAI知识库\vault\hany博主\框架"
SLUG = "2026-12-31-ai-law-first-review"

PROMPTS = {
    "cover": "Photorealistic office scene, Chinese veteran businessman in 50s wearing casual blazer, standing before large screen displaying AI law document and rising stock chart, warm lighting, cinematic composition, no text, 1024x576",
    "scene1": "Photorealistic meeting room, diverse team reviewing AI compliance checklist on digital whiteboard, documents with 'AI Law' and 'Security Audit' labels, professional atmosphere, no text, 1024x576",
    "scene2": "Photorealistic data center aisle, H100 GPU servers with certification badges, engineer checking compliance logs on tablet, cool blue lighting, industrial aesthetic, no text, 1024x576",
    "scene3": "Photorealistic trading desk, multiple monitors showing AI safety stock surge (Qi-An-Xin limit up), trader making notes, financial news ticker, dynamic energy, no text, 1024x576",
    "scene4": "Photorealistic home office, veteran businessman writing 'Why Not?' in traditional Chinese on whiteboard, AI law draft on desk, morning light, contemplative mood, no text, 1024x576",
}

def generate_image(prompt, filename):
    payload = {
        "model": "Kwai-Kolors/Kolors",
        "prompt": prompt,
        "image_size": "1024x1024",
        "batch_size": 1,
        "num_inference_steps": 20,
        "guidance_scale": 7.5
    }
    print(f"Generating {filename}...")
    response = requests.post(API_URL, headers=HEADERS, json=payload, timeout=120)
    if response.status_code != 200:
        print(f"API error: {response.status_code} - {response.text}")
        return False
    data = response.json()
    if "images" not in data or not data["images"]:
        print(f"No images in response: {data}")
        return False
    b64 = data["images"][0].get("b64_json") or data["images"][0].get("url")
    if not b64:
        print(f"No b64_json or url in response: {data}")
        return False
    if b64.startswith("http"):
        img_data = requests.get(b64, timeout=60).content
    else:
        img_data = base64.b64decode(b64)
    img = Image.open(io.BytesIO(img_data))
    if img.mode == "RGBA":
        img = img.convert("RGB")
    jpg_path = os.path.join(BASE_DIR, f"hany-{SLUG}-{filename}.jpg")
    webp_path = os.path.join(BASE_DIR, f"hany-{SLUG}-{filename}.webp")
    img.save(jpg_path, "JPEG", quality=92)
    img.save(webp_path, "WEBP", quality=82)
    print(f"Saved: {jpg_path}, {webp_path}")
    return True

for name, prompt in PROMPTS.items():
    success = generate_image(prompt, name)
    if not success:
        print(f"Failed to generate {name}")
    time.sleep(10)

print("All done")
