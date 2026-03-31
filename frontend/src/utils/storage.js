export const getLeaderboard = () => {
  try {
    const stored = JSON.parse(localStorage.getItem('typingLeaderboard')) || [];
    // Ensure data is clean
    return stored.filter(s => s && s.wpm !== undefined && s.wpm !== null && !isNaN(s.wpm));
  } catch (e) {
    console.error('Failed to parse leaderboard from storage', e);
    return [];
  }
};

export const saveScore = (report) => {
  // Sanity check to avoid corrupt data
  if (report.wpm === undefined || report.wpm === null || isNaN(report.wpm)) return;
  
  try {
    const stored = getLeaderboard();
    const newScore = {
      wpm: report.wpm,
      accuracy: report.accuracy,
      mode: report.mode,
      date: new Date().toISOString()
    };
    
    // Sort by WPM descending, then accuracy descending
    const updated = [...stored, newScore].sort((a, b) => {
      if (b.wpm !== a.wpm) return b.wpm - a.wpm;
      return b.accuracy - a.accuracy;
    }).slice(0, 10);
    
    localStorage.setItem('typingLeaderboard', JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save score to storage', e);
  }
};

export const clearLeaderboard = () => {
  try {
    localStorage.removeItem('typingLeaderboard');
  } catch (e) {
    console.error('Failed to clear leaderboard', e);
  }
};
