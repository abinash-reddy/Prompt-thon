import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, db } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Store/Update user in Firestore
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      lastLogin: serverTimestamp(),
    }, { merge: true });

    // Update local profile for app context
    const profile = {
      name: user.displayName,
      preference: 'Veg' // Default if not found
    };

    // Check if user already has preferences saved
    const userSnap = await getDoc(userRef);
    if (userSnap.exists() && userSnap.data().preference) {
      profile.preference = userSnap.data().preference;
    }

    localStorage.setItem('crave_profile', JSON.stringify(profile));
    return { user, profile };
  } catch (error) {
    console.error("Login Error:", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
    localStorage.removeItem('crave_profile');
  } catch (error) {
    console.error("Logout Error:", error);
    throw error;
  }
};
