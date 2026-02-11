import ttkbootstrap as ttk
from ui.screens import HomeScreen, TestScreen, ResultsScreen, LeaderboardScreen
from logic.typing_engine import TypingEngine
from logic.analytics import Analytics
from logic.leaderboard import Leaderboard
from utils.sound_manager import SoundManager

class TypingApp(ttk.Window):
    def __init__(self):
        super().__init__(themename="darkly", title="Pro Typing Tester", size=(800, 600))
        
        # Configure grid weight to center content
        self.rowconfigure(0, weight=1)
        self.columnconfigure(0, weight=1)
        
        self.sound_manager = SoundManager()
        self.analytics = Analytics()
        self.leaderboard = Leaderboard()
        self.engine = TypingEngine(self.analytics, self.sound_manager)
        
        self.frames = {}
        
        for F in (HomeScreen, TestScreen, ResultsScreen, LeaderboardScreen):
            page_name = F.__name__
            frame = F(master=self, app=self)
            self.frames[page_name] = frame
            # Grid them all in the same location
            frame.grid(row=0, column=0, sticky="nsew")
            
        self.show_screen("HomeScreen")
        
    def show_screen(self, page_name):
        frame = self.frames[page_name]
        frame.tkraise()
        
        if page_name == "LeaderboardScreen":
            frame.refresh()
            
    def start_test(self, mode):
        self.show_screen("TestScreen")
        self.frames["TestScreen"].start(mode)
        
    def show_results(self, report):
        self.frames["ResultsScreen"].show_report(report)
        self.show_screen("ResultsScreen")

if __name__ == "__main__":
    app = TypingApp()
    app.place_window_center()
    app.mainloop()
