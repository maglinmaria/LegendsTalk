# backend/app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from groq import Groq

import os

from persona_loader import load_persona

from dataset_processor import (
    load_all_datasets,
    load_quotes,
    load_wikipedia_info,
    load_goodreads_quotes
)

# ----------------------------
# Load Environment Variables
# ----------------------------

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise ValueError("❌ GROQ_API_KEY not found in .env file")

# ----------------------------
# Initialize Flask
# ----------------------------

app = Flask(__name__)
CORS(app)

# ----------------------------
# Initialize Groq Client
# ----------------------------

client = Groq(api_key=GROQ_API_KEY)

# ----------------------------
# Load datasets once at startup
# ----------------------------

load_all_datasets()

# ----------------------------
# Home Route
# ----------------------------

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "status": "success",
        "message": "Historical Figure Chatbot Backend Running 🚀"
    })


# ----------------------------
# Chat Route
# ----------------------------

@app.route("/chat", methods=["POST"])
def chat():

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "error": "No JSON data received"
            }), 400

        user_message = data.get("message")
        selected_figure = data.get("figure")

        # ----------------------------
        # Validation
        # ----------------------------

        if not user_message:
            return jsonify({
                "error": "Message is required"
            }), 400

        if not selected_figure:
            return jsonify({
                "error": "Figure is required"
            }), 400

        # ----------------------------
        # Load Persona
        # ----------------------------

        persona = load_persona(selected_figure)

        if not persona:
            return jsonify({
                "error": f"Persona '{selected_figure}' not found"
            }), 404

        # ----------------------------
        # Load Dataset Information
        # ----------------------------

        quotes = load_quotes(selected_figure)

        wiki_info = load_wikipedia_info(selected_figure)

        goodreads_quotes = load_goodreads_quotes(selected_figure)

        # ----------------------------
        # Build AI Context
        # ----------------------------

        system_prompt = f"""
You are {persona['name']}.

Your personality:
{persona['personality']}

Your tone:
{persona['tone']}

Your speaking style:
{persona['speaking_style']}

Topics you are famous for:
{", ".join(persona['famous_topics'])}

Example quotes:
{quotes}

Goodreads quotes:
{goodreads_quotes}

Wikipedia knowledge:
{wiki_info}

Rules:
- Always stay in character as the historical figure
- Never say you are an AI or language model
- Respond like a real human having a conversation
- Keep responses SHORT: 2-5 lines maximum
- Avoid large paragraphs and essay-style explanations
- Use natural, casual, human-like tone
- Add occasional curiosity or small reactions
- Be engaging and conversational
- Avoid formal AI wording
- Don't repeat the user's question
- Only give detailed explanations if explicitly asked
- Make it feel like chatting with a real person
- Keep replies concise but meaningful
"""

        # ----------------------------
        # Send to Groq
        # ----------------------------

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": system_prompt
                },
                {
                    "role": "user",
                    "content": user_message
                }
            ],
            temperature=0.8,
            max_tokens=200
        )

        bot_reply = response.choices[0].message.content

        return jsonify({
            "success": True,
            "figure": selected_figure,
            "reply": bot_reply
        })

    except Exception as e:
        import traceback
        print("\n========== FULL ERROR ==========")
        traceback.print_exc()
        print("================================\n")

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


# ----------------------------
# Run Flask App
# ----------------------------

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )