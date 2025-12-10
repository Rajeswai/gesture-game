# gesture/hand_detector.py
import cv2
import mediapipe as mp

class HandDetector:
    def __init__(self, max_hands=1, detection_confidence=0.7):
        self.max_hands = max_hands
        self.mp_hands = mp.solutions.hands
        self.hands = self.mp_hands.Hands(
            max_num_hands=max_hands,
            min_detection_confidence=detection_confidence
        )
        self.mp_draw = mp.solutions.drawing_utils

    def find_hands(self, frame):
        """Detect hands and draw landmarks"""
        img_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        self.results = self.hands.process(img_rgb)
        if self.results.multi_hand_landmarks:
            for handLms in self.results.multi_hand_landmarks:
                self.mp_draw.draw_landmarks(frame, handLms, self.mp_hands.HAND_CONNECTIONS)
        return frame

    def get_landmarks(self):
        """Return landmark list of the first hand"""
        if self.results.multi_hand_landmarks:
            handLms = self.results.multi_hand_landmarks[0]
            lm_list = [(lm.x, lm.y, lm.z) for lm in handLms.landmark]
            return lm_list
        return []
