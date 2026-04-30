# DesignHub - Agensi Desain Digital | Website Profesional

Selamat datang di **DesignHub** - website lengkap 5 halaman untuk sebuah agensi desain digital modern dengan tema **Minimalis Modern** yang responsif dan interaktif.

## 📋 Daftar File

```
sertf/
├── index.html          # Halaman Home/Landing Page
├── about.html          # Halaman Tentang Kami
├── services.html       # Halaman Layanan & Portfolio
├── blog.html           # Halaman Blog & Artikel
├── contact.html        # Halaman Hubungi Kami (dengan Form)
├── styles.css          # File CSS (styling global & responsive)
├── script.js           # File JavaScript (interaksi & validasi)
└── README.md           # Dokumentasi ini
```

## 🎯 Fitur Utama

### 1. **5 Halaman Lengkap**
- ✅ **Home** - Hero section dengan tagline dan CTA button
- ✅ **About** - Profil, tim, penghargaan, dan nilai-nilai brand
- ✅ **Services** - Grid layanan detailed & portfolio dengan filter
- ✅ **Blog** - Daftar artikel dengan sidebar (kategori, search, newsletter)
- ✅ **Contact** - Form kontak dengan validasi + FAQ

### 2. **Library Pihak Ketiga dari CDN** (4+)
1. **AOS (Animate On Scroll)** - Animasi smooth saat scroll
   - Link: `cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/`
   
2. **Font Awesome Icons** - Icon library lengkap
   - Link: `cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/`
   
3. **Google Fonts** - Font unik (Poppins + Playfair Display)
   - Link: `fonts.googleapis.com`
   
4. **Swiper.js** - Carousel/slider (siap untuk upgrade di masa depan)
   - Link: `cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.3/`

### 3. **Navigasi Profesional**
- ✅ Navbar sticky dengan smooth scroll
- ✅ Hamburger menu responsif untuk mobile
- ✅ Active link indicator dengan underline animation
- ✅ CTA button di navbar

### 4. **Desain Minimalis Modern**
- **Palet Warna Konsisten** (CSS Variables):
  - Primary: `#1a1a1a` (Dark Gray/Black)
  - Secondary: `#0066ff` (Modern Blue)
  - Accent: `#00d4ff` (Cyan Light)
  - Background: `#ffffff` (White)
  
- **Responsive Design**:
  - Desktop (1024px+)
  - Tablet (768px - 1024px)
  - Mobile (< 768px)
  - Mobile Small (< 480px)

### 5. **Micro-Interactions**
- Hover effects pada buttons & cards
- Smooth transitions di semua elemen
- Portfolio filter dengan animasi
- FAQ accordion dengan toggle smooth
- Form validation dengan error messages
- Parallax effect pada hero image
- Counter animation untuk statistics

### 6. **Fitur JavaScript**
- ✅ Hamburger menu toggle (mobile)
- ✅ Active nav link tracking
- ✅ Portfolio grid filter
- ✅ Form validation (email, phone, required fields)
- ✅ FAQ accordion
- ✅ Smooth scroll untuk anchor links
- ✅ Newsletter subscription handling
- ✅ Search form handling

## 🚀 Cara Membuka Website

### Opsi 1: Buka di Browser Langsung
1. Buka folder `sertf` di komputer Anda
2. Double-click file `index.html`
3. Website akan membuka di browser default Anda

### Opsi 2: Gunakan Live Server (Recommended)
1. Buka folder `sertf` di VS Code
2. Klik kanan pada `index.html` → "Open with Live Server"
3. Browser akan membuka dengan live reload

### Opsi 3: Terminal/Command Line
```bash
cd C:\Users\ACER\Downloads\sertf
# Jika punya Python:
python -m http.server 8000

# Jika punya Node.js:
npx http-server
```
Kemudian buka `http://localhost:8000` di browser.

## 📱 Responsive Breakpoints

```css
Desktop:      1024px ke atas
Tablet:       768px - 1024px
Mobile:       < 768px
Mobile Small: < 480px
```

Semua halaman dan elemen telah dioptimalkan untuk bekerja sempurna di semua ukuran layar.

## 🎨 Struktur CSS

File `styles.css` dibagi menjadi section-section terstruktur:

1. **CSS Variables** - Palet warna konsisten
2. **Global Styles** - Typography, links, buttons
3. **Component Styles** - Navbar, cards, forms
4. **Section Styles** - Hero, services, blog, portfolio, dll
5. **Responsive Design** - Media queries untuk semua breakpoints

Semua styles menggunakan CSS Variables sehingga mudah di-customize.

## 🔧 Fitur JavaScript Detail

### Hamburger Menu
- Toggle otomatis saat klik
- Auto-close saat klik link
- Auto-close saat klik di luar menu

### Form Validation
Validasi real-time untuk:
- Nama (min 3 karakter)
- Email (format valid)
- Nomor telepon (optional, min 10 digit)
- Service (required)
- Message (min 10 karakter)
- Checkbox agreement

### Portfolio Filter
- Filter by category (All, Branding, Web, UI/UX, Motion)
- Smooth show/hide dengan fade
- Active button indicator

### FAQ Accordion
- Click untuk expand/collapse
- Smooth height animation
- Auto-close when opening another
- Rotating chevron icon

## 🎯 Customization Tips

### Mengubah Warna
Edit CSS Variables di bagian `:root` dalam `styles.css`:

```css
:root {
    --primary-color: #1a1a1a;      /* Ubah warna primary */
    --secondary-color: #0066ff;    /* Ubah warna secondary */
    --accent-color: #00d4ff;       /* Ubah warna accent */
    /* ... etc */
}
```

### Menambah Content
Setiap halaman memiliki struktur yang jelas. Cukup copy-paste komponen yang ada dan sesuaikan konten.

### Mengubah Font
Edit Google Fonts link di `<head>` setiap HTML file:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

Kemudian update di CSS:
```css
body {
    font-family: 'YourFont', sans-serif;
}
```

## 📊 Performance Tips

1. **Lazy Loading** - AOS sudah built-in untuk animate on scroll
2. **CSS Variables** - Minimal CSS repetition
3. **CDN** - Semua library dari CDN terpercaya
4. **Responsive Images** - Gunakan `srcset` jika menambah images
5. **Minify** - Minify CSS/JS untuk production

## 🔐 Security Notes

1. Form hanya melakukan validasi client-side. Untuk production, tambahkan server-side validation
2. Tidak ada real backend - perlu ditambahkan untuk submit form ke database
3. Untuk production, tambahkan CSRF protection dan sanitization

## 🌟 Browser Support

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
⚠️ IE11 (partial - beberapa CSS features tidak support)

## 📚 Library References

- **AOS** - https://michalsnik.github.io/aos/
- **Font Awesome** - https://fontawesome.com/
- **Google Fonts** - https://fonts.google.com/
- **Swiper.js** - https://swiperjs.com/

## ✅ Checklist Lengkap

- ✅ 5 halaman HTML (index, about, services, blog, contact)
- ✅ 4+ library dari CDN (AOS, Font Awesome, Google Fonts, Swiper)
- ✅ Navbar sticky dengan hamburger menu mobile
- ✅ Tema Minimalis Modern dengan CSS Variables
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Micro-interactions pada hover
- ✅ Form kontak dengan validasi
- ✅ Portfolio grid dengan filter
- ✅ Blog dengan sidebar
- ✅ FAQ section
- ✅ Kode bersih dengan komentar

## 🎉 Selesai!

Website siap untuk digunakan! Anda bisa langsung membukanya di browser atau melakukan customization sesuai kebutuhan.

Untuk pertanyaan atau improvement, silakan edit langsung file-file di atas.

---

**Dibuat dengan ❤️ menggunakan HTML5, CSS3, dan Vanilla JavaScript**
