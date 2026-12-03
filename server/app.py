from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import torch
import random
from transformers import BlipProcessor, BlipForConditionalGeneration
from deep_translator import GoogleTranslator

app = Flask(__name__)
CORS(app)

device = "cuda" if torch.cuda.is_available() else "cpu"

# Load processor and model
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base").to(device)
model.eval()

if device == "cuda":
    model = model.half()

def generate_base_caption(image):
    inputs = processor(images=image, return_tensors="pt").to(device)
    if device == "cuda":
        inputs = {k: v.half() for k, v in inputs.items()}
    with torch.no_grad():
        out = model.generate(**inputs, max_length=40, num_beams=2, do_sample=False)
    caption = processor.decode(out[0], skip_special_tokens=True)
    return caption.strip()

# Tone functions (dramatic, funny, romantic, professional, poetic, instagram)
def dramatic(c):
    return random.choice([
        f"{c}. A moment frozen in time.",
        f"{c}, carrying a silent intensity.",
        f"A powerful scene where {c.lower()}.",
        f"{c}. The weight of the moment is undeniable.",
        f"{c}, telling a story without words."
    ])

def funny(c):
    return random.choice([
        f"{c} — and yes, it’s exactly what it looks like 😂",
        f"When you see {c} and can’t stop laughing 😆",
        f"{c}. Internet-approved moment 🤣",
        f"This is what happens when {c} 😜",
        f"{c}, and somehow it works."
    ])

def romantic(c):
    return random.choice([
        f"{c}, wrapped in warmth and emotion.",
        f"A tender moment as {c}.",
        f"{c}, softly captured in a romantic frame.",
        f"Love lives in moments like {c}.",
        f"{c}, where feelings quietly speak."
    ])

def professional(c):
    return random.choice([
        f"{c}, captured with clarity and balance.",
        f"A professionally composed image showing {c}.",
        f"{c}, emphasizing structure and focus.",
        f"A clear visual representation of {c}.",
        f"{c}, documented with precision."
    ])

def poetic(c):
    return random.choice([
        f"In this frame, {c} gently unfolds.",
        f"{c}, drifting through a quiet moment.",
        f"Here, {c} exists between light and silence.",
        f"{c}, a pause in the flow of time.",
        f"{c}, lingering like a whispered thought."
    ])

def instagram(c):
    return random.choice([
        f"{c} ✨ #moment",
        f"Just vibes — {c} 🌿",
        f"Caught this scene: {c} 📸",
        f"{c}. Mood unlocked 😌",
        f"{c} 💫 #instadaily"
    ])

def apply_tone(base_caption, tone):
    tones = {
        "neutral": lambda c: c.capitalize(),
        "dramatic": dramatic,
        "funny": funny,
        "romantic": romantic,
        "professional": professional,
        "poetic": poetic,
        "instagram": instagram
    }
    return tones.get(tone, tones["neutral"])(base_caption)

def translate_caption(caption, target_lang):
    try:
        translator = GoogleTranslator(source='en', target=target_lang)
        return translator.translate(caption)
    except Exception as e:
        print(f"Translation error: {e}")
        return caption

@app.route("/after", methods=["POST"])
def caption_api():
    if "file" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    image = Image.open(request.files["file"]).convert("RGB")
    tone = request.form.get("tone", "neutral")
    lang = request.form.get("lang", "en")

    base_caption = generate_base_caption(image)
    final_caption = apply_tone(base_caption, tone)

    if lang != "en":
        final_caption = translate_caption(final_caption, lang)

    return jsonify({
        "caption": final_caption,
        "tone": tone,
        "language": lang
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)