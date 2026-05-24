# 結婚式 · Manga Wedding Invitation

Ultra premium manga uslubidagi 3D animatsiyali to'y taklifnomasi.

## ✨ Xususiyatlar

- **3D animatsiyali fon** — Three.js bilan oltin chang zarralari va parallax kamera
- **3D uzuk** — aylanuvchi va olmosi bor luxury uzuk modeli
- **Sakura barglari** — yopiq nuqta usulida tushuvchi gul yaproqlari
- **Loading screen** — kanji "婚" belgisi qo'lda chiziladigan animatsiya
- **Manga panellar** — uchta bo'lim: uchrashuv, sevgi, va'da
- **Real countdown** — soatma-soat kamayadigan vaqt taymeri
- **Custom cursor** — gold rangli mix-blend cursor
- **Reveal animatsiyalar** — GSAP ScrollTrigger asosida
- **3D hover effekt** — kartalarda perspective rotation
- **RSVP forma** — localStorage saqlanadigan to'liq forma
- **100% responsive** — mobil, tablet va desktop uchun

## 📁 Loyiha tuzilishi

```
manga-wedding-invitation/
├── index.html       # Asosiy sahifa
├── styles.css       # Barcha CSS va animatsiyalar
├── script.js        # 3D scene + interaktivlik
└── README.md        # Bu fayl
```

---

## 🚀 DEPLOY QILISH — 3 ta variant

### Variant 1 — Vercel (eng oson, drag & drop)

1. https://vercel.com saytiga kiring va ro'yxatdan o'ting (GitHub/Google bilan)
2. Dashboard'da **"Add New..." → "Project"** tugmasini bosing
3. **"Browse All Templates"** ostida pastga tushib **"Deploy from Local"** ni tanlang
4. `manga-wedding-invitation` papkani drag & drop qiling
5. **Deploy** tugmasini bosing
6. 30 soniya ichida site tayyor — `your-site.vercel.app` formatda link beradi

Yoki CLI orqali:
```bash
npm i -g vercel
cd manga-wedding-invitation
vercel
```

---

### Variant 2 — Netlify (eng tez, hech qanday qayd yo'q)

1. https://app.netlify.com/drop ga kiring
2. `manga-wedding-invitation` papkani brauzer oynasiga drag & drop qiling
3. **Tamom!** Sayt darhol tayyor — random URL beradi
4. Saytni o'zingiz nomingiz bilan o'zgartirish uchun "Site settings → Change site name"

Yoki CLI orqali:
```bash
npm i -g netlify-cli
cd manga-wedding-invitation
netlify deploy --prod
```

---

### Variant 3 — GitHub Pages (bepul, doimiy)

1. GitHub'da yangi repository yarating, masalan `wedding-invitation`
2. Quyidagi buyruqlarni terminal'da bajaring:

```bash
cd manga-wedding-invitation
git init
git add .
git commit -m "Wedding invitation"
git branch -M main
git remote add origin https://github.com/SIZNING-USERNAME/wedding-invitation.git
git push -u origin main
```

3. GitHub repository sahifasida **Settings → Pages** ga kiring
4. **Source: Deploy from a branch → main → / (root)** tanlang
5. Save bosing — 1-2 daqiqa ichida sayt tayyor: `https://SIZNING-USERNAME.github.io/wedding-invitation`

---

## 🌐 O'z domeningizni ulash

### Vercel'da:
- Project Settings → Domains → Add domain
- DNS provayderingizda quyidagini qo'shing:
  - CNAME record: `www` → `cname.vercel-dns.com`
  - A record: `@` → `76.76.21.21`

### Netlify'da:
- Site settings → Domain management → Add custom domain
- Netlify ko'rsatadigan DNS yozuvlarini provayderda qo'shing

---

## ⚙️ Sozlash (Customization)

### 1. Kelin-kuyov ismlari

`index.html` faylida quyidagi joylarni o'zgartiring:

```html
<!-- Hero section -->
<span class="name-first">SHOKHRUKH</span>
<span class="name-jp">ショフルフ</span>
...
<span class="name-first">MADINA</span>
<span class="name-jp">マディナ</span>

<!-- Footer -->
<p class="footer-names">SHOKHRUKH &amp; MADINA</p>
```

### 2. To'y sanasi

`script.js` faylida:
```js
const targetDate = new Date('2026-06-15T14:00:00').getTime();
```

Va `index.html` da hero qismida:
```html
<span class="date-num">15</span>
<span class="date-label">JUNE</span>
...
<span class="date-num">2026</span>
```

### 3. Manzil

`index.html` faylida `details` va `map-wrap` bo'limlarida.

### 4. Hikoya matni

`<section class="story">` ostida har bir `panel` ichida o'zgartiring.

### 5. Rang palitrasi

`styles.css` boshida `:root` o'zgaruvchilari:
```css
:root {
    --ink: #0a0a0c;          /* Asosiy qora */
    --gold: #c9a961;          /* Asosiy oltin */
    --crimson: #8b1e2d;       /* Manga qizil */
    --ivory: #f4ecd8;         /* Pastel oq */
}
```

### 6. Fonli musiqa qo'shish

`script.js` faylidagi `initAudioControl()` funksiyasini quyidagicha o'zgartiring:

```js
function initAudioControl() {
    const btn = document.getElementById('audioControl');
    const audio = new Audio('your-music-file.mp3'); // mp3 faylini papkaga qo'shing
    audio.loop = true;
    audio.volume = 0.3;
    let playing = false;

    btn.classList.add('muted');
    btn.addEventListener('click', () => {
        if (playing) audio.pause();
        else audio.play();
        playing = !playing;
        btn.classList.toggle('muted', !playing);
    });
}
```

---

## 📱 Test qilish (lokal)

Hech narsa o'rnatmasdan ochish:
```bash
cd manga-wedding-invitation
open index.html
```

Yoki kichik HTTP server bilan (yaxshiroq):
```bash
# Python 3
python3 -m http.server 8000

# Yoki Node bilan
npx serve
```

So'ngra: http://localhost:8000

---

## 🎨 Texnologiyalar

- **HTML5 / CSS3** — semantik tuzilish
- **Three.js r128** — 3D scene va WebGL
- **GSAP 3.12 + ScrollTrigger** — animatsiyalar
- **Google Fonts** — Cinzel, Cormorant Garamond, Shippori Mincho, Bebas Neue
- **0 ta build step** — to'g'ridan-to'g'ri ishlaydi

---

## 💎 Nasihat

- Galereyaga real fotosuratlar qo'shish uchun `index.html` dagi `.gallery-placeholder` divlarni `<img>` taglariga almashtiring
- RSVP javoblarini real backend'ga (Google Sheets, Firebase, Formspree) ulash uchun `initRSVP` funksiyasini o'zgartiring
- WhatsApp/Telegram orqali ulashish uchun Open Graph teglari qo'shing

---

**Made with 愛 · 2026**
# wedding01
# wedding01
# wedding01
