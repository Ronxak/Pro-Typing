import os
import wave
import struct
import math

try:
    import pygame
    PYGAME_AVAILABLE = True
except ImportError:
    PYGAME_AVAILABLE = False

class SoundManager:
    def __init__(self, data_dir="data/sounds"):
        self.data_dir = data_dir
        os.makedirs(self.data_dir, exist_ok=True)
        self.sounds = {}
        
        if PYGAME_AVAILABLE:
            pygame.mixer.init()
            self._ensure_sounds_exist()
            self._load_sounds()
            
    def _generate_wav(self, filename, frequency, duration, volume=0.5):
        filepath = os.path.join(self.data_dir, filename)
        if os.path.exists(filepath):
            return
            
        sample_rate = 44100
        n_samples = int(sample_rate * duration)
        
        with wave.open(filepath, 'w') as wav_file:
            wav_file.setnchannels(1)
            wav_file.setsampwidth(2)
            wav_file.setframerate(sample_rate)
            
            for i in range(n_samples):
                t = float(i) / sample_rate
                # Envelope to avoid clicking sound at the ends
                envelope = 1.0
                if i < 100:
                    envelope = i / 100
                elif i > n_samples - 100:
                    envelope = (n_samples - i) / 100
                    
                value = int(volume * envelope * 32767.0 * math.sin(2.0 * math.pi * frequency * t))
                data = struct.pack('<h', value)
                wav_file.writeframesraw(data)
                
    def _ensure_sounds_exist(self):
        # Soft click for correct key
        self._generate_wav('click.wav', 800, 0.05, 0.2)
        # Low beep for error
        self._generate_wav('error.wav', 150, 0.15, 0.3)
        # High pleasant sound for success
        self._generate_wav('success.wav', 600, 0.3, 0.3)
        
    def _load_sounds(self):
        try:
            self.sounds['click'] = pygame.mixer.Sound(os.path.join(self.data_dir, 'click.wav'))
            self.sounds['error'] = pygame.mixer.Sound(os.path.join(self.data_dir, 'error.wav'))
            self.sounds['success'] = pygame.mixer.Sound(os.path.join(self.data_dir, 'success.wav'))
        except Exception as e:
            print(f"Error loading sounds: {e}")
            
    def play(self, sound_name):
        if not PYGAME_AVAILABLE:
            return
        if sound_name in self.sounds:
            self.sounds[sound_name].play()
