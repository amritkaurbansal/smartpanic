import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBidVuGV9JPZiTDoGS6Bf0SKsbBeNVYrdI",
  authDomain: "smartpanic-cd37b.firebaseapp.com",
  projectId: "smartpanic-cd37b",
  storageBucket: "smartpanic-cd37b.firebasestorage.app",
  messagingSenderId: "950620249811",
  appId: "1:950620249811:web:c4c27300add8e130257e26",
  measurementId: "G-CSEJ1QBWS2"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// Get FCM Token
export const requestFCMToken = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const token = await getToken(messaging, {
        vapidKey: "BLjWrvxdo0Mv-neq0N78zMG9G4BB9F-Fza0nKexflSLMcdl5n0rYUiNygx51jN0uXM6rNxiyK0StfTlRxIh7e2c",
      });
      console.log("✅ FCM Token:", token);
      return token;
    } else {
      console.warn("🚫 Notification permission denied");
      return null;
    }
  } catch (err) {
    console.error("FCM error:", err);
    return null;
  }
};

// Listen for foreground notifications
onMessage(messaging, (payload) => {
  console.log("📩 Notification received while app open:", payload);
});