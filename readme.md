# Speak2Cap – Audio Visual Deep Learning for Image Captioning

## 📌 About
Speak2Cap is an AI-powered image captioning application that generates meaningful, context-aware descriptions from uploaded images and converts them into speech.

It uses **Vision Transformer (ViT)** for image feature extraction and **GPT-2** for natural language caption generation.

## ✨ Features
- Upload images and generate captions automatically.
- Generate meaningful, context-aware image descriptions.
- Convert generated captions into audio.
- Listen to captions using text-to-speech.
- Simple and interactive user interface.

## 🛠️ Technologies Used
- Python
- React
- Vision Transformer (ViT)
- GPT-2
- Deep Learning
- Natural Language Processing
- Text-to-Speech

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Install backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the Python backend:
   ```bash
   python app.py
   ```

4. Install frontend dependencies and start React:
   ```bash
   npm install
   npm start
   ```

## 🧠 Model Architecture
The system combines:
- **ViT Encoder:** Extracts important visual features from images.
- **GPT-2 Decoder:** Generates natural language captions.
- **Text-to-Speech:** Converts generated captions into audio.
