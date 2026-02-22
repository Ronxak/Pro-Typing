from utils.file_handler import FileHandler
from datetime import datetime

class Analytics:
    def __init__(self, filepath="data/history.json"):
        self.filepath = filepath
        self.history = FileHandler.load_json(self.filepath, default=[])
        self.current_session = None
        
    def start_session(self, mode):
        self.current_session = {
            "mode": mode,
            "start_time": datetime.now(),
            "wpm_history": [],
            "mistakes": 0,
            "mistyped_pairs": {},
            "total_keystrokes": 0,
            "correct_keystrokes": 0
        }
        
    def record_keystroke(self, expected, actual):
        if not self.current_session:
            return
            
        self.current_session["total_keystrokes"] += 1
        if expected == actual:
            self.current_session["correct_keystrokes"] += 1
        else:
            self.current_session["mistakes"] += 1
            pair = f"{expected} \u2192 {actual}"
            if pair not in self.current_session["mistyped_pairs"]:
                self.current_session["mistyped_pairs"][pair] = 0
            self.current_session["mistyped_pairs"][pair] += 1
            
    def record_wpm(self, wpm):
        if self.current_session:
            self.current_session["wpm_history"].append(round(wpm, 2))
            
    def end_session(self):
        if not self.current_session:
            return None
            
        total = self.current_session["total_keystrokes"]
        correct = self.current_session["correct_keystrokes"]
        
        accuracy = (correct / total * 100) if total > 0 else 0
        final_wpm = self.current_session["wpm_history"][-1] if self.current_session["wpm_history"] else 0
        
        report = {
            "date": datetime.now().isoformat(),
            "mode": self.current_session["mode"],
            "final_wpm": round(final_wpm, 2),
            "accuracy": round(accuracy, 2),
            "mistakes": self.current_session["mistakes"],
            "mistyped_pairs": self.current_session["mistyped_pairs"],
            "wpm_history": self.current_session["wpm_history"]
        }
        
        self.history.append({
            "date": report["date"],
            "wpm": report["final_wpm"],
            "accuracy": report["accuracy"]
        })
        self.save()
        return report
        
    def save(self):
        FileHandler.save_json(self.filepath, self.history)
        
    def get_history(self):
        return self.history
