# Firebase sozlash

Ilova telefon orqali SMS tasdiqlash va foydalanuvchiga ajratilgan Firestore bazasini ishlatadi. Loyiha hozircha Firebase konfiguratsiyasi kiritilmaguncha kirish ekranida turadi.

1. [Firebase Console](https://console.firebase.google.com/) da loyiha yarating va Web ilova qo‘shing.
2. **Authentication → Sign-in method** ichida **Phone** usulini yoqing. SMS region policy’da Uzbekistan (+998) ruxsat etilganini tekshiring.
3. **Authentication → Settings → Authorized domains** ga `zayniddinoo98.github.io` ni qo‘shing.
4. **Firestore Database** yarating. **Rules** sahifasiga ushbu repodagi `firestore.rules` qoidalarini joylang va publish qiling.
5. Web ilovaning Firebase konfiguratsiya qiymatlarini `firebase-config.js` ichidagi `REPLACE_...` qiymatlar o‘rniga kiriting. Bu web konfiguratsiya ommaviy client config hisoblanadi; **service account private key yoki Admin SDK kalitlarini hech qachon bu repoga qo‘shmang**.
6. `firebase-config.js` va `firestore.rules` o‘zgarishlarini GitHub’ga yuboring. GitHub Pages qayta build bo‘lgach, SMS kirish yoqiladi.

Yangi telefon raqami birinchi marta tasdiqlanganda Firebase akkaunt yaratadi; keyingi kirishlar o‘sha akkauntga ulanadi. Xarajatlar `users/{uid}/expenses` ichida saqlanadi, qoidalar boshqa foydalanuvchilarga ularni o‘qish yoki o‘zgartirishga ruxsat bermaydi. Firebase SMS yuborishda hududiy cheklov yoki billing talab qilishi mumkin.

Joriy ilovadagi qurilmada saqlangan eski xarajatlar birinchi kirishda, Firestore kolleksiyasi bo‘sh bo‘lsa, shu akkauntga ko‘chirishni so‘raydi.
