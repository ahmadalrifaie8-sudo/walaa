# إنشاء حساب تجريبي على النظام

## الخطوات

### 1. أكمل إعداد Clerk

افتح ملف `.env` وألصق مفاتيح Clerk التي حصلت عليها:
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_... (ألصق مفتاحك هنا)
CLERK_SECRET_KEY=sk_test_... (ألصق مفتاحك هنا)
```

### 2. أعد تشغيل السيرفر

أوقف السيرفر الحالي بـ `Ctrl+C` ثم شغّله مرة أخرى:
```bash
npm run dev
```

### 3. سجّل حساب جديد

1. افتح: http://localhost:8085/register
2. سجّل بإيميل جديد (مثل: test@example.com)
3. بعد التسجيل، سيظهر لك Clerk User ID

### 4. أنشئ المستخدم في قاعدة البيانات (اختياري إذا لم يُنشأ تلقائياً)

إذا واجهت خطأ أثناء الدخول، استخدم السكريبت لإنشاء المستخدم يدوياً:

```bash
# احصل على Clerk User ID من لوحة Clerk Dashboard → Users
node scripts/provision-clerk-user.mjs user_XXXXXXXXXXXX test@example.com
```

### 5. ادخل للوحة التحكم

افتح: http://localhost:8085/app

---

## مثال كامل

```bash
# 1. أكمل .env بمفاتيح Clerk
# 2. أعد تشغيل السيرفر
npm run dev

# 3. سجّل حساب على: http://localhost:8085/register
# 4. إذا لزم الأمر، نفّذ:
node scripts/provision-clerk-user.mjs user_2abc123xyz test@walaapass.com

# 5. افتح: http://localhost:8085/app
```

---

## البيانات الافتراضية التي ستُنشأ

- **اسم المنظمة**: مشروع ولاء باس
- **الدور**: owner (مالك)
- **الفرع الافتراضي**: الفرع الرئيسي - بغداد
- **الخطة**: starter (مجاني - حملة واحدة)

---

## الميزات المتاحة بدون إعدادات إضافية

✅ إنشاء الحملات  
✅ تعديل الحملات  
✅ عرض قائمة الحملات  
✅ نشر الحملة (draft → published)  
✅ صفحة العميل العامة `/p/:slug`  
✅ التقارير والإحصاءات  

❌ رفع الشعارات (يحتاج BLOB_READ_WRITE_TOKEN)  
❌ Apple Wallet تنزيل (يحتاج شهادة Apple)  
❌ Google Wallet تنزيل (يحتاج مفاتيح Google)  
❌ الدفع بـ Stripe (يحتاج مفاتيح Stripe)  

---

## الحصول على القيم الناقصة الاختيارية

### Vercel Blob (لرفع الشعارات)
1. https://vercel.com/dashboard
2. Storage → Create Blob Store
3. انسخ `BLOB_READ_WRITE_TOKEN`

### Apple PassKit (للبطاقات في Apple Wallet)
1. حساب Apple Developer (99$/سنة)
2. إنشاء Pass Type ID
3. تصدير شهادة .p12
4. تحويلها إلى base64

### Google Wallet (للبطاقات في Google Wallet)
1. Google Cloud Console
2. إنشاء Service Account
3. تفعيل Google Wallet API
4. تنزيل credentials.json

### Stripe (للدفع)
1. https://stripe.com
2. انسخ Secret Key و Webhook Secret
3. أنشئ Products للخطط (Starter/Growth/Enterprise)
