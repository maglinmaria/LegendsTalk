# backend/persona_loader.py

import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PERSONA_FOLDER = os.path.join(BASE_DIR, "personas")


def load_persona(figure_name):
    """
    Load persona JSON file.
    """

    filename = f"{figure_name.lower()}.json"
    filepath = os.path.join(PERSONA_FOLDER, filename)

    if not os.path.exists(filepath):
        return None

    with open(filepath, "r", encoding="utf-8") as file:
        persona_data = json.load(file)

    return persona_data