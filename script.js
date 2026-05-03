/* ============================================================
   script.js – Megaland Artha Sentosa
   Berisi:
     1. Navbar scroll effect
     2. Hamburger menu (mobile)
     3. Reveal animasi scroll (IntersectionObserver)
     4. Counter animasi angka statistik
     5. Filter proyek
     6. Validasi & submit form kontak
     7. Tombol scroll-to-top
   ============================================================ */


/* ===========================================================
   1. NAVBAR – efek saat di-scroll + tutup menu klik di luar
   =========================================================== */
(function setupNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-menu');
  const navLinks  = document.querySelectorAll('.nav-link');

  // Tambahkan class 'scrolled' saat halaman turun > 50px
  function onScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Panggil sekali saat load

  // Toggle hamburger menu (mobile)
  hamburger.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    // Hentikan scroll body saat menu terbuka
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Tutup menu saat link diklik
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Tutup menu saat klik di luar area menu
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}());


/* ===========================================================
   2. REVEAL ANIMASI – elemen muncul saat masuk viewport
   =========================================================== */
(function setupReveal() {
  // Pilih semua elemen dengan class 'reveal'
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Tambahkan class 'visible' agar animasi CSS berjalan
          entry.target.classList.add('visible');
          // Berhenti mengamati setelah animasi diputar (efisien)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,   // Elemen muncul saat 12% terlihat
      rootMargin: '0px 0px -60px 0px'  // Mulai sedikit sebelum masuk layar
    }
  );

  elements.forEach(function (el, index) {
    // Tambahkan delay stagger agar elemen muncul berurutan dalam satu grup
    el.style.transitionDelay = (index % 4) * 0.1 + 's';
    observer.observe(el);
  });
}());


/* ===========================================================
   3. COUNTER ANIMASI – angka naik dari 0 ke target
   =========================================================== */
(function setupCounters() {
  const counters = document.querySelectorAll('.stat-num');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(function (counter) {
    observer.observe(counter);
  });

  // Fungsi animasi naik angka
  function animateCounter(el) {
    var target   = parseInt(el.getAttribute('data-target'), 10);
    var duration = 1800;  // durasi animasi dalam ms
    var start    = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      // Fungsi easing ease-out
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target; // Pastikan angka final tepat
      }
    }

    requestAnimationFrame(step);
  }
}());


/* ===========================================================
   4. FILTER PROYEK – tampilkan/sembunyikan kartu
   =========================================================== */
(function setupProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Hapus class 'active' dari semua tombol
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      // Tambahkan 'active' ke tombol yang diklik
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter'); // 'all', 'perumahan', dll.

      projectCards.forEach(function (card) {
        var category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          // Tampilkan kartu dengan animasi
          card.classList.remove('hidden');
          card.style.animation = 'none';
          // Trigger reflow agar animasi reset
          void card.offsetWidth;
          card.style.animation = 'fadeInCard .4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Keyframe animasi muncul untuk kartu proyek saat filter
  var style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInCard {
      from { opacity: 0; transform: scale(.96) translateY(10px); }
      to   { opacity: 1; transform: scale(1)   translateY(0);    }
    }
  `;
  document.head.appendChild(style);
}());


/* ===========================================================
   5. FORM KONTAK – validasi & simulasi submit
   =========================================================== */
(function setupContactForm() {
  var form       = document.getElementById('contact-form');
  var btnText    = document.getElementById('btn-text');
  var successMsg = document.getElementById('form-success');

  // Referensi field & pesan error
  var fields = {
    name:    { el: document.getElementById('name'),    err: document.getElementById('name-err') },
    email:   { el: document.getElementById('email'),   err: document.getElementById('email-err') },
    message: { el: document.getElementById('message'), err: document.getElementById('msg-err') }
  };

  // Validasi email sederhana dengan regex
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  // Tampilkan atau hapus pesan error di bawah field
  function setError(field, msg) {
    field.err.textContent = msg;
    field.el.style.borderColor = msg ? '#ef4444' : '';
  }

  // Validasi semua field yang wajib
  function validateForm() {
    var valid = true;

    // Cek nama
    if (!fields.name.el.value.trim()) {
      setError(fields.name, 'Nama lengkap wajib diisi.');
      valid = false;
    } else {
      setError(fields.name, '');
    }

    // Cek email
    if (!fields.email.el.value.trim()) {
      setError(fields.email, 'Email wajib diisi.');
      valid = false;
    } else if (!isValidEmail(fields.email.el.value.trim())) {
      setError(fields.email, 'Format email tidak valid.');
      valid = false;
    } else {
      setError(fields.email, '');
    }

    // Cek pesan
    if (!fields.message.el.value.trim()) {
      setError(fields.message, 'Pesan wajib diisi.');
      valid = false;
    } else if (fields.message.el.value.trim().length < 10) {
      setError(fields.message, 'Pesan terlalu singkat (minimal 10 karakter).');
      valid = false;
    } else {
      setError(fields.message, '');
    }

    return valid;
  }

  // Event submit form
  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Hentikan submit bawaan browser

    if (!validateForm()) return;

    // Tampilkan loading di tombol
    btnText.textContent = 'Mengirim…';
    form.querySelector('button[type="submit"]').disabled = true;

    // Simulasi pengiriman (tidak ada backend)
    setTimeout(function () {
      successMsg.hidden = false;
      form.reset();
      btnText.textContent = 'Kirim Pesan';
      form.querySelector('button[type="submit"]').disabled = false;

      // Sembunyikan pesan sukses setelah 6 detik
      setTimeout(function () { successMsg.hidden = true; }, 6000);
    }, 1500);
  });

  // Hapus pesan error saat user mulai mengetik lagi
  Object.values(fields).forEach(function (field) {
    field.el.addEventListener('input', function () {
      setError(field, '');
      field.el.style.borderColor = '';
    });
  });
}());


/* ===========================================================
   6. SCROLL-TO-TOP – tombol muncul saat scroll > 400px
   =========================================================== */
(function setupScrollTop() {
  var btn = document.getElementById('scroll-top');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}());


/* ===========================================================
   7. ACTIVE NAV LINK – tandai link aktif sesuai section
   =========================================================== */
(function setupActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  function updateActive() {
    var scrollY = window.pageYOffset;

    sections.forEach(function (section) {
      var offset = section.offsetTop - 120;
      var height = section.offsetHeight;
      var id     = section.getAttribute('id');

      if (scrollY >= offset && scrollY < offset + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active-link');
          }
        });
      }
    });
  }

  // Tambahkan style untuk active-link
  var style = document.createElement('style');
  style.textContent = `.nav-link.active-link { color: var(--blue-main) !important; background: var(--blue-light); }`;
  document.head.appendChild(style);

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}());
