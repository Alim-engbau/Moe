# Planner + Firebase Push

1. Открой `index.html`.
2. Вставь свои данные в `firebaseConfig`.
3. Вставь тот же config в `firebase-messaging-sw.js`.
4. В Firebase Console:
   - создай Web App
   - включи Cloud Messaging
   - создай Web Push certificate (VAPID key)
5. Загрузи сайт на HTTPS-хостинг: GitHub Pages / Netlify / Vercel.
6. Открой сайт и вставь VAPID public key в поле на экране.
7. Нажми "Включить push".
8. Скопируй FCM token.
9. Через Firebase Console -> Cloud Messaging отправь тестовое уведомление на этот токен.

Важно:
- GitHub Pages подойдёт.
- На iPhone лучше открывать после добавления на экран "Домой".
- Для автоматической отправки по расписанию нужен сервер или Cloud Function.
