<div dir="rtl">

# ESSENCE — متجر العطور

> 🚧 **المشروع قيد التطوير** ولم يكتمل بعد. الميزات الحالية والمتبقية في قسم [حالة المشروع](#حالة-المشروع).

متجر إلكتروني للعطور بواجهتين عربية وإنكليزية، مع لوحة تحكم لإدارة المنتجات ومحتوى الصفحة الرئيسية. مبني بـ **Next.js** و **Payload CMS**.

> **English:** ESSENCE is a bilingual (English / Arabic RTL) perfume storefront built with Next.js 16, Payload CMS 3, PostgreSQL and Tailwind CSS 4. Work in progress.

![الصفحة الرئيسية](docs/screenshots/hero.png)

## لقطات الشاشة

### المنتجات

![المنتجات](docs/screenshots/collection.png)

### تفاصيل المنتج

![تفاصيل المنتج](docs/screenshots/details.png)

### أقسام الصفحة الرئيسية

![أقسام الصفحة الرئيسية](docs/screenshots/selections.png)

## حالة المشروع

| الميزة | الحالة |
|---|---|
| الصفحة الرئيسية بفيديو ومحتوى من لوحة التحكم | ✅ |
| عرض المنتجات ونافذة التفاصيل | ✅ |
| تبديل اتجاه الواجهة RTL / LTR | ✅ |
| لوحة تحكم Payload | ✅ |
| ترجمة محتوى المتجر بالكامل | 🚧 |
| سلة التسوق وإتمام الطلب | 🚧 الواجهة فقط |
| صفحة المنتج المستقلة | 🚧 |
| فلترة المنتجات | 🚧 |

## التقنيات

- **Next.js 16** (App Router) و **React 19**
- **Payload CMS 3**: لوحة التحكم و API
- **PostgreSQL**: قاعدة البيانات
- **Vercel Blob**: تخزين الصور في الاستضافة
- **Tailwind CSS 4 + shadcn/ui**
- **next-i18next**: تعدد اللغات

## البنية

```mermaid
flowchart LR
    V["الزائر"] --> N["Next.js: /en و /ar"]
    A["المدير"] --> P["Payload: /admin"]
    N --> API["Payload Local API"]
    P --> API
    API --> DB[("PostgreSQL")]
    API --> M[("Vercel Blob أو ملفات محلية")]
```

## التشغيل محلياً

### المتطلبات

- Node.js **20.9** أو أحدث
- pnpm
- Docker (لقاعدة البيانات)

### الخطوات

</div>

```bash
git clone https://github.com/ammar-tayyeb/perfume.git
cd perfume
pnpm install
docker compose up -d postgres
```

<div dir="rtl">

أنشئ ملف `.env.local` في جذر المشروع:

</div>

```env
DATABASE_URL=postgresql://perfume:perfume@localhost:5432/perfume
PAYLOAD_SECRET=change-me-to-a-long-random-string
# اختياري محلياً، مطلوب لتخزين الصور على Vercel Blob
BLOB_READ_WRITE_TOKEN=
```

```bash
pnpm dev
```

<div dir="rtl">

| الرابط | الوظيفة |
|---|---|
| `http://localhost:3000/en` | المتجر بالإنكليزية |
| `http://localhost:3000/ar` | المتجر بالعربية |
| `http://localhost:3000/admin` | لوحة التحكم |

### أول تشغيل

1. افتح `/admin` وأنشئ أول مستخدم، واختر **Role = admin** (القيمة الافتراضية `customer`).
2. أضف الصور من **Media** ثم المنتجات من **Products**.
3. عبّئ **Home Page**: العبارة الرئيسية والفيديو وصورة التحميل.

## الأوامر

| الأمر | الوظيفة |
|---|---|
| `pnpm dev` | وضع التطوير |
| `pnpm build` | بناء نسخة الإنتاج |
| `pnpm start` | تشغيل نسخة الإنتاج |
| `pnpm generate:types` | توليد أنواع TypeScript من Payload |
| `pnpm test` | اختبارات Vitest و Playwright |

## هيكل المشروع

</div>

```text
src/
├── app/
│   ├── (frontend)/[lng]/   # صفحات المتجر
│   ├── (payload)/          # لوحة التحكم و API
│   └── i18n/locales/       # ملفات الترجمة
├── collections/            # Users, Media, Products
├── globals/                # HomePage
├── components/             # مكونات الواجهة
└── payload.config.ts
```
