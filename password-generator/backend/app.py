

from flask import Flask, request, jsonify, send_from_directory
from pathlib import Path
import secrets
import string
import os

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIST = BASE_DIR.parent / "frontend" / "dist"

app = Flask(
    __name__,
    static_folder=str(FRONTEND_DIST),
    static_url_path="/assets"
)


@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIST, "index.html")


@app.route("/generate-password", methods=["POST"])
def generate_password():

    data = request.get_json(silent=True) or {}
    length = data.get("length", 16)

    if type(length) is not int or not 4 <= length <= 50:
        return jsonify({"error": "Length must be between 4 and 50"}), 400

    options = {
        "uppercase": string.ascii_uppercase,
        "lowercase": string.ascii_lowercase,
        "numbers": string.digits,
        "symbols": "!@#$%^&*()_+-="
    }

    groups = [
        chars for key, chars in options.items()
        if data.get(key, True) is True
    ]

    if not groups:
        return jsonify({"error": "Select at least one option"}), 400

    if length < len(groups):
        return jsonify({"error": "Password length is too short"}), 400

    password = [secrets.choice(group) for group in groups]
    all_chars = "".join(groups)

    while len(password) < length:
        password.append(secrets.choice(all_chars))

    secrets.SystemRandom().shuffle(password)

    return jsonify({
        "password": "".join(password),
        "length": length
    })


@app.route("/<path:path>")
def frontend_routes(path):
    file_path = FRONTEND_DIST / path

    if file_path.is_file():
        return send_from_directory(FRONTEND_DIST, path)

    return send_from_directory(FRONTEND_DIST, "index.html")


if __name__ == "__main__":
    app.run(debug=True, port=5000)

