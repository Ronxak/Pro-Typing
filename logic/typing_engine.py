import time
import random

WORDS_LIST = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "I", 
    "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
    "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
    "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
    "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
    "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
    "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
    "back", "after", "use", "two", "how", "our", "work", "first", "well", "way",
    "even", "new", "want", "because", "any", "these", "give", "day", "most", "us",
    "program", "code", "python", "application", "software", "development", "keyboard", "typing",
    "screen", "computer", "system", "data", "information", "project", "design", "structure"
]

class TypingEngine:
    def __init__(self, analytics, sound_manager):
        self.analytics = analytics
        self.sound_manager = sound_manager
        self.reset()
        
    def reset(self):
        self.mode = None
        self.target_words = []
        self.current_text = ""
        self.typed_text = []
        self.start_time = None
        self.end_time = None
        self.is_active = False
        self.time_limit = 0
        self.word_limit = 0
        self.sudden_death = False
        
    def start_test(self, mode):
        self.reset()
        self.mode = mode
        
        if mode == "Time":
            self.time_limit = 60
            word_count = 150 # Large pool for 60 seconds
        elif mode == "Word":
            self.word_limit = 50
            word_count = 50
        elif mode == "Sudden Death":
            self.sudden_death = True
            word_count = 100
        else:
            word_count = 50
            
        self.target_words = random.choices(WORDS_LIST, k=word_count)
        self.current_text = " ".join(self.target_words)
        
        self.analytics.start_session(mode)
        
    def handle_keypress(self, char):
        if not self.is_active:
            if char: # Start timer on first keypress
                self.is_active = True
                self.start_time = time.time()
            else:
                return "pending"
                
        if len(self.typed_text) >= len(self.current_text):
            return "completed"
            
        expected_char = self.current_text[len(self.typed_text)]
        
        if char is None: # Backspace
            if len(self.typed_text) > 0:
                self.typed_text.pop()
                self.sound_manager.play('click')
            return "active"
            
        self.typed_text.append(char)
        self.analytics.record_keystroke(expected_char, char)
        
        if char == expected_char:
            self.sound_manager.play('click')
        else:
            self.sound_manager.play('error')
            if self.sudden_death:
                self.is_active = False
                self.end_time = time.time()
                self.sound_manager.play('error') # Double play for emphasis
                return "completed"
                
        # Check completion
        if len(self.typed_text) == len(self.current_text):
            self.is_active = False
            self.end_time = time.time()
            self.sound_manager.play('success')
            return "completed"
            
        if self.mode == "Word":
            # Check if typed space and completed the required words
            typed_words = "".join(self.typed_text).split()
            if len(typed_words) >= self.word_limit and self.typed_text[-1] == " ":
                self.is_active = False
                self.end_time = time.time()
                self.sound_manager.play('success')
                return "completed"
                
        return "active"
        
    def get_wpm(self):
        if not self.start_time:
            return 0.0
            
        elapsed = (self.end_time or time.time()) - self.start_time
        if elapsed == 0:
            return 0.0
            
        # Standard WPM formula: (characters / 5) / minutes
        minutes = elapsed / 60.0
        # Only count correctly typed chars for WPM
        correct_chars = sum(1 for i, c in enumerate(self.typed_text) if i < len(self.current_text) and c == self.current_text[i])
        
        return (correct_chars / 5.0) / minutes
        
    def get_accuracy(self):
        if not self.typed_text:
            return 100.0
        correct = sum(1 for i, c in enumerate(self.typed_text) if i < len(self.current_text) and c == self.current_text[i])
        return (correct / len(self.typed_text)) * 100.0
        
    def get_time_remaining(self):
        if not self.start_time or not self.is_active or self.mode != "Time":
            return self.time_limit
            
        elapsed = time.time() - self.start_time
        remaining = max(0, self.time_limit - elapsed)
        
        if remaining == 0:
            self.is_active = False
            self.end_time = time.time()
            self.sound_manager.play('success')
            
        return remaining
        
    def get_progress(self):
        if self.mode == "Time":
            if not self.start_time:
                return 0.0
            elapsed = time.time() - self.start_time
            return min(1.0, elapsed / self.time_limit)
        elif self.mode == "Word":
            typed_words = len("".join(self.typed_text).split())
            return min(1.0, typed_words / self.word_limit)
        else: # Sudden Death
            if len(self.current_text) == 0: return 0.0
            return min(1.0, len(self.typed_text) / len(self.current_text))
            
    def end_test(self):
        self.is_active = False
        if not self.end_time:
            self.end_time = time.time()
        return self.analytics.end_session()
