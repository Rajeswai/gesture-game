# app.py
from flask import Flask, render_template, Response, jsonify
from gesture.camera_stream import gen_frames, get_latest_action

app = Flask(__name__)

# Home page
@app.route("/")
def home():
    return render_template("home.html")

# About page
@app.route("/about")
def about():
    return render_template("about.html")

# Contact page
@app.route("/contact")
def contact():
    return render_template("contact.html")

# Game page (gesture-based)
@app.route("/game")
def game():
    return render_template("game.html")

# Video feed route for live gesture detection
@app.route("/video_feed")
def video_feed():
    return Response(
        gen_frames(),
        mimetype="multipart/x-mixed-replace; boundary=frame"
    )

# API route to get latest gesture as JSON
@app.route("/gesture")
def gesture_route():
    action = get_latest_action()  # returns "left", "right", "jump", "slide", or "none"
    return jsonify({"action": action})

if __name__ == "__main__":
    # Run Flask app on localhost:5000
    app.run(debug=True, host="0.0.0.0", port=5000)
