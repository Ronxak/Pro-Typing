from utils.file_handler import FileHandler

class Leaderboard:
    def __init__(self, filepath="data/leaderboard.json"):
        self.filepath = filepath
        self.scores = FileHandler.load_json(self.filepath, default=[])
        
    def add_score(self, wpm, accuracy, mode):
        self.scores.append({
            "wpm": round(wpm, 2),
            "accuracy": round(accuracy, 2),
            "mode": mode
        })
        self._sort_and_trim()
        self.save()
        
    def _sort_and_trim(self):
        # Primary: WPM, Secondary: Accuracy
        self.scores.sort(key=lambda x: (x['wpm'], x['accuracy']), reverse=True)
        self.scores = self.scores[:10]
        
    def get_top_scores(self):
        return self.scores
        
    def save(self):
        FileHandler.save_json(self.filepath, self.scores)
