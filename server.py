import requests
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # ✅ Required so the Chrome extension can call this server

# ✅ LM Studio local server URL
LM_STUDIO_URL = "http://localhost:1234/v1/chat/completions"

# ✅ Your model name exactly as shown in LM Studio
MODEL_NAME = "Qwen3 VL 8B"  # Update if LM Studio shows a slightly different name

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    prompt = data.get("prompt", "")

    if not prompt:
        return jsonify({"error": "No prompt provided"}), 400

    payload = {
        "model": MODEL_NAME,
        "messages": [
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7,
        "max_tokens": 1024
    }

    try:
        response = requests.post(LM_STUDIO_URL, json=payload)
        response.raise_for_status()
        reply = response.json()["choices"][0]["message"]["content"]
        return jsonify({"response": reply})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    print("✅ Server running on http://localhost:8000")
    app.run(port=8000, debug=True)