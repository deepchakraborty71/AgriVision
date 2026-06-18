from pathlib import Path
import numpy as np
from PIL import Image

MODEL_PATH = Path(__file__).resolve().parent / "potato_model.keras"

CLASS_NAMES = [
    "Early Blight",
    "Late Blight",
    "Healthy",
]

_model = None


def _load_model():
    global _model
    if _model is not None:
        return _model

    if not MODEL_PATH.exists():
        raise RuntimeError(f"Model file not found: {MODEL_PATH}")

    import tensorflow as tf
    _model = tf.keras.models.load_model(MODEL_PATH)
    return _model


# ✅ Load model at startup
_model = _load_model()


def predict(image):
    image = image.convert("RGB")
    image = image.resize((256, 256)) 

    img = np.array(image) / 255.0
    img = np.expand_dims(img, axis=0)

    prediction = _model.predict(img, verbose=0)

    disease = CLASS_NAMES[int(np.argmax(prediction))]
    confidence = float(np.max(prediction))

    return disease, confidence