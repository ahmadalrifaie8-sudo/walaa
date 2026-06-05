# WalaaPass | ولاء باس

منصة عربية لبطاقات الولاء والكوبونات داخل Apple Wallet و Google Wallet.

## المتطلبات

- Node.js 20+
- مشروع [Supabase](https://supabase.com) (PostgreSQL) — مرتبط عبر `supabase link`
- حساب [Clerk](https://clerk.com) للمصادقة
- (اختياري) Stripe، Vercel Blob، شهادات Apple/Google للمحفظة

## التشغيل المحلي

```bash
npm install
cp .env.example .env
# عبّئ .env (انظر .env.example): DATABASE_URL, VITE_SUPABASE_*, Clerk
supabase link --project-ref YOUR_REF   # مرة واحدة
npm run db:push
npm run dev
```

افتح `http://localhost:8080` (أو المنفذ الذي يعرضه Vite).

## أوامر مفيدة

| الأمر               | الوصف                         |
| ------------------- | ----------------------------- |
| `npm run dev`       | خادم التطوير                  |
| `npm run build`     | بناء الإنتاج (Nitro → Vercel) |
| `npm run lint`      | ESLint                        |
| `npm run format`    | Prettier                      |
| `npm run db:push`   | تطبيق مخطط Drizzle على Supabase |
| `supabase status`   | حالة المشروع المرتبط محلياً     |
| `npm run db:studio` | Drizzle Studio                |

## النشر على Vercel

1. اربط المستودع بمشروع Vercel.
2. أضف متغيرات البيئة من `.env.example` (خصوصاً `DATABASE_URL` من Supabase → Settings → Database، ويفضّل **Connection pooler**).
3. `buildCommand`: `npm run build` (افتراضي).
4. عيّن `VITE_APP_URL` إلى نطاق الإنتاج.

## هيكل المسارات

- `/` — صفحة تسويقية
- `/login`, `/register` — مصادقة
- `/app/*` — لوحة تحكم الأعمال
- `/p/:slug` — صفحة عميل لإضافة البطاقة للمحفظة
- `/legal/privacy`, `/legal/terms`

## الترخيص

خاص — WalaaPass.
