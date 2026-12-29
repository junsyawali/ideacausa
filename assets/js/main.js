/* ==========================================================
   IdeaCausa — komponen bersama (header, footer, modal) & interaksi
   Situs statis: semua halaman memanggil file ini.
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Ikon & logo ---------- */
  const LOGO_MARK = (w = 34) => `<img class="logo-mark" src="assets/img/logo-mark.svg" width="${w}" alt="">`;
  const WORDMARK = (cls) => `<img class="${cls}" src="assets/img/logo-wordmark.svg" alt="IdeaCausa">`;

  const I = {
    chevron: '<svg width="18" height="10" viewBox="0 0 18 10" fill="none"><path d="M1 1l8 8 8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4h8M6 1l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 3l14 14M17 3L3 17" stroke="#221F1F" stroke-width="2" stroke-linecap="round"/></svg>',
    burger: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="#221F1F" stroke-width="2" stroke-linecap="round"/></svg>',
    eye: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.4"/></svg>',
    google: '<svg width="24" height="24" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
    apple: '<svg width="22" height="22" viewBox="0 0 24 24"><path fill="#000" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>',
    facebook: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M15.1 15.5l.5-3.3h-3.1V10c0-.9.4-1.8 1.9-1.8h1.4V5.4s-1.3-.2-2.5-.2c-2.6 0-4.2 1.5-4.2 4.3v2.6H6.2v3.3h2.9V24h3.4v-8.5h2.6z"/></svg>',
    tiktok: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>',
    instagram: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
  };

  const brandWord = () => `<a href="index.html" class="brand" aria-label="IdeaCausa - Beranda">${LOGO_MARK(36)}${WORDMARK("brand__word")}</a>`;
  const brandLockup = () => `
    <a href="index.html" class="brand brand--lockup" aria-label="IdeaCausa - Beranda">
      <span class="brand__stack">${LOGO_MARK(32)}${WORDMARK("brand__small")}</span>
      <span class="brand__divider"></span>
      <span class="brand__act">Assessment<br>Consulting<br>Training</span>
    </a>`;

  /* ---------- Data menu Jelajahi ---------- */
  const EXPLORE = [
    { href: "assessment.html", t: "Assessment / Asesmen Psikologis", d: "Tes kesiapan sekolah, pemetaan potensi, bakat, minat, dan arah karier, hingga seleksi dan pengembangan pegawai.", c: "Lihat detail Assessment" },
    { href: "consulting.html", t: "Consulting / Konseling & Konsultasi", d: "Konseling individu, keluarga, dan kelompok, konsultasi organisasi, serta hipnoterapi dan NLP.", c: "Lihat detail Consulting" },
    { href: "training.html", t: "Training / Pelatihan & Sertifikasi", d: "Sertifikasi C.H., C.Ht., dan Neo-NLP Practitioner, serta pelatihan growth mindset, parenting, kependidikan, riset, dan publikasi.", c: "Lihat detail Training" },
    { href: "jurnal.html", t: "Jurnal Ilmiah", d: "Publikasi riset psikologi, pendidikan, dan konseling.", c: "Jelajahi jurnal" },
  ];
  const WA = "6287821268833";
  const EMAIL = "ideacausa@gmail.com";

  /* ---------- Header ---------- */
  function renderHeader(el) {
    const v = el.dataset.variant || "main";
    const style = el.dataset.style || "float";
    const title = el.dataset.title || "";
    const logo = el.dataset.logo || "lockup";
    el.className = `site-header site-header--${style}`;
    const right = `
      <div class="nav__right">
        <a href="#kontak" class="nav__link">Kontak</a>
        <a href="#" class="nav__link" data-open="login">Masuk</a>
        <button class="btn btn--primary" data-open="register">Daftar</button>
        <button class="nav__burger" aria-label="Buka menu" aria-expanded="false" data-burger>${I.burger}</button>
      </div>`;
    const explore = `
      <div class="dropdown" data-dropdown>
        <button class="dropdown__toggle" aria-expanded="false">Jelajahi ${I.chevron}</button>
        <div class="dropdown__panel" role="menu">
          ${EXPLORE.map(e => `<a class="explore-card" href="${e.href}"><h4>${e.t}</h4><p>${e.d}</p><span>${e.c} ${I.arrow}</span></a>`).join("")}
        </div>
      </div>`;
    let left, center;
    if (v === "main") {
      left = `<div class="nav__left">${explore}<a href="assessment.html#program" class="nav__link nav__link--red">For Corporate</a></div>`;
      center = `<div class="nav__center">${logo === "word" ? brandWord() : brandLockup()}</div>`;
    } else if (v === "jurnal") {
      left = `<div class="nav__left">${brandLockup()}</div>`;
      center = `<nav class="nav__menu" aria-label="Menu jurnal">
          <a class="nav__link" href="#cari">Cari Riset Ilmiah</a>
          <a class="nav__link" href="#jurnal">Jurnal</a>
          <a class="nav__link" href="#artikel">Artikel</a>
          <a class="nav__link" href="#peneliti">Peneliti</a></nav>`;
    } else {
      left = `<div class="nav__left">${brandLockup()}</div>`;
      center = `<div class="nav__center"><span class="nav__title">${title}</span></div>`;
    }
    el.innerHTML = `
      <div class="container" style="position:relative">
        <div class="nav">${left}${center}${right}</div>
        <div class="mobile-menu" data-mobile-menu>
          <a href="index.html">Beranda</a>
          <a href="index.html#tentang">Tentang</a>
          ${EXPLORE.map(e => `<a href="${e.href}">${e.t.split(" / ")[0]}</a>`).join("")}
          <a href="index.html#profil">Profil</a>
          <a href="index.html#tim">Tim</a>
          <a href="index.html#faq">FAQ</a>
          <a href="assessment.html#program" class="text-red">For Corporate</a>
          <hr>
          <a href="#kontak">Kontak</a>
          <button data-open="login">Masuk</button>
          <button class="btn btn--primary btn--block" data-open="register">Daftar</button>
        </div>
      </div>`;
  }

  /* ---------- Footer ---------- */
  function renderFooter(el) {
    el.className = "site-footer";
    el.id = "kontak";
    el.innerHTML = `
      <div class="container">
        <div class="footer__grid">
          <div class="footer__about">
            ${brandLockup()}
            <p>Mitra strategis tepercaya untuk assessment, consulting, dan training pengembangan SDM di Indonesia.</p>
            <h5>Ikuti Kami</h5>
            <div class="socials">
              <a href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok">${I.tiktok}</a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">${I.instagram}</a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="YouTube">${I.youtube}</a>
            </div>
          </div>
          <div class="footer__col">
            <h4>Layanan</h4>
            <ul><li><a href="assessment.html">Assessment</a></li><li><a href="consulting.html">Consulting</a></li><li><a href="training.html">Training</a></li><li><a href="jurnal.html">Jurnal Ilmiah</a></li></ul>
          </div>
          <div class="footer__col">
            <h4>Lembaga</h4>
            <ul><li><a href="index.html#tentang">Tentang Kami</a></li><li><a href="index.html#profil">Profil</a></li><li><a href="index.html#tim">Tim</a></li><li><a href="index.html#galeri">Galeri</a></li><li><a href="index.html#faq">FAQ</a></li></ul>
          </div>
          <div class="footer__col footer__news">
            <h4>Kabar Riset</h4>
            <p>Jangan lewatkan informasi terbaru.</p>
            <form data-form="newsletter" novalidate>
              <input class="input" type="email" name="email" placeholder="Alamat email" aria-label="Alamat email" required>
              <button class="btn btn--primary" type="submit">Kirim</button>
            </form>
          </div>
          <div class="footer__contact">
            <h4>Hubungi Kami</h4>
            <div class="footer__contact-grid">
              <a href="https://wa.me/${WA}" target="_blank" rel="noopener">+62 878-2126-8833</a><span>Senin – Jumat: 08.00 – 16.00 WIB</span>
              <a href="mailto:${EMAIL}">${EMAIL}</a><span></span>
            </div>
            <address><a href="https://maps.google.com/?q=Jl.+Sentral+No.74+Cibabat+Cimahi+Utara" target="_blank" rel="noopener">Jl. Sentral No.74, Cibabat, Kec. Cimahi Utara, Kota Cimahi, Jawa Barat 40513</a></address>
          </div>
        </div>
        <div class="footer__bottom">© ${new Date().getFullYear()} IdeaCausa. Hak cipta dilindungi.</div>
      </div>`;
  }

  /* ---------- Modal ---------- */
  function renderModals() {
    const wrap = document.createElement("div");
    wrap.innerHTML = `
    <div class="modal modal--login" id="modal-login" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <div class="modal__box modal__box--sm">
        <button class="modal__close" data-close aria-label="Tutup">${I.close}</button>
        <div class="brand" style="display:flex;justify-content:center">${brandLockup()}</div>
        <h2 id="login-title">Silahkan masuk ke akun</h2>
        <form data-form="login" novalidate>
          <div class="field" style="margin-bottom:14px">
            <input class="input input--soft" type="email" name="email" placeholder="Masukkan email anda" aria-label="Email" required>
            <div class="field-error">Masukkan email yang valid.</div>
          </div>
          <div class="field" style="margin-bottom:8px">
            <div class="pw-wrap">
              <input class="input input--soft" type="password" name="password" placeholder="Masukkan kata sandi anda" aria-label="Kata sandi" required>
              <button type="button" class="pw-toggle" aria-label="Tampilkan kata sandi" data-pw-toggle>${I.eye}</button>
            </div>
            <div class="field-error">Kata sandi wajib diisi.</div>
          </div>
          <div style="text-align:right;font-size:13px;margin-bottom:14px"><a href="#" class="link-teal" data-forgot>Lupa kata sandi?</a></div>
          <button class="btn btn--primary btn--block" type="submit" style="font-size:18px">Masuk</button>
        </form>
        <div class="divider-text">atau</div>
        <div class="social-row">
          <button class="social-btn" data-oauth="Apple" aria-label="Masuk dengan Apple">${I.apple}</button>
          <button class="social-btn" data-oauth="Google" aria-label="Masuk dengan Google">${I.google}</button>
          <button class="social-btn" data-oauth="Facebook" aria-label="Masuk dengan Facebook">${I.facebook}</button>
        </div>
        <p style="text-align:center;margin-top:16px;font-size:14px">Kamu belum punya akun? <a href="#" class="link-teal" data-open="register">Buat akun sekarang</a></p>
      </div>
    </div>

    <div class="modal" id="modal-register" role="dialog" aria-modal="true" aria-labelledby="reg-title">
      <div class="modal__box modal__box--md">
        <button class="modal__close" data-close aria-label="Tutup">${I.close}</button>
        <h2 id="reg-title">Buat akun sekarang!</h2>
        <form data-form="register" novalidate>
          <label class="consent"><input type="checkbox" name="consent"> <span>Dengan mencentang kotak ini, saya setuju dengan Ketentuan Layanan IdeaCausa dan Kebijakan Privasi.</span></label>
          <button type="button" class="oauth-big" data-oauth="Google">${I.google} Lanjutkan dengan Google</button>
          <div class="oauth-pair">
            <button type="button" class="oauth-half" data-oauth="Apple" aria-label="Daftar dengan Apple">${I.apple.replace(/22/g, "30")}</button>
            <button type="button" class="oauth-half" data-oauth="Facebook" aria-label="Daftar dengan Facebook">${I.facebook.replace(/22/g, "34")}</button>
          </div>
          <div class="divider-text" style="margin:22px 0 8px">Atau daftar menggunakan email</div>
          <div class="field" style="margin-bottom:14px">
            <label style="font-weight:400;font-size:16px;margin-bottom:4px">Email <em>wajib</em></label>
            <input class="input input--teal" type="email" name="email" aria-label="Email" required>
            <div class="field-error">Masukkan email yang valid.</div>
          </div>
          <div class="field" style="margin-bottom:14px">
            <label style="font-weight:400;font-size:16px;margin-bottom:2px">Kata sandi</label>
            <p class="hint" style="display:flex;justify-content:space-between;margin:0 0 4px">Kata sandi harus memiliki minimal 8 karakter dan memiliki karakter spesial <em style="font-style:normal;color:#999">wajib</em></p>
            <div class="pw-wrap">
              <input class="input input--teal" type="password" name="password" aria-label="Kata sandi" required>
              <button type="button" class="pw-toggle" aria-label="Tampilkan kata sandi" data-pw-toggle>${I.eye}</button>
            </div>
            <div class="field-error">Minimal 8 karakter dan mengandung karakter spesial (mis. ! @ # $).</div>
          </div>
          <button class="btn btn--primary btn--block" type="submit" style="font-size:18px">Daftar</button>
        </form>
        <p style="text-align:center;margin-top:16px;font-size:16px">Sudah punya akun IdeaCausa? <a href="#" class="link-teal" data-open="login" style="margin-left:8px">Masuk sekarang</a></p>
      </div>
    </div>

    <div class="modal" id="modal-consult" role="dialog" aria-modal="true" aria-labelledby="consult-title">
      <div class="modal__box modal__box--md">
        <button class="modal__close" data-close aria-label="Tutup">${I.close}</button>
        <h2 id="consult-title" style="text-align:center;font-size:28px;margin:6px 0 30px">Formulir Konsultasi</h2>
        ${consultFields("Ceritakan kebutuhan Anda", "Tuliskan pertanyaan atau kebutuhan Anda…")}
      </div>
    </div>
    <div class="toast" role="status" aria-live="polite"></div>`;
    document.body.appendChild(wrap);
  }

  function consultFields(lastLabel, lastPh) {
    return `
      <form data-form="consult" novalidate>
        <div class="form-row">
          <div class="field"><label>Nama Depan</label><input class="input" name="first" placeholder="Nama depan" required><div class="field-error">Wajib diisi.</div></div>
          <div class="field"><label>Nama Belakang</label><input class="input" name="last" placeholder="Nama belakang"></div>
        </div>
        <div class="field"><label>Instansi / Sekolah / Perusahaan <em>opsional</em></label><input class="input" name="company" placeholder="Kosongkan jika untuk pribadi"></div>
        <div class="field"><label>Email</label><input class="input" type="email" name="email" placeholder="nama@email.com" required><div class="field-error">Masukkan email yang valid.</div></div>
        <div class="field"><label>Layanan yang dibutuhkan</label>
          <select class="input" name="service">
            <option>Belum tahu, mohon dibantu</option><option>Assessment</option><option>Consulting</option><option>Training</option>
          </select></div>
        <div class="field"><label>${lastLabel}</label><textarea class="input" name="message" placeholder="${lastPh}"></textarea></div>
        <div class="form-actions"><button class="btn btn--primary" type="submit">Kirim via WhatsApp</button></div>
      </form>`;
  }
  window.IdeaCausa = { consultFields };

  /* ---------- Util ---------- */
  let toastTimer;
  function toast(msg, ok = true) {
    const t = document.querySelector(".toast");
    t.textContent = msg;
    t.classList.toggle("toast--ok", ok);
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 3600);
  }
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

  let lastFocus = null;
  function openModal(name) {
    closeAll();
    const m = document.getElementById("modal-" + name);
    if (!m) return;
    lastFocus = document.activeElement;
    m.classList.add("is-open");
    document.body.style.overflow = "hidden";
    setTimeout(() => { const f = m.querySelector("input, button:not(.modal__close)"); f && f.focus(); }, 50);
  }
  function closeAll() {
    document.querySelectorAll(".modal.is-open").forEach(m => m.classList.remove("is-open"));
    document.body.style.overflow = "";
    document.querySelectorAll("[data-mobile-menu].is-open").forEach(m => m.classList.remove("is-open"));
  }

  function setError(input, bad) {
    const f = input.closest(".field");
    input.classList.toggle("is-invalid", bad);
    f && f.classList.toggle("has-error", bad);
    return bad;
  }

  function validate(form) {
    let bad = false;
    form.querySelectorAll("input[required], textarea[required]").forEach(inp => {
      let b = !inp.value.trim();
      if (!b && inp.type === "email") b = !isEmail(inp.value);
      if (setError(inp, b)) bad = true;
    });
    return !bad;
  }

  function handleSubmit(form) {
    const type = form.dataset.form;
    if (type === "newsletter") {
      const inp = form.querySelector("input");
      if (!isEmail(inp.value)) { inp.classList.add("is-invalid"); toast("Masukkan alamat email yang valid.", false); return; }
      inp.classList.remove("is-invalid");
      form.reset();
      toast("Terima kasih! Anda akan menerima Kabar Riset terbaru.");
      return;
    }
    let ok = validate(form);
    if (type === "register") {
      const pw = form.querySelector('[name="password"]');
      const strong = pw.value.length >= 8 && /[^A-Za-z0-9]/.test(pw.value);
      if (setError(pw, !strong)) ok = false;
      const c = form.querySelector('[name="consent"]');
      const box = c.closest(".consent");
      box.classList.toggle("is-invalid", !c.checked);
      if (!c.checked) { ok = false; toast("Centang persetujuan Ketentuan Layanan terlebih dahulu.", false); }
    }
    if (!ok) { const first = form.querySelector(".is-invalid"); first && first.focus(); return; }

    if (type === "consult") {
      const v = (n) => (form.querySelector(`[name="${n}"]`) || {}).value || "";
      const text = [
        "Halo IdeaCausa, saya ingin berkonsultasi.",
        `Nama: ${(v("first") + " " + v("last")).trim()}`,
        v("company") && `Instansi: ${v("company")}`,
        `Email: ${v("email")}`,
        `Layanan: ${v("service")}`,
        v("message") && `Pesan: ${v("message")}`,
      ].filter(Boolean).join("\n");
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      form.reset(); closeAll();
      toast("Membuka WhatsApp… Kirim pesannya agar tim kami dapat membalas.");
      return;
    }
    const btn = form.querySelector('[type="submit"]');
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = "Memproses…";
    // Prototipe: simulasi pengiriman. Ganti dengan fetch() ke API backend saat produksi.
    setTimeout(() => {
      btn.disabled = false; btn.textContent = label;
      form.reset();
      const msg = {
        login: "Berhasil masuk (mode prototipe).",
        register: "Akun berhasil dibuat! Silakan cek email untuk verifikasi (mode prototipe).",
      }[type] || "Terkirim.";
      if (type !== "consult-inline") closeAll();
      toast(msg);
    }, 900);
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const h = document.querySelector("[data-header]");
    h && renderHeader(h);
    const f = document.querySelector("[data-footer]");
    f && renderFooter(f);
    renderModals();
    document.querySelectorAll("[data-consult-form]").forEach(el => {
      el.innerHTML = consultFields(el.dataset.label || "Tantangan Perusahaan Saat Ini", "Write Here");
    });

    // Klik global
    document.addEventListener("click", (e) => {
      const t = e.target;
      const open = t.closest("[data-open]");
      if (open) { e.preventDefault(); openModal(open.dataset.open); return; }
      if (t.closest("[data-close]") || t.classList.contains("modal")) { closeAll(); return; }

      const dd = t.closest("[data-dropdown]");
      document.querySelectorAll("[data-dropdown].is-open").forEach(d => { if (d !== dd) { d.classList.remove("is-open"); d.querySelector("button").setAttribute("aria-expanded", "false"); } });
      if (dd && t.closest(".dropdown__toggle")) {
        const o = dd.classList.toggle("is-open");
        dd.querySelector("button").setAttribute("aria-expanded", String(o));
      }

      const bg = t.closest("[data-burger]");
      const mm = document.querySelector("[data-mobile-menu]");
      if (bg && mm) { const o = mm.classList.toggle("is-open"); bg.setAttribute("aria-expanded", String(o)); }
      else if (mm && !t.closest("[data-mobile-menu]")) mm.classList.remove("is-open");
      if (t.closest("[data-mobile-menu] a")) mm.classList.remove("is-open");

      const pw = t.closest("[data-pw-toggle]");
      if (pw) { const i = pw.parentElement.querySelector("input"); i.type = i.type === "password" ? "text" : "password"; }

      const oa = t.closest("[data-oauth]");
      if (oa) { toast(`Login dengan ${oa.dataset.oauth} akan aktif setelah integrasi backend.`, false); }
      if (t.closest("[data-forgot]")) { e.preventDefault(); toast("Tautan reset kata sandi akan dikirim ke email Anda (mode prototipe).", false); }
    });

    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeAll(); document.querySelectorAll("[data-dropdown].is-open").forEach(d => d.classList.remove("is-open")); } });

    document.addEventListener("submit", (e) => {
      const form = e.target.closest("[data-form]");
      if (!form) return;
      e.preventDefault();
      handleSubmit(form);
    });
    document.addEventListener("input", (e) => {
      if (e.target.classList.contains("is-invalid")) setError(e.target, false);
    });

    // Animasi muncul saat scroll
    const els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => ents.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } }), { threshold: .12 });
      els.forEach(el => io.observe(el));
    } else els.forEach(el => el.classList.add("is-visible"));

    // Hitung naik angka statistik
    document.querySelectorAll("[data-count]").forEach(el => {
      const target = +el.dataset.count, suffix = el.dataset.suffix || "";
      const run = () => {
        const t0 = performance.now(), dur = 1300;
        const step = (now) => { const p = Math.min(1, (now - t0) / dur); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      };
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((ents) => { if (ents[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: .4 });
        io.observe(el);
      } else run();
    });

    // Timeline (halaman consulting)
    document.querySelectorAll("[data-timeline]").forEach(tl => {
      const desc = document.querySelector(tl.dataset.timeline);
      tl.addEventListener("click", (e) => {
        const it = e.target.closest(".timeline__item");
        if (!it) return;
        tl.querySelectorAll(".timeline__item").forEach(x => x.classList.toggle("is-active", x === it));
        if (desc) desc.textContent = it.dataset.desc;
      });
    });

    // Pencarian jurnal
    const search = document.querySelector("[data-journal-search]");
    if (search) {
      const cards = [...document.querySelectorAll("[data-journal]")];
      const empty = document.querySelector(".empty-state");
      const more = document.querySelector("[data-show-all]");
      let showAll = false;
      const apply = () => {
        const q = search.value.trim().toLowerCase();
        let n = 0;
        cards.forEach((c, i) => {
          const match = c.dataset.journal.toLowerCase().includes(q);
          const vis = match && (q || showAll || i < 3);
          c.style.display = vis ? "" : "none";
          if (vis) n++;
        });
        empty.style.display = n ? "none" : "block";
        if (more) more.style.display = q || showAll ? "none" : "";
      };
      search.addEventListener("input", apply);
      search.closest("form").addEventListener("submit", (e) => { e.preventDefault(); apply(); document.getElementById("jurnal").scrollIntoView(); });
      more && more.addEventListener("click", () => { showAll = true; apply(); });
      apply();
    }
  });
})();
