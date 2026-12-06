# Bütçe Yönet — Landing Page

[butceyonet.com](https://butceyonet.com) adresi için SSR destekli tanıtım sayfası.

**Teknoloji:** Nuxt 3 · Vue 3 · Tailwind CSS · Nitro

## Başlangıç

```bash
npm install
npm run dev    # .env.local otomatik yüklenir → http://localhost:3000
```

## Ortam Dosyaları

| Dosya | Ortam | Git |
|---|---|---|
| `.env.local` | Lokal geliştirme | ✗ gitignore'da |
| `.env.staging` | Staging sunucu | ✓ commit'lenir |
| `.env.production` | Production sunucu | ✓ commit'lenir |

**Kullanım:**

```bash
# Lokal — Nuxt dev/build otomatik yükler
npm run dev

# Staging
nuxt build --dotenv .env.staging

# Production
nuxt build --dotenv .env.production
```

## Ortam Değişkenleri

| Değişken | Kapsam | Açıklama | Varsayılan |
|---|---|---|---|
| `NUXT_PUBLIC_SITE_URL` | Public | Landing page canonical URL | `https://butceyonet.com` |
| `NUXT_PUBLIC_DASHBOARD_URL` | Public | Ana uygulama adresi (butonlarda kullanılır) | `https://dashboard.butceyonet.com` |
| `NUXT_API_URL` | Sunucu | Backend API base URL (istemciye açılmaz) | `https://api.butceyonet.com/api` |

> **Public** değişkenler tarayıcıda da erişilebilir. **Sunucu** değişkeni yalnızca SSR/API route'larında çalışır, istemciye iletilmez.

## Scriptler

```bash
npm run dev       # geliştirme sunucusu
npm run build     # production build
npm run preview   # build'i lokal test et
npm run generate  # statik site üret
```

## Proje Yapısı

```
├── app.vue                  # kök bileşen
├── nuxt.config.ts           # Nuxt yapılandırması
├── pages/
│   └── index.vue            # ana sayfa (SSR + SEO meta)
├── components/              # UI bileşenleri
├── composables/
│   ├── useLang.js           # TR/EN dil yönetimi
│   └── useTheme.js          # açık/koyu tema
├── lib/
│   ├── i18n.js              # çeviri metinleri
│   └── stats.js             # API erişilemezse kullanılan yedek istatistik verisi
├── server/
│   ├── api/stats.get.js     # GET /api/stats
│   └── routes/              # /robots.txt · /sitemap.xml
└── assets/css/main.css      # global stiller ve CSS değişkenleri
```

## Production'a Alma

### Vercel / Netlify

Repoyu bağlayıp aşağıdaki ortam değişkenlerini panelden ekleyin:

```
NUXT_PUBLIC_SITE_URL=https://butceyonet.com
NUXT_PUBLIC_DASHBOARD_URL=https://dashboard.butceyonet.com
NUXT_API_URL=https://api.butceyonet.com/api
```

### Kendi Sunucunuz

```bash
npm run build
NUXT_API_URL=https://api.butceyonet.com/api node .output/server/index.mjs
```

### API Entegrasyonu

`server/api/stats.get.js` `NUXT_API_URL/Landing/stats` endpoint'ini çağırır ve yanıtı sayfanın kullandığı biçime çevirir. API erişilemezse `lib/stats.js` içindeki yedek veriye düşer.

`/api/stats` yanıtı:

```json
{
  "users": 8432, "newUsers": 120,
  "tx": 1284621, "newTx": 48210,
  "volume": 284612000, "income": 156842000, "expense": 127770000,
  "subs": 1520, "newSubs": 40,
  "goals": 610, "newGoals": 12,
  "recurring": 2300,
  "goalSavings": 1830000, "avgGoalSavings": 3000
}
```

## SEO

- SSR ile arama motorları tam HTML içeriği görür
- `useSeoMeta` ile title, description, Open Graph, Twitter Card
- JSON-LD yapılandırılmış veri (SoftwareApplication schema)
- `/robots.txt` ve `/sitemap.xml` otomatik üretilir
- ISR: sayfa 60 saniyede bir yeniden üretilir
