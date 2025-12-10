import cv2
from .hand_detector import HandDetector

detector = HandDetector()
latest_action = "none"

def detect_gesture(lm_list):
    """Basic gesture detection logic"""
    if not lm_list:
        return "none"

    x_positions = [x for x, y, z in lm_list]

    # Simple left/right detection
    if max(x_positions) - min(x_positions) > 0.25:
        return "right" if x_positions[-1] > x_positions[0] else "left"

    return "none"


def gen_frames():
    """Yields camera frames as JPEG bytes"""
    global latest_action

    cap = cv2.VideoCapture(0)   # <-- FIXED (camera opens only here)
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    while True:
        success, frame = cap.read()
        if not success:
            break

        frame = cv2.flip(frame, 1)

        frame = detector.find_hands(frame)
        lm_list = detector.get_landmarks()

        latest_action = detect_gesture(lm_list)

        ret, buffer = cv2.imencode('.jpg', frame)
        frame_bytes = buffer.tobytes()

        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')

    cap.release()  # release after loop ends


def get_latest_action():
    return latest_action
