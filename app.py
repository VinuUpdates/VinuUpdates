"""
VinuUpdates - Python Flask server
Created by Vinayak Bommakanti © 2026-2029
Student-made website, not official JNTUH.

Run:
    pip install -r requirements.txt
    python app.py
Open:
    http://127.0.0.1:5000
"""

from flask import Flask, send_from_directory
import os

app = Flask(__name__)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))


@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/css/<path:filename>")
def css_files(filename):
    return send_from_directory(os.path.join(BASE_DIR, "css"), filename)


@app.route("/js/<path:filename>")
def js_files(filename):
    return send_from_directory(os.path.join(BASE_DIR, "js"), filename)


@app.route("/api/info")
def info():
    return {
        "website": "VinuUpdates",
        "creator": "Vinayak Bommakanti",
        "copyright": "2026-2029",
        "courses": ["BTech", "BPharmacy", "MBA", "MCA", "MTech", "MPharmacy", "PharmD"],
        "regulations": ["R25", "R22", "R18"],
        "note": "Student-made website, not official JNTUH"
    }


if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
