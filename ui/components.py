import ttkbootstrap as ttk
from ttkbootstrap.constants import *

class Card(ttk.Frame):
    def __init__(self, master, padding=20, **kwargs):
        super().__init__(master, padding=padding, style="Card.TFrame", **kwargs)
        
class TitleLabel(ttk.Label):
    def __init__(self, master, text, **kwargs):
        super().__init__(master, text=text, font=("Consolas", 24, "bold"), **kwargs)
        
class SubtitleLabel(ttk.Label):
    def __init__(self, master, text, **kwargs):
        super().__init__(master, text=text, font=("Consolas", 14), foreground="gray", **kwargs)
        
class StatCard(ttk.Frame):
    def __init__(self, master, title, value, **kwargs):
        super().__init__(master, padding=15, bootstyle="secondary", **kwargs)
        self.title_lbl = ttk.Label(self, text=title, font=("Consolas", 12), bootstyle="inverse-secondary")
        self.title_lbl.pack(anchor="center")
        self.value_lbl = ttk.Label(self, text=str(value), font=("Consolas", 20, "bold"), bootstyle="inverse-secondary")
        self.value_lbl.pack(anchor="center")
        
    def set_value(self, value):
        self.value_lbl.config(text=str(value))

class TypingTextWidget(ttk.Text):
    def __init__(self, master, **kwargs):
        super().__init__(master, font=("Consolas", 18), wrap="word", state="disabled", 
                         borderwidth=0, highlightthickness=0, background="#222222", foreground="#777777", **kwargs)
        
        # Define Monkeytype-style tags
        self.tag_configure("correct", foreground="#4caf50")
        self.tag_configure("incorrect", foreground="#f44336", underline=True)
        self.tag_configure("current", background="#444444", foreground="#ffffff")
        self.tag_configure("untyped", foreground="#777777")
        
    def update_text(self, target_text, typed_text):
        """Updates the visual representation of the typed text using precise tags."""
        self.config(state="normal")
        self.delete("1.0", "end")
        
        self.insert("end", target_text)
        
        # Apply tags character by character
        for i, char in enumerate(typed_text):
            start_index = f"1.{i}"
            end_index = f"1.{i+1}"
            
            if i < len(target_text) and char == target_text[i]:
                self.tag_add("correct", start_index, end_index)
            else:
                self.tag_add("incorrect", start_index, end_index)
                
        # Highlight current character waiting to be typed
        if len(typed_text) < len(target_text):
            cur_idx = len(typed_text)
            self.tag_add("current", f"1.{cur_idx}", f"1.{cur_idx+1}")
            
        self.config(state="disabled")
