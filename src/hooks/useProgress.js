// Hook personalizado para gestionar el progreso del usuario con localStorage
export const useProgress = () => {
  const STORAGE_KEY = 'detective_del_texto_progress';
  const PROFILE_KEY = 'detective_del_texto_profile';

  const getProgress = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error reading progress:', error);
      return {};
    }
  };

  const saveProgress = (bookId, levelId, score) => {
    try {
      const progress = getProgress();
      if (!progress[bookId]) {
        progress[bookId] = {};
      }
      progress[bookId][levelId] = {
        completed: true,
        score,
        completedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      return progress;
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const isLevelCompleted = (bookId, levelId) => {
    const progress = getProgress();
    return progress[bookId]?.[levelId]?.completed || false;
  };

  const getLevelScore = (bookId, levelId) => {
    const progress = getProgress();
    return progress[bookId]?.[levelId]?.score || null;
  };

  const canAccessLevel = (bookId, levels, currentLevelId) => {
    const currentIndex = levels.findIndex((l) => l.id === currentLevelId);
    if (currentIndex === 0) return true; // El primer nivel siempre accesible
    const previousLevel = levels[currentIndex - 1];
    return isLevelCompleted(bookId, previousLevel.id);
  };

  const getAllProgress = () => getProgress();

  const clearProgress = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing progress:', error);
    }
  };

  // --- Profile management ---
  const defaultProfile = () => ({
    detectiveName: null,
    detectiveXP: 0,
    detectiveRank: 'Novato',
    badges: [],
    completedMissions: [],
    recoveredPages: 0,
    inventory: [],
    lastLogin: null,
  });

  const getProfile = () => {
    try {
      const stored = localStorage.getItem(PROFILE_KEY);
      return stored ? JSON.parse(stored) : defaultProfile();
    } catch (error) {
      console.error('Error reading profile:', error);
      return defaultProfile();
    }
  };

  const saveProfile = (profile) => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      return profile;
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  const createProfile = (name) => {
    const profile = defaultProfile();
    profile.detectiveName = name;
    profile.lastLogin = new Date().toISOString();
    return saveProfile(profile);
  };

  const updateProfile = (updates) => {
    const profile = getProfile();
    const merged = { ...profile, ...updates };
    return saveProfile(merged);
  };

  const rankFromXP = (xp) => {
    if (xp >= 3000) return 'Detective Legendario';
    if (xp >= 1500) return 'Maestro de los Textos';
    if (xp >= 700) return 'Detective Experto';
    if (xp >= 300) return 'Investigador';
    if (xp >= 100) return 'Explorador';
    return 'Novato';
  };

  const addXP = (amount) => {
    const profile = getProfile();
    profile.detectiveXP = (profile.detectiveXP || 0) + (amount || 0);
    profile.detectiveRank = rankFromXP(profile.detectiveXP);
    saveProfile(profile);
    return profile;
  };

  const addBadge = (badge) => {
    const profile = getProfile();
    if (!profile.badges.includes(badge)) {
      profile.badges.push(badge);
      saveProfile(profile);
    }
    return profile;
  };

  const addRecoveredPage = () => {
    const profile = getProfile();
    profile.recoveredPages = (profile.recoveredPages || 0) + 1;
    saveProfile(profile);
    return profile;
  };

  const completeBook = (bookId) => {
    const profile = getProfile();
    profile.completedMissions = profile.completedMissions || [];
    if (!profile.completedMissions.includes(bookId)) {
      profile.completedMissions.push(bookId);
      saveProfile(profile);
    }
    return profile;
  };

  const isBookCompleted = (bookId) => {
    const profile = getProfile();
    return (profile.completedMissions || []).includes(bookId);
  };

  const getCompletedBooksCount = () => {
    const profile = getProfile();
    return (profile.completedMissions || []).length;
  };

  const getRecoveredPages = () => {
    const profile = getProfile();
    return profile.recoveredPages || 0;
  };

  const updateLastLogin = () => {
    const profile = getProfile();
    profile.lastLogin = new Date().toISOString();
    saveProfile(profile);
    return profile;
  };

  return {
  getProgress,
  saveProgress,
  isLevelCompleted,
  getLevelScore,
  canAccessLevel,
  getAllProgress,
  clearProgress,

  getProfile,
  createProfile,
  saveProfile,
  updateProfile,
  addXP,
  addBadge,
  addRecoveredPage,
  getRecoveredPages,
  updateLastLogin,

  completeBook,
  isBookCompleted,
  getCompletedBooksCount,
};
};
