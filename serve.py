#!/usr/bin/env python3
"""Quick local launcher for Emergent Toys Hub.

Usage:
  python serve.py            # random free port + auto-open browser
  python serve.py 8000       # fixed port + auto-open browser
  python serve.py --no-open  # random free port, don't open browser
"""
import argparse
import os
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class ToysHandler(SimpleHTTPRequestHandler):
    def do_GET(self) -> None:
        if self.path == "/favicon.ico" and not os.path.exists("favicon.ico"):
            self.send_response(204)
            self.end_headers()
            return
        super().do_GET()


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve Emergent Toys Hub locally.")
    parser.add_argument("port", nargs="?", type=int, default=0, help="Port to bind (0 = random free port)")
    parser.add_argument("--no-open", action="store_true", help="Do not automatically open the browser")
    args = parser.parse_args()

    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    server = ThreadingHTTPServer(("127.0.0.1", args.port), ToysHandler)
    actual_port = server.server_address[1]
    url = f"http://localhost:{actual_port}/"

    print(f"Emergent Toys Hub -> {url}  (Ctrl+C to stop)")
    if not args.no_open:
        webbrowser.open(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
