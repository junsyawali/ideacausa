# IdeaCausa — Bring Ideas To Impact

Prototipe website **ideacausa.id**: Pusat Asesmen, Konsultasi, Training & Riset Psikologi.
Dibangun dari desain Figma *Idea Causa Project* sebagai situs statis (HTML + CSS + JavaScript murni, tanpa proses build), sehingga bisa langsung tampil di **GitHub Pages**.

## Halaman

| File | Isi |
|---|---|
| `index.html` | Beranda: hero "Bring Ideas To Impact", 4 layanan, statistik, program Corporate/School, Tentang Kami (filosofi logo), Galeri |
| `assessment.html` | Program asesmen: Idea For Corporate & Idea For School, Keunggulan, Reach Us Out |
| `training.html` | Pelatihan psikologis berbasis sains, modul, dampak terukur, form *Needs Assessment Consultation* |
| `consulting.html` | Konsultasi & asesmen organisasi, alur Assess → Transform, CTA konsultasi |
| `jurnal.html` | Portal jurnal ilmiah dengan pencarian |

Komponen bersama (header, footer, modal **Masuk**, **Daftar**, **Formulir Konsultasi**) dirender oleh `assets/js/main.js`, jadi cukup diubah di satu tempat.

## Struktur

```
assets/
  css/style.css   ← design token (warna, font) + semua gaya, responsif
  js/main.js      ← header/footer/modal, validasi form, dropdown, menu mobile, animasi
  img/            ← foto & ilustrasi diambil dari file desain
  icons/          ← ikon layanan
```

Warna dari Design Guide: Steel Teal `#618985`, Amaranth Red `#D91F2C`, Eerie Black `#221F1F`, Platinum `#F5F5F5`, Gainsboro `#E5E7E6` (sesuai dokumen Logo Philosophy). Font UI: Nunito. Logo & wordmark (Varela Round dengan huruf C modifikasi) dipakai sebagai SVG asli di `assets/img/logo-mark.svg` dan `assets/img/logo-wordmark.svg`.

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server kecil:

```bash
python3 -m http.server 8080
```

lalu buka http://localhost:8080.

## Publikasi di GitHub Pages

1. Repo → **Settings → Pages**.
2. *Source*: **Deploy from a branch**, branch `main`, folder `/ (root)` → **Save**.
3. Dalam 1–2 menit situs tampil di `https://<username>.github.io/ideacausa/`.

## Menghubungkan domain ideacausa.id

1. Di **Settings → Pages → Custom domain**, isi `ideacausa.id` lalu **Save** (GitHub akan membuat file `CNAME`).
2. Di panel DNS registrar domain, tambahkan:
   - 4 record **A** untuk `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 record **CNAME** untuk `www` → `<username>.github.io`
3. Setelah DNS aktif (bisa sampai 24 jam), centang **Enforce HTTPS**.

> Isi custom domain **setelah** DNS siap. Jika diisi lebih dulu, alamat github.io akan dialihkan ke domain yang belum aktif.

## Catatan prototipe

- Form (Masuk, Daftar, Konsultasi, Kabar Riset) sudah tervalidasi di sisi browser, tetapi **belum terhubung ke server**: pengiriman hanya disimulasikan. Titik integrasi API ada di fungsi `handleSubmit` pada `assets/js/main.js`.
- Login Google/Apple/Facebook, unduh proposal, dan detail jurnal masih berupa placeholder.
- Kontak (email, telepon, alamat) memakai data dummy dari desain.

## Tahap berikutnya (saran)

1. Backend & database: akun pengguna, formulir konsultasi masuk ke dashboard admin atau email.
2. Modul asesmen online (CBT) dengan laporan hasil otomatis.
3. LMS untuk program training dan LMS gratis bagi guru.
4. OJS (Open Journal Systems) untuk jurnal ilmiah, submit naskah, dan DOI.
5. CMS untuk galeri dan artikel.
