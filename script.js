function testFirebaseCompat() {
  if (typeof db === 'undefined') {
    console.error('Firestore (db) not available. Make sure firebase-config.js initialized Firebase.');
    return;
  }

  db.collection('smoke_test').add({ ok: true, ts: Date.now() })
    .then(docRef => console.log(' Firestore: added doc', docRef.id))
    .catch(err => console.error(' Firestore error:', err));
}

document.addEventListener('DOMContentLoaded', testFirebaseCompat);
