# Panduan Desain IdeaCausa

Acuan visual untuk semua website IdeaCausa (ideacausa.com dan subdomainnya, mis. training.ideacausa.com).
Contoh hidup: https://junsyawali.github.io/ideacausa/

Saat membuat website/subdomain baru: **salin `assets/` dari repo ini apa adanya**, lalu bangun halaman
memakai komponen di bawah. Jangan membuat warna, font, atau logo baru.

## 1. Identitas

| Token | Nilai | Pemakaian |
|---|---|---|
| `--teal` | `#618985` Steel Teal | warna utama, tombol, judul aksen |
| `--teal-dark` | `#4D6F6B` | hover tombol |
| `--red` | `#D91F2C` Amaranth Red | aksen kecil (label, nama layanan, badge) — jangan untuk blok besar |
| `--mint` / `--mint-soft` | `#CFDEDC` / `#EAF1F0` | latar section selang-seling |
| `--platinum` / `--gainsboro` | `#F5F5F5` / `#E5E7E6` | latar halaman, kartu |
| `--black` | `#221F1F` Eerie Black | teks |

- Font: **Nunito** (400–800) dari Google Fonts.
- Logo resmi (vektor, jangan digambar ulang): `assets/img/logo-mark.svg`, `assets/img/logo-wordmark.svg`, `assets/img/favicon.svg`.
- Radius kartu 14–15px, bayangan lembut (`--shadow-sm`), lebar konten maks 1076px (`.container`).
- Bahasa konten: Indonesia, nada hangat & profesional, berbasis ilmu psikologi.

## 2. Kerangka halaman (dirender `assets/js/main.js`)

```html
<header data-header data-variant="main|service|jurnal" data-style="bar|float" data-logo="word|lockup" data-title="TRAINING"></header>
<main> ... section ... </main>
<footer data-footer></footer>
<script src="assets/js/main.js"></script>
```

- Header, footer (kontak resmi), modal Masuk/Daftar/Konsultasi dibuat otomatis.
- Tombol pembuka modal: `data-open="login|register|consult"`.
- Formulir konsultasi diteruskan ke WhatsApp `6287821268833` (konstanta `WA` di main.js).
- Animasi muncul: tambahkan class `reveal`. Angka berjalan: `data-count="18" data-suffix="+"`.
- Untuk subdomain, ubah tautan menu/footer di `main.js` menjadi URL absolut `https://ideacausa.com/...`.

## 3. Komponen siap pakai

| Kebutuhan | Class |
|---|---|
| Section | `.section`, `.section--mint`, `.section--grid`, `.section--dots`, `.section-head` |
| Grid | `.grid-2`, `.grid-3`, `.grid-4` |
| Tombol | `.btn .btn--primary`, `.btn--outline`, `.btn--ghost`, `.btn--pill`, `.btn--lg` |
| Hero beranda | `.landing-hero` + `.service-card` mengelilingi logo |
| Hero halaman layanan | `.page-hero`, `.page-hero__grid`, `.page-hero__img` |
| Pita angka | `.stats`, `.stats__num`, `.stats__label` |
| Kartu | `.program-card`, `.feature-card`, `.module-card`, `.challenge-card`, `.why-card`, `.service-detail` |
| Tim | `.founder`, `.team-card` |
| Mitra | `.partners` > `.partner` |
| Testimoni | `.testi` (kartu), `.quote-band` (satu kutipan besar) |
| FAQ | `.faq` > `details` > `summary` |
| Daftar bernomor | `.problems` |
| Alur langkah | `.timeline` dengan `data-timeline` |
| Formulir | `.form-card`, `.field`, `.input`, `data-consult-form` |
| Kontak | `.reach`, `.reach__tile` |
| CTA penutup | `.section--dots` + `.cta-center` |
| Catatan penting | `.note` |

Halaman contoh: `index.html` (beranda), `assessment.html`, `consulting.html`, `training.html`, `jurnal.html`.

## 4. Data resmi

- WhatsApp/Telepon: +62 878-2126-8833 · Email: ideacausa@gmail.com
- Jam layanan: Senin – Jumat 08.00 – 16.00 WIB
- Alamat: Jl. Sentral No.74, Cibabat, Kec. Cimahi Utara, Kota Cimahi, Jawa Barat 40513
- Tagline: *Bring Ideas to Impact* — Assessment · Consulting · Training
