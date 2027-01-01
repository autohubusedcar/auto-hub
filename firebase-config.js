// Firebase web configuration for the separate Auto Hub project.
// Firebase web API keys identify the project; protect data with Firebase Security Rules.
window.AUTOHUB_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAa7RZ4XKWeG9Cp8c_UUtKtHoIlcqrP658",
  authDomain: "auto-hub-f53c6.firebaseapp.com",
  projectId: "auto-hub-f53c6",
  storageBucket: "auto-hub-f53c6.firebasestorage.app",
  messagingSenderId: "262226597601",
  appId: "1:262226597601:web:ea8149d338b9c5ea9949a0"
};

if (!firebase.apps.length) {
  firebase.initializeApp(window.AUTOHUB_FIREBASE_CONFIG);
}
window.autoHubDb = firebase.firestore();
window.autoHubStorage = firebase.storage();
window.autoHubAuth = firebase.auth();
