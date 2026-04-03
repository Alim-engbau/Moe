importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAaTPEhm9w9hajp6i3FdnhStLmebOgEROg",
  authDomain: "moeee-74e61.firebaseapp.com",
  projectId: "moeee-74e61",
  storageBucket: "moeee-74e61.firebasestorage.app",
  messagingSenderId: "227783315301",
  appId: "1:227783315301:web:275e708387c6f6ed745b8c"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || "Напоминание";
  const options = {
    body: payload?.notification?.body || "Открой приложение",
    icon: "./icons/icon-192.png",
    badge: "./icons/icon-192.png"
  };

  self.registration.showNotification(title, options);
});
