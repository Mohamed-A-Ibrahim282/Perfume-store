# عطّار · ATTAR — Perfume Store (Frontend)

متجر عطور فاخر ثنائي اللغة (عربي + English) مبني بـ **Next.js (App Router) + TypeScript + Tailwind CSS**.
هذا المشروع **Front-end فقط** بـ mock data، ومُجهّز ليُربط بأي Back-end لاحقًا من خلال نقطة ربط واحدة واضحة.

A bilingual luxury perfume storefront built with **Next.js (App Router) + TypeScript + Tailwind CSS**.
**Frontend-only** with mock data, designed to plug into any backend through a single, clearly-marked integration point.

---

## 🚀 التشغيل · Getting started

```bash
npm install
npm run dev
```

ثم افتح · then open: **http://localhost:3000** (يحوّل تلقائيًا إلى `/ar`).

> **ملاحظة مهمة:** أول `npm run dev` / `npm run build` بيحتاج إنترنت عشان `next/font` بيحمّل خطوط Google (El Messiri, Tajawal, Cormorant Garamond, Manrope). ده طبيعي ويتم مرة واحدة فقط.

---

## ✅ المنجَز في هذه المرحلة (الخطوة ١) · Built so far (Step 1)

- الأساس الكامل + الإعدادات (Tailwind, TypeScript, App Router).
- **i18n + RTL/LTR**: العربية افتراضية (RTL) والإنجليزية (LTR) عبر مقطع `[locale]`.
- **الهيدر والفوتر** مع مبدّل اللغة وعدّادات السلة/المفضّلة.
- **صفحة Home كاملة**: Hero، شريط مميزات، الفئات، عطور مختارة، **هرم العطر (Top/Heart/Base)**، وصل حديثًا، البراندات، النشرة البريدية.
- **السلة والمفضّلة** (Zustand + persist في `localStorage`).
- **طبقة API** (`src/lib/api.ts`) ببيانات وهمية وعلامات `TODO(backend)`.

### ⏳ لسه جاي في الخطوات الجاية · Coming next
صفحات: المنتجات (Products) · تفاصيل المنتج · السلة (Cart) · الدفع (Checkout) · المفضّلة (Wishlist) · الفئات · البراندات · من نحن · اتصل بنا.

> روابط الـ nav للصفحات اللي لسه ماتعملتش هتظهر **404** لحد ما نبنيها. ده طبيعي في البناء التدريجي.

---

## 🔌 ربط الباك إند · Backend integration (THE important part)

كل التعامل مع البيانات بيمرّ من ملف واحد بس:

### `src/lib/api.ts`

كل دالة فيه بترجّع mock data دلوقتي، وفوق كل واحدة في تعليق `// TODO(backend): ...` بيوضّح الـ endpoint المطلوب. خطوات الربط:

1. حُط رابط الـ API في `.env`:
   ```
   NEXT_PUBLIC_API_URL=https://api.your-domain.com
   ```
2. فُكّ تعليق الـ helper `fetchJson` في آخر الملف.
3. بدّل جسم كل دالة بنداء `fetch` الحقيقي — **مع الحفاظ على نفس التوقيع (signature)** عشان الواجهة تفضل شغّالة من غير أي تغيير.

مثال:
```ts
export async function getProductBySlug(slug: string): Promise<Product | null> {
  return fetchJson<Product>(`/products/${slug}`); // بدل الـ mock
}
```

> النماذج (Cart, Wishlist, Newsletter, Contact) كمان فيها علامات `TODO(backend)` في أماكنها (`src/lib/store/*`, `NewsletterForm.tsx`, `api.ts → submitContact`).

---

## 🗂️ هيكل المشروع · Project structure

```
src/
├─ app/[locale]/
│  ├─ layout.tsx        # الخطوط + اتجاه الصفحة + Header/Footer + Providers
│  └─ page.tsx          # صفحة Home
├─ components/
│  ├─ layout/           # Header, Footer, LanguageSwitcher
│  ├─ product/          # ProductCard, BottleVisual
│  ├─ home/             # NewsletterForm
│  ├─ providers/        # I18nProvider (سياق اللغة + t/loc)
│  └─ ui/               # Container, SectionHeading
├─ lib/
│  ├─ api.ts            # ⭐ نقطة ربط الباك إند
│  ├─ i18n/             # config + getDictionary
│  ├─ data/             # mock: products, categories, brands
│  ├─ store/            # cart, wishlist (Zustand)
│  ├─ types.ts          # الأنواع (Product, Category, Brand, ...)
│  ├─ utils.ts          # cn, formatPrice
│  └─ hooks.ts          # useHydrated
├─ dictionaries/        # ar.json + en.json (لازم يفضلوا متطابقين في المفاتيح)
└─ middleware.ts        # تحويل أي مسار بدون لغة إلى /ar
```

---

## 🌐 اللغة والاتجاه · i18n & RTL

- إضافة/تعديل النصوص في `src/dictionaries/ar.json` و `en.json` (**نفس المفاتيح في الملفين**).
- في Server Components: استخدم `getDictionary(locale)`.
- في Client Components: استخدم `useI18n()` ومنها `t('path.to.key')` و `loc({ ar, en })`.
- الاتجاه (RTL/LTR) بيتظبط تلقائيًا على `<html dir>` حسب اللغة، والتنسيقات بتستخدم خصائص منطقية (`ps/pe/ms/me/start/end`) عشان تشتغل صح في الاتجاهين.

---

## 🖼️ صور المنتجات · Product images

دلوقتي بنستخدم `BottleVisual` (عنصر رسومي أنيق) بدل الصور الحقيقية.
لما تجهّز صور حقيقية: حُطّها في `public/products/` وحدّث `images` في `src/lib/data/products.ts`، واعرضها بـ `next/image` بدل `BottleVisual`.

---

## 🎨 الهوية · Identity

- الألوان: حبر `#1C1714` · عاجي `#F6F1E9` · ذهب نحاسي `#B08D57` · بُنّي عود `#5A3E2B`.
- الخطوط: عربي **El Messiri / Tajawal** · لاتيني **Cormorant Garamond / Manrope**.
- العنصر المميّز: **هرم العطر** (Top / Heart / Base).
