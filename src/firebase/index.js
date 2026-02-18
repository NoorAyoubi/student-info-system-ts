// src/firebase/index.js
// 🚫 Firebase temporarily disabled - for local use only

// Dummy data for local use
export const db = {
  // Empty object to avoid errors
};

export const auth = {
  currentUser: null,
  onAuthStateChanged: (callback) => {
    callback(null);
    return () => {};
  },
};

export const storage = {};

const app = {};
export default app;

console.log("🔥 Firebase disabled - using local data");
