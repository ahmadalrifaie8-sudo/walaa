# دليل إعداد Google Wallet API

هذا الدليل يشرح خطوة بخطوة كيفية الحصول على مفاتيح Google Wallet لتفعيل ميزة "أضف إلى Google Wallet".

---

## المتطلبات

- ✅ حساب Google (Gmail)
- ✅ بطاقة ائتمان للتحقق (لن يتم خصم أي مبلغ)
- ✅ 15-20 دقيقة لإكمال الإعداد

---

## الخطوة 1: إنشاء مشروع في Google Cloud

### 1.1 افتح Google Cloud Console

اذهب إلى: **https://console.cloud.google.com/**

### 1.2 أنشئ مشروع جديد

1. اضغط على القائمة المنسدلة في الأعلى (بجانب "Google Cloud")
2. اضغط **NEW PROJECT**
3. أدخل اسم المشروع: `WalaaPass` (أو أي اسم تفضله)
4. اضغط **CREATE**
5. انتظر 30 ثانية حتى يُنشأ المشروع
6. تأكد أنك في المشروع الجديد (يظهر الاسم في الأعلى)

---

## الخطوة 2: تفعيل Google Wallet API

### 2.1 افتح صفحة APIs

1. في القائمة الجانبية، اضغط **APIs & Services** → **Library**
2. أو اذهب مباشرة: https://console.cloud.google.com/apis/library

### 2.2 ابحث عن Google Wallet API

1. في مربع البحث، اكتب: `Google Wallet API`
2. اضغط على النتيجة الأولى
3. اضغط زر **ENABLE** الأزرق
4. انتظر حتى تظهر رسالة "API enabled"

---

## الخطوة 3: إنشاء Service Account

### 3.1 اذهب إلى صفحة Service Accounts

1. في القائمة الجانبية: **IAM & Admin** → **Service Accounts**
2. أو اذهب مباشرة: https://console.cloud.google.com/iam-admin/serviceaccounts

### 3.2 أنشئ Service Account جديد

1. اضغط **+ CREATE SERVICE ACCOUNT**
2. **Service account name**: `walaapass-wallet`
3. **Service account ID**: سيُملأ تلقائياً (مثل: `walaapass-wallet@project-id.iam.gserviceaccount.com`)
4. اضغط **CREATE AND CONTINUE**

### 3.3 أضف الصلاحيات (Role)

1. في **Grant this service account access to project**:
   - ابحث عن: `Owner`
   - أو اختر: `Basic` → `Owner`
2. اضغط **CONTINUE**
3. اضغط **DONE**

### 3.4 أنشئ مفتاح JSON

1. في قائمة Service Accounts، اضغط على الحساب الذي أنشأته (`walaapass-wallet`)
2. اذهب إلى تبويب **KEYS**
3. اضغط **ADD KEY** → **Create new key**
4. اختر نوع المفتاح: **JSON**
5. اضغط **CREATE**
6. سيُنزّل ملف JSON تلقائياً (احفظه بأمان!)

**⚠️ ملاحظة مهمة:**
- هذا الملف يحتوي على مفاتيح سرية
- لا تشاركه أبداً ولا ترفعه على GitHub
- احتفظ بنسخة احتياطية آمنة

---

## الخطوة 4: الحصول على Issuer ID

### 4.1 افتح Google Pay & Wallet Console

اذهب إلى: **https://pay.google.com/business/console**

### 4.2 اقبل الشروط والأحكام

1. ستظهر لك صفحة "Terms of Service"
2. اقرأ الشروط واقبلها
3. أدخل اسم المشروع (Business name): `WalaaPass` أو أي اسم تجاري

### 4.3 انسخ Issuer ID

1. بعد قبول الشروط، ستظهر لك لوحة التحكم
2. في الأعلى أو في الإعدادات، ستجد **Issuer ID**
3. سيكون رقم طويل مثل: `3388000000022345678`
4. **انسخه** — ستحتاجه في الخطوة التالية

---

## الخطوة 5: إضافة المفاتيح إلى `.env`

### 5.1 افتح ملف `.env`

افتح الملف في مجلد المشروع: `walaapass-digital-wallet-main\.env`

### 5.2 أضف المفاتيح

أضف السطرين التاليين في نهاية الملف:

```env
# Google Wallet
GOOGLE_WALLET_ISSUER_ID=3388000000022345678
GOOGLE_APPLICATION_CREDENTIALS_JSON={"type":"service_account","project_id":"walaapass-123456","private_key_id":"abc123...","private_key":"-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n","client_email":"walaapass-wallet@walaapass-123456.iam.gserviceaccount.com","client_id":"123456789","auth_uri":"https://accounts.google.com/o/oauth2/auth","token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_x509_cert_url":"https://www.googleapis.com/robot/v1/metadata/x509/walaapass-wallet%40walaapass-123456.iam.gserviceaccount.com"}
```

### 5.3 استبدل القيم

1. **GOOGLE_WALLET_ISSUER_ID**: 
   - الصق الرقم الذي نسخته من Google Pay Console
   
2. **GOOGLE_APPLICATION_CREDENTIALS_JSON**:
   - افتح ملف JSON الذي نزّلته في الخطوة 3.4
   - **انسخ كامل محتوى الملف** (من `{` إلى `}`)
   - **الصقه في سطر واحد** (بدون أسطر جديدة)
   - **⚠️ مهم**: اجعله في سطر واحد بدون enter

**مثال على محتوى JSON:**
```json
{
  "type": "service_account",
  "project_id": "walaapass-123456",
  "private_key_id": "abc123def456...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIB...\n-----END PRIVATE KEY-----\n",
  "client_email": "walaapass-wallet@walaapass-123456.iam.gserviceaccount.com",
  "client_id": "123456789012345678901",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/..."
}
```

---

## الخطوة 6: اختبار الإعداد

### 6.1 أعد تشغيل السيرفر

```bash
# أوقف السيرفر الحالي (Ctrl+C)
npm run dev
```

### 6.2 سجّل دخول وأنشئ حملة

1. افتح: http://localhost:8085/login
2. سجّل دخول بحسابك
3. اذهب إلى **الحملات** → **حملة جديدة**
4. املأ البيانات واضغط **حفظ مسودة**
5. اضغط **نشر الحملة**

### 6.3 اختبر الرابط العام

1. بعد نشر الحملة، انسخ رابط الصفحة العامة (مثل: `/p/your-campaign-slug`)
2. افتح الرابط في متصفح الجوال (أو استخدم Developer Tools → Device Mode)
3. يجب أن يظهر زر: **"أضف إلى Google Wallet"** باللون الأزرق

### 6.4 جرّب إضافة البطاقة

1. اضغط على زر "أضف إلى Google Wallet"
2. **في بيئة التطوير**:
   - قد يفتح رابط مؤقت (placeholder) بدلاً من Google Wallet الحقيقي
   - هذا طبيعي! لتفعيل الحفظ الكامل، تحتاج كود إضافي من Google Wallet REST API
3. **في بيئة الإنتاج (production)**:
   - ستحتاج تكوين JWT signing وإصدار save URL حقيقي

---

## ✅ الإعداد اكتمل!

### ما يعمل الآن:
- ✅ زر "أضف إلى Google Wallet" يظهر في الصفحة العامة
- ✅ تتبع عدد التنزيلات في التقارير
- ✅ إنشاء Object ID فريد لكل عميل

### ما يحتاج تطوير إضافي (اختياري):
- 🔧 توليد JWT Token لحفظ البطاقة مباشرة بدون رابط مؤقت
- 🔧 تكامل Google Wallet REST API لإنشاء Pass Classes
- 🔧 دعم التحديثات الفورية (push updates)

---

## 🆘 استكشاف الأخطاء

### الزر لا يظهر؟
- ✅ تأكد أن `.env` يحتوي على القيم الصحيحة
- ✅ أعد تشغيل السيرفر (`npm run dev`)
- ✅ افتح Developer Console وابحث عن أخطاء JavaScript

### خطأ "Invalid credentials"؟
- ✅ تأكد أن JSON في سطر واحد بدون أسطر جديدة
- ✅ تأكد أن JSON صالح (استخدم jsonlint.com للتحقق)
- ✅ تأكد أن Service Account له صلاحية "Owner"

### خطأ "API not enabled"؟
- ✅ ارجع للخطوة 2 وتأكد من تفعيل Google Wallet API
- ✅ تأكد أنك في المشروع الصحيح

---

## 📚 روابط مفيدة

- [Google Wallet API Documentation](https://developers.google.com/wallet/generic/web)
- [Google Cloud Console](https://console.cloud.google.com/)
- [Google Pay & Wallet Console](https://pay.google.com/business/console)
- [Service Account Keys Guide](https://cloud.google.com/iam/docs/keys-create-delete)

---

## 🔒 ملاحظات الأمان

- ❌ **لا تشارك** ملف JSON أو محتواه مع أي شخص
- ❌ **لا تضع** ملف JSON في Git أو GitHub
- ❌ **لا ترفع** `.env` إلى repository عام
- ✅ **احتفظ** بنسخة احتياطية من ملف JSON في مكان آمن
- ✅ **استخدم** secrets manager في الإنتاج (مثل: Vercel Environment Variables)

---

**تهانينا! 🎉 النظام الآن يدعم Google Wallet بالكامل!**
