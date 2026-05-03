# Megaland Artha Sentosa – Website Perusahaan

Website profil perusahaan logistik & pengangkutan material konstruksi.  
Dibuat dengan **HTML, CSS, dan JavaScript murni** (tanpa framework).

---

## 📁 Struktur File

```
megaland-website/
├── index.html   ← Struktur halaman (konten)
├── style.css    ← Semua tampilan & desain
├── script.js    ← Interaktivitas (animasi, form, dll.)
└── README.md    ← Panduan ini
```

---

## 🚀 Cara Menjalankan di VS Code

### Metode 1 – Live Server (Rekomendasi)

1. Buka VS Code  
2. Buka folder `megaland-website/` → **File → Open Folder**  
3. Install ekstensi **Live Server** (cari di Extensions, ID: `ritwickdey.LiveServer`)  
4. Klik kanan pada `index.html` di panel file  
5. Pilih **"Open with Live Server"**  
6. Browser akan terbuka otomatis di `http://127.0.0.1:5500`

### Metode 2 – Buka Langsung

1. Buka folder `megaland-website/` di File Explorer / Finder  
2. Klik dua kali `index.html`  
3. Website terbuka di browser (beberapa animasi mungkin perlu Live Server)

---

## 🌐 Cara Upload ke GitHub Pages (Gratis)

1. Buat akun di [github.com](https://github.com) jika belum ada  
2. Buat repository baru, misal `megaland-website`  
3. Upload ketiga file (`index.html`, `style.css`, `script.js`)  
4. Buka **Settings → Pages**  
5. Di bagian **Source**, pilih `main` branch → folder `/ (root)` → **Save**  
6. Website akan live di: `https://username-anda.github.io/megaland-website/`

---

## ✨ Fitur Website

| Fitur | Keterangan |
|---|---|
| Navbar Responsif | Sticky, berubah saat scroll, hamburger menu di HP |
| Hero Section | Headline, deskripsi, statistik dengan animasi counter |
| Tentang Kami | Profil perusahaan + nilai-nilai utama |
| Layanan | 6 kartu layanan dengan hover effect |
| Proyek | 6 portofolio dengan filter kategori |
| Mitra | Ticker logo mitra + 3 testimonial |
| Form Kontak | Validasi lengkap (tanpa backend) |
| Scroll-to-Top | Tombol muncul otomatis |
| Animasi Reveal | Elemen muncul halus saat scroll |

---

## 🎨 Desain

- **Tema:** Minimalis Profesional
- **Warna:** Putih & Biru (`#1A56DB`)
- **Font:** Playfair Display (judul) + DM Sans (teks)
- **Responsif:** Mobile, Tablet, Desktop

---

## 🔧 Cara Kustomisasi

### Ganti Konten
Edit langsung di `index.html` – setiap bagian diberi komentar `<!-- NAMA SECTION -->`.

### Ganti Warna
Buka `style.css`, cari bagian `:root { }` di atas file, ubah nilai variabel:
```css
--blue-main: #1A56DB;   /* Warna biru utama */
--blue-dark: #0F3D91;   /* Biru tua */
```

### Tambah Proyek
Salin blok `<div class="project-card">` di `index.html` dan ubah isinya.

---

*© 2025 Megaland Artha Sentosa*
