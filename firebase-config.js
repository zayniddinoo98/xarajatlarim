export const firebaseConfig = {
  apiKey: "AIzaSyBcVoNZBvb52iIl48ejdsz3AA1_aUbnsOg",
  authDomain: "xarajatlar-faeef.firebaseapp.com",
  projectId: "xarajatlar-faeef",
  storageBucket: "xarajatlar-faeef.firebasestorage.app",
  messagingSenderId: "698718985577",
  appId: "1:698718985577:web:776059a5416b1612c671f8"
};

export const isFirebaseConfigured =
  firebaseConfig.apiKey.startsWith("AIza") &&
  !firebaseConfig.projectId.startsWith("REPLACE_") &&
  !firebaseConfig.appId.startsWith("REPLACE_");
