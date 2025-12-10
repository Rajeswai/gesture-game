window.lastGesture = "none";

function pollGesture() {
    fetch("/gesture")
        .then(response => response.json())
        .then(data => {
            const newGesture = data.action;  // ✅ match backend key
            if (newGesture !== window.lastGesture) {
                window.lastGesture = newGesture;
                document.getElementById("gestureText").innerText = "Detected: " + newGesture;
            }
        })
        .catch(err => console.error("Error fetching gesture:", err));
}

setInterval(pollGesture, 200);
