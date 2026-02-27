import ttkbootstrap as ttk
from ttkbootstrap.constants import *
import tkinter as tk
from ui.components import TitleLabel, SubtitleLabel, StatCard, TypingTextWidget, Card

class BaseScreen(ttk.Frame):
    def __init__(self, master, app):
        super().__init__(master, padding=30)
        self.app = app

class HomeScreen(BaseScreen):
    def __init__(self, master, app):
        super().__init__(master, app)
        
        self.columnconfigure(0, weight=1)
        
        TitleLabel(self, text="Pro Typing Tester").pack(pady=(0, 10))
        SubtitleLabel(self, text="Improve your typing skills with advanced analytics.").pack(pady=(0, 40))
        
        modes_frame = ttk.Frame(self)
        modes_frame.pack(fill="x", pady=20)
        
        modes = [
            ("Time Mode", "60 seconds countdown", "Time", "primary"),
            ("Word Mode", "Type 50 words as fast as possible", "Word", "info"),
            ("Sudden Death", "Test ends immediately on first mistake", "Sudden Death", "danger")
        ]
        
        for name, desc, mode_id, style in modes:
            card = ttk.Frame(modes_frame, padding=20, bootstyle=style)
            card.pack(fill="x", pady=10)
            
            ttk.Label(card, text=name, font=("Consolas", 16, "bold"), bootstyle=f"inverse-{style}").pack(anchor="w")
            ttk.Label(card, text=desc, font=("Consolas", 10), bootstyle=f"inverse-{style}").pack(anchor="w", pady=(5, 10))
            
            btn = ttk.Button(card, text="Start Test", bootstyle=f"outline-light", 
                             command=lambda m=mode_id: self.app.start_test(m))
            btn.pack(anchor="e")
            
        nav_frame = ttk.Frame(self)
        nav_frame.pack(fill="x", pady=20)
        
        ttk.Button(nav_frame, text="View Leaderboard", bootstyle="secondary", 
                   command=lambda: self.app.show_screen("LeaderboardScreen")).pack(side="left", padx=5)

class TestScreen(BaseScreen):
    def __init__(self, master, app):
        super().__init__(master, app)
        
        header = ttk.Frame(self)
        header.pack(fill="x", pady=(0, 20))
        
        self.mode_lbl = ttk.Label(header, text="Mode", font=("Consolas", 14, "bold"))
        self.mode_lbl.pack(side="left")
        
        self.timer_lbl = ttk.Label(header, text="60s", font=("Consolas", 14, "bold"))
        self.timer_lbl.pack(side="right")
        
        self.progress = ttk.Progressbar(self, bootstyle="success", length=100)
        self.progress.pack(fill="x", pady=(0, 20))
        
        stats_frame = ttk.Frame(self)
        stats_frame.pack(fill="x", pady=(0, 20))
        
        self.wpm_lbl = ttk.Label(stats_frame, text="WPM: 0", font=("Consolas", 12))
        self.wpm_lbl.pack(side="left", padx=10)
        
        self.acc_lbl = ttk.Label(stats_frame, text="Acc: 100%", font=("Consolas", 12))
        self.acc_lbl.pack(side="left", padx=10)
        
        self.text_widget = TypingTextWidget(self, height=10)
        self.text_widget.pack(fill="both", expand=True, pady=20)
        
        ttk.Button(self, text="Restart", bootstyle="secondary", 
                   command=self.restart_test).pack(pady=10)
                   
        self.bind("<Key>", self.handle_keypress)
        self.update_job = None
        
    def focus_set(self):
        super().focus_set()
        self.focus()
        
    def start(self, mode):
        self.mode_lbl.config(text=f"{mode} Mode")
        self.app.engine.start_test(mode)
        self.update_ui()
        self.focus_set()
        self.update_loop()
        
    def restart_test(self):
        if self.update_job:
            self.after_cancel(self.update_job)
        self.start(self.app.engine.mode)
        
    def handle_keypress(self, event):
        ignore_keys = ('Shift_L', 'Shift_R', 'Caps_Lock', 'Control_L', 'Control_R', 'Alt_L', 'Alt_R', 'Meta_L', 'Meta_R', 'Tab')
        if event.keysym in ignore_keys:
            return
            
        char = event.char
        if event.keysym == 'BackSpace':
            char = None
            
        if not char and event.keysym != 'BackSpace':
            return
            
        status = self.app.engine.handle_keypress(char)
        self.update_ui()
        
        if status == "completed":
            self.finish_test()
            
    def update_ui(self):
        engine = self.app.engine
        
        self.text_widget.update_text(engine.current_text, engine.typed_text)
        
        wpm = engine.get_wpm()
        acc = engine.get_accuracy()
        
        self.wpm_lbl.config(text=f"WPM: {int(wpm)}")
        self.acc_lbl.config(text=f"Acc: {int(acc)}%")
        
        prog = engine.get_progress() * 100
        self.progress['value'] = prog
        
        if engine.mode == "Time":
            rem = engine.get_time_remaining()
            self.timer_lbl.config(text=f"{int(rem)}s")
            if rem <= 0 and engine.is_active:
                self.finish_test()
        else:
            self.timer_lbl.config(text=f"{(prog):.0f}%")
            
    def update_loop(self):
        if self.app.engine.is_active:
            self.update_ui()
            self.app.engine.analytics.record_wpm(self.app.engine.get_wpm())
            
        self.update_job = self.after(1000, self.update_loop)
        
    def finish_test(self):
        if self.update_job:
            self.after_cancel(self.update_job)
            self.update_job = None
            
        report = self.app.engine.end_test()
        if report:
            self.app.leaderboard.add_score(report['final_wpm'], report['accuracy'], report['mode'])
            self.app.show_results(report)

class ResultsScreen(BaseScreen):
    def __init__(self, master, app):
        super().__init__(master, app)
        
        TitleLabel(self, text="Test Complete!").pack(pady=(0, 20))
        
        self.stats_frame = ttk.Frame(self)
        self.stats_frame.pack(fill="x", pady=20)
        
        self.wpm_card = StatCard(self.stats_frame, "WPM", "0")
        self.wpm_card.pack(side="left", fill="x", expand=True, padx=5)
        
        self.acc_card = StatCard(self.stats_frame, "Accuracy", "0%")
        self.acc_card.pack(side="left", fill="x", expand=True, padx=5)
        
        self.mistakes_card = StatCard(self.stats_frame, "Mistakes", "0")
        self.mistakes_card.pack(side="left", fill="x", expand=True, padx=5)
        
        self.details_frame = ttk.LabelFrame(self, text="Mistyped Pairs", padding=15)
        self.details_frame.pack(fill="both", expand=True, pady=10)
        
        self.mistyped_lbl = ttk.Label(self.details_frame, text="", font=("Consolas", 12))
        self.mistyped_lbl.pack(anchor="w")
        
        self.chart_frame = ttk.Frame(self, height=150)
        self.chart_frame.pack(fill="x", pady=10)
        self.chart_canvas = tk.Canvas(self.chart_frame, bg="#2b2b2b", highlightthickness=0, height=150)
        self.chart_canvas.pack(fill="both", expand=True)
        
        btn_frame = ttk.Frame(self)
        btn_frame.pack(fill="x", pady=20)
        
        ttk.Button(btn_frame, text="Try Again", bootstyle="primary", 
                   command=lambda: self.app.start_test(self.report['mode'])).pack(side="left", padx=5)
        ttk.Button(btn_frame, text="Home", bootstyle="secondary", 
                   command=lambda: self.app.show_screen("HomeScreen")).pack(side="left", padx=5)
                   
    def show_report(self, report):
        self.report = report
        self.wpm_card.set_value(f"{report['final_wpm']:.1f}")
        self.acc_card.set_value(f"{report['accuracy']:.1f}%")
        self.mistakes_card.set_value(str(report['mistakes']))
        
        pairs = sorted(report['mistyped_pairs'].items(), key=lambda x: x[1], reverse=True)[:5]
        if pairs:
            pair_text = "\n".join([f"'{k}': {v} times" for k, v in pairs])
        else:
            pair_text = "Perfect! No mistakes."
            
        self.mistyped_lbl.config(text=pair_text)
        
        # Ensure canvas is rendered so dimensions are correct before drawing
        self.update_idletasks()
        self.draw_chart(report['wpm_history'])
        
    def draw_chart(self, history):
        self.chart_canvas.delete("all")
        if not history or len(history) < 2:
            self.chart_canvas.create_text(250, 75, text="Not enough data to graph WPM consistency", fill="white", font=("Consolas", 12))
            return
            
        width = self.chart_canvas.winfo_width()
        if width <= 1: width = 600
        height = self.chart_canvas.winfo_height()
        if height <= 1: height = 150
        
        max_wpm = max(history) * 1.2
        if max_wpm == 0: max_wpm = 100
        
        x_step = width / (len(history) - 1)
        
        points = []
        for i, wpm in enumerate(history):
            x = i * x_step
            y = height - (wpm / max_wpm * height)
            points.extend([x, y])
            
        self.chart_canvas.create_line(*points, fill="#00d2ff", width=3, smooth=True)

class LeaderboardScreen(BaseScreen):
    def __init__(self, master, app):
        super().__init__(master, app)
        
        TitleLabel(self, text="Leaderboard").pack(pady=(0, 20))
        
        self.tree = ttk.Treeview(self, columns=("Rank", "WPM", "Accuracy", "Mode"), show="headings", bootstyle="primary")
        self.tree.heading("Rank", text="Rank")
        self.tree.heading("WPM", text="WPM")
        self.tree.heading("Accuracy", text="Accuracy (%)")
        self.tree.heading("Mode", text="Mode")
        
        self.tree.column("Rank", width=50, anchor="center")
        self.tree.column("WPM", width=100, anchor="center")
        self.tree.column("Accuracy", width=100, anchor="center")
        self.tree.column("Mode", width=150, anchor="center")
        
        self.tree.pack(fill="both", expand=True, pady=10)
        
        ttk.Button(self, text="Back to Home", bootstyle="secondary", 
                   command=lambda: self.app.show_screen("HomeScreen")).pack(pady=20)
                   
    def refresh(self):
        for item in self.tree.get_children():
            self.tree.delete(item)
            
        scores = self.app.leaderboard.get_top_scores()
        for i, score in enumerate(scores):
            self.tree.insert("", "end", values=(i+1, f"{score['wpm']:.1f}", f"{score['accuracy']:.1f}", score['mode']))
