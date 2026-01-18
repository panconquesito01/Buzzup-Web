import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database"; // RTDB
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyDkP_G9Hijj9p9tvhPwmmqVaWygnuUDJ4c",
    authDomain: "buzzup-12cd0.firebaseapp.com",
    databaseURL: "https://buzzup-12cd0-default-rtdb.firebaseio.com",
    projectId: "buzzup-12cd0",
    storageBucket: "buzzup-12cd0.firebasestorage.app",
    messagingSenderId: "593315023262",
    appId: "1:593315023262:web:cbe30f41dc3b697de2ae8f",
    measurementId: "G-MWHQ3FQYB9"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Conditionally init analytics (client-side only)
let analytics;
if (typeof window !== "undefined") {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });

    // --- APP CHECK RE-ENABLED FOR DEBUGGING ---
    // To fix "token invalid" errors, this specific token MUST be added to Firebase Console:
    // be5ab16c-4689-40e9-b9e4-465b833fa566

    // @ts-ignore
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = "be5ab16c-4689-40e9-b9e4-465b833fa566";

    import("firebase/app-check").then((firebaseAppCheck) => {
        firebaseAppCheck.initializeAppCheck(app, {
            // Using a placeholder key is fine because debug token takes priority on localhost
            provider: new firebaseAppCheck.ReCaptchaEnterpriseProvider("6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"),
            isTokenAutoRefreshEnabled: true,
        });
        console.log("App Check initialized with Debug Token: be5ab16c-4689-40e9-b9e4-465b833fa566");
    });
}

const auth = getAuth(app);
const db = getFirestore(app);
const rtdb = getDatabase(app);
const storage = getStorage(app);

export { app, analytics, auth, db, rtdb, storage };
