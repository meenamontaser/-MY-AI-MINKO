MY-AI-MINKO — مدير أولًا (نسخة ربط أولي)

محتويات النسخة:
- واجهة عربية متجاوبة.
- تسجيل دخول Firebase Email/Password.
- ملف إعدادات Firebase منفصل.
- Firestore مغلق افتراضيًا بقواعد آمنة مبدئية.

خطواتك:
1) فك ضغط الملف.
2) افتح public/firebase-config.js بمحرر نصوص.
3) انقل القيم من Firebase Console > Project settings > Your apps:
   apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId.
4) احفظ الملف. لا تضع كلمات مرور أو Service Account أو مفاتيح خادم هنا.
5) لا ترفع إعدادات سرية إلى GitHub.
6) هذه الملفات لا تعني أن الموقع منشور أو أن محرك AI يعمل.

مهم:
- واجهة تسجيل الدخول تحتاج استضافة HTTP/HTTPS، لا تفتح index.html مباشرة من file://.
- قبل نشر Firestore rules، يجب إضافة قواعد بيانات دقيقة واختبارها.
- محرك الذكاء الاصطناعي، رفع الملفات، توليد الصور/المستندات وتنفيذ الأكواد غير موصولة بعد.
- Firebase Cloud Functions قد تتطلب Blaze billing؛ لا تنشرها أو ترقي الخطة قبل مراجعة التكلفة.
- استخدم Firebase Hosting أو بديلًا مجانيًا مناسبًا للاستضافة الأولية.
