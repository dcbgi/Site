// ─── Advent Calendar: Google sign-in + sync ──────────────────────────────────
// Reuses the SAME Firebase project and Google sign-in as the Bookmarks page
// (config imported from ../bookmarks/firebase-config.js), so if you're signed
// in there you're signed in here too.
//
// Your log lives in one private Firestore document per account:
//   adventLogs/{your uid}  →  { years: { "2026": { opened: [...], done: {...} } } }
//
// One-time setup — add this block to the Firestore rules (Firebase console →
// Firestore Database → Rules), inside `match /databases/{database}/documents`,
// next to the existing bookmarks block:
//
//   match /adventLogs/{uid} {
//     allow read, write: if request.auth != null && request.auth.uid == uid;
//   }
//
// If sign-in or the rules aren't available, the calendar keeps working and
// the log is simply saved in this browser (script.js handles that).

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getFirestore, doc, setDoc, onSnapshot, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { firebaseConfig } from "../bookmarks/firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

function whenReady(fn) {
  if (window.Advent) fn();
  else document.addEventListener("advent:ready", fn, { once: true });
}

whenReady(() => {
  const A = window.Advent;
  const authBtn = document.getElementById("auth-btn");
  let user = null;
  let unsub = null;
  let firstSnap = true;

  function ref() {
    return doc(db, "adventLogs", user.uid);
  }

  function write(log) {
    if (!user) return;
    setDoc(ref(), {
      years: { [A.year]: { opened: log.opened, done: log.done } },
      updatedAt: serverTimestamp(),
    }, { merge: true }).catch((err) => {
      console.warn("Advent log sync failed:", err);
      A.toast("Couldn't save to your account — saved on this device");
    });
  }

  A.onChange((log) => write(log));

  authBtn.addEventListener("click", () => {
    if (user) {
      signOut(auth);
    } else {
      signInWithPopup(auth, new GoogleAuthProvider()).catch((err) => {
        if (err && err.code !== "auth/popup-closed-by-user") A.toast("Sign-in didn't work — try again");
      });
    }
  });

  onAuthStateChanged(auth, (u) => {
    user = u;
    if (unsub) { unsub(); unsub = null; }
    A.setSignedIn(Boolean(u));
    authBtn.textContent = u ? "Sign out" : "Sign in";
    authBtn.title = u ? `Signed in as ${u.displayName || u.email || "you"}` : "Sign in with Google to save your log";
    if (!u) return;

    firstSnap = true;
    unsub = onSnapshot(ref(), (snap) => {
      if (snap.metadata.hasPendingWrites) return; // our own write echoing back
      const remote = (snap.exists() && snap.data().years && snap.data().years[A.year]) || null;
      if (firstSnap) {
        // First load after sign-in: combine this device with your account, so
        // anything logged while signed out is kept, then save the result.
        firstSnap = false;
        const merged = A.applyRemote(remote);
        write(merged);
      } else if (remote) {
        A.replaceWith(remote);
      }
    }, (err) => {
      console.warn("Advent log read failed:", err);
      A.toast("Couldn't load your log — check the Firestore rules");
    });
  });
});
