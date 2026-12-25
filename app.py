"""
VinuUpdates v4 - Python Flask server
Created by Vinayak Bommakanti (c) 2026-2029
Student-made website, not official JNTUH / BSE / TGBIE / SBTET.

Run locally:
    pip install -r requirements.txt
    python app.py
Open:
    http://127.0.0.1:5000

Note: GitHub Pages / Vercel static hosting serves index.html + css + js.
This Flask app is for running/developing on your laptop.
Never put passwords, tokens or OTPs in this code.
"""

from flask import Flask, Response, send_from_directory
import os

app = Flask(__name__)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

LOGO_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<rect width="100" height="100" rx="20" fill="black"/>
<path d="M16 20 L50 84 L84 20 L65 20 L50 54 L35 20 Z" fill="white"/></svg>"""


@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/css/<path:filename>")
def css_files(filename):
    return send_from_directory(os.path.join(BASE_DIR, "css"), filename)


@app.route("/js/<path:filename>")
def js_files(filename):
    return send_from_directory(os.path.join(BASE_DIR, "js"), filename)


@app.route("/icons/<path:filename>")
def icon_files(filename):
    return send_from_directory(os.path.join(BASE_DIR, "icons"), filename)


@app.route("/manifest.json")
def manifest():
    return send_from_directory(BASE_DIR, "manifest.json",
                               mimetype="application/manifest+json")


@app.route("/sw.js")
def service_worker():
    return send_from_directory(BASE_DIR, "sw.js",
                               mimetype="application/javascript")


@app.route("/data/<path:filename>")
def data_files(filename):
    return send_from_directory(os.path.join(BASE_DIR, "data"), filename,
                               mimetype="application/json")


@app.route("/favicon.ico")
def favicon():
    return Response(LOGO_SVG, mimetype="image/svg+xml")


@app.route("/api/info")
def info():
    return {
        "website": "VinuUpdates",
        "version": 5,
        "creator": "Vinayak Bommakanti",
        "copyright": "2026-2029",
        "courses": ["BTech", "MTech", "BPharmacy", "MPharmacy", "MBA", "MCA",
                    "PharmD", "Diploma", "Intermediate", "School SSC"],
        "regulations": ["R25", "R22", "R18"],
        "features": ["global search", "branch and semester filter",
                     "favourites and recently viewed (browser only)",
                     "share buttons", "PWA offline / add to home screen",
                     "large-text toggle", "mobile bottom navigation",
                     "updates category filter", "JNTUH results announced auto-check",
                     "subject-wise syllabus", "credits and marks memo format",
                     "hall ticket decoder", "timetables and notifications",
                     "autonomous and non-autonomous guidance"],
        "official_portals": {
            "jntuh_results": "https://results.jntuh.ac.in",
            "ssc": "https://bse.telangana.gov.in",
            "intermediate": "https://tgbie.cgg.gov.in",
            "diploma_sbtet": "https://sbtet.telangana.gov.in",
        },
        "note": "Student-made website, not official. No student data is collected.",
    }


if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
