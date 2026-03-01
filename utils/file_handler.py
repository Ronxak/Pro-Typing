import json
import os

class FileHandler:
    @staticmethod
    def save_json(filepath, data):
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=4)

    @staticmethod
    def load_json(filepath, default=None):
        if not os.path.exists(filepath):
            return default if default is not None else {}
        with open(filepath, 'r', encoding='utf-8') as f:
            try:
                return json.load(f)
            except json.JSONDecodeError:
                return default if default is not None else {}
