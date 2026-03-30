export const calculateWPM = (correctChars, elapsedSeconds) => {
  if (elapsedSeconds <= 0) return 0;
  // WPM Formula: (characters / 5) / minutes
  return Math.max(0, Math.round((correctChars / 5) / (elapsedSeconds / 60)));
};

export const calculateAccuracy = (correctChars, totalTypedChars) => {
  if (totalTypedChars === 0) return 100;
  return Math.max(0, Math.round((correctChars / totalTypedChars) * 100));
};
