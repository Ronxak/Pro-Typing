export const getMostCommonMistakes = (mistypedPairs) => {
  // Returns top 5 mistyped character pairs
  return Object.entries(mistypedPairs)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
};

export const generateChartData = (wpmHistory) => {
  // Format WPM history array into chart readable objects
  return wpmHistory.map((wpm, i) => ({
    second: i + 1,
    wpm: wpm
  }));
};
