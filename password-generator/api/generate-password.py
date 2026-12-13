from http.server import BaseHTTPRequestHandler
import json
import secrets
import string


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            size = int(self.headers.get("Content-Length", 0))
            data = json.loads(self.rfile.read(size))

            length = data.get("length", 16)

            if type(length) is not int or not 4 <= length <= 50:
                return self.send_json(400, {"error": "Length must be between 4 and 50"})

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
                return self.send_json(400, {"error": "Select at least one option"})

            if length < len(groups):
                return self.send_json(400, {"error": "Password length is too short"})

            password = [secrets.choice(group) for group in groups]
            all_chars = "".join(groups)

            while len(password) < length:
                password.append(secrets.choice(all_chars))

            secrets.SystemRandom().shuffle(password)

            self.send_json(200, {
                "password": "".join(password),
                "length": length
            })

        except Exception:
            self.send_json(400, {"error": "Invalid request"})

    def send_json(self, status, data):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode("utf-8"))