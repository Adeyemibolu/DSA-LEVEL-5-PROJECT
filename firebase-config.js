const firebaseConfig = {
  apiKey: "AIzaSyB787f52r_D79WUgA1hARZFWyM9P_thLo4",
  authDomain: "level5-project-5c761.firebaseapp.com",
  databaseURL: "https://level5-project-5c761-default-rtdb.firebaseio.com",
  projectId: "level5-project-5c761",
  storageBucket: "level5-project-5c761.appspot.com",
  messagingSenderId: "90703868542",
  appId: "1:90703868542:web:f4db5532af50ba30e5de2f"
};

if (typeof firebase === 'undefined') {
  console.error('Firebase SDK not found. Make sure the compat scripts are loaded in index.html');
} else {
  try {
    firebase.initializeApp(firebaseConfig);
    window.rtdb = firebase.database();
    window.db = firebase.firestore();
    console.log('Firebase initialized', firebaseConfig.projectId);
  } catch (e) {
    console.error('Error initializing Firebase', e);
  }
}
