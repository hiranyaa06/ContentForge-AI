from http.server import BaseHTTPRequestHandler, HTTPServer
import urllib.request
import urllib.error
import json
import os

BACKEND = "https://contentforge-cs5ucc2fxq-el.a.run.app"


class ProxyHandler(BaseHTTPRequestHandler):

    def add_cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def do_OPTIONS(self):
        self.send_response(204)
        self.add_cors()
        self.end_headers()

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)

        url = BACKEND + self.path

        request = urllib.request.Request(
            url,
            data=body,
            headers={
                "Content-Type": "application/json"
            },
            method="POST"
        )

        try:
            with urllib.request.urlopen(request) as response:
                data = response.read()

                self.send_response(response.status)
                self.add_cors()
                self.send_header(
                    "Content-Type",
                    response.headers.get(
                        "Content-Type",
                        "application/json"
                    )
                )
                self.end_headers()
                self.wfile.write(data)

        except urllib.error.HTTPError as error:
            data = error.read()

            self.send_response(error.code)
            self.add_cors()
            self.send_header(
                "Content-Type",
                "application/json"
            )
            self.end_headers()
            self.wfile.write(data)

        except Exception as error:
            data = json.dumps({
                "error": str(error)
            }).encode()

            self.send_response(500)
            self.add_cors()
            self.send_header(
                "Content-Type",
                "application/json"
            )
            self.end_headers()
            self.wfile.write(data)

    def log_message(self, format, *args):
        pass


port = int(os.environ.get("PORT", "8080"))

server = HTTPServer(("0.0.0.0", port), ProxyHandler)

print(f"Proxy running on port {port}")

server.serve_forever()