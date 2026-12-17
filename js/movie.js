// ===== YouTube-ийн ambient light =====
// Идэвхтэй (голд байгаа) видеоны кадрыг жижиг canvas дээр байнга зурна.
// CSS (.ambient) тэр canvas-ийг томруулж blur өгөхөд видеоны өнгө ард нь гэрэл мэт тархана.

// Хоёр canvas: картын ард (.ambient) болон бүх хуудасны ард (.ambient-page)
const canvases = document.querySelectorAll('.ambient, .ambient-page');
const contexts = Array.from(canvases).map((c) => c.getContext('2d'));
const picks = document.querySelectorAll('.pick');          // s1..s5 radio
const videos = document.querySelectorAll('.slide video');  // ижил дарааллаар

function activeVideo() {
  const i = Array.from(picks).findIndex((p) => p.checked);
  return videos[i];
}

function draw() {
  const video = activeVideo();

  // readyState >= 2: видеоны кадр бэлэн болсон
  if (video && video.readyState >= 2) {
    // Шинэ кадрыг бүрэн биш, 8%-иар нь давхарлаж зурна.
    // Ингэснээр слайд солигдох үед өнгө огцом биш, зөөлөн шилжинэ.
    for (const ctx of contexts) {
      ctx.globalAlpha = 0.08;
      ctx.drawImage(video, 0, 0, ctx.canvas.width, ctx.canvas.height);
    }
  }

  requestAnimationFrame(draw);
}

requestAnimationFrame(draw);


// ===== Видео өөрөө солигдох =====
// AUTO_MS тутамд дараагийн видео голд гарна. Сүүлийнхийн дараа эхнийх рүү буцна.
// Хулгана карт дээр байхад зогсоно, хэрэглэгч өөрөө солибол хугацаа дахин эхэлнэ.

const AUTO_MS = 5000;   // 5 секунд
let timer;
let paused = false;

function next() {
  const i = Array.from(picks).findIndex((p) => p.checked);
  picks[(i + 1) % picks.length].checked = true;
}

function startAuto() {
  clearInterval(timer);
  if (!paused) {
    timer = setInterval(next, AUTO_MS);
  }
}

// Карт эсвэл цэг дээр дарж солиход хугацааг шинээр эхлүүлнэ
picks.forEach((p) => p.addEventListener('change', startAuto));

// Хулгана карт дээр байхад зогсож, гарахад үргэлжилнэ
document.querySelectorAll('.slide').forEach((slide) => {
  slide.addEventListener('mouseenter', () => {
    paused = true;
    clearInterval(timer);
  });
  slide.addEventListener('mouseleave', () => {
    paused = false;
    startAuto();
  });
});

startAuto();


// ===== Profile самбар =====
// Navbar-ын Profile дээр дарахад profile.html руу шилжихийн оронд самбар гулсаж гарна.
// ✕, бараан дэвсгэр эсвэл Esc товч дарахад хаагдана.

function openProfile() {
  document.body.classList.add('profile-is-open');
}

function closeProfile() {
  document.body.classList.remove('profile-is-open');
}

document.querySelector('.profile-link').addEventListener('click', (e) => {
  e.preventDefault();          // profile.html руу шилжихгүй
  openProfile();
});

document.querySelector('.profile-close').addEventListener('click', closeProfile);
document.querySelector('.profile-overlay').addEventListener('click', closeProfile);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProfile();
  }
});


// ===== Доош гүйлгэхэд студиудын хэсэг зөөлөн гарч ирэх =====
// .reveal (гарчиг, зураас) болон .reveal-row (зургийн мөр) дэлгэцэнд орж ирэхэд .is-visible нэмнэ.
// Хөдөлгөөнийг өөрөө CSS хийнэ (movie.css: "Доош гүйлгэхэд зөөлөн гарч ирэх").

// Мөр бүрийн зургуудад дугаар (--k) өгнө: CSS үүгээр зургуудыг дараалан гаргана
document.querySelectorAll('.reveal-row').forEach((row) => {
  Array.from(row.children).forEach((card, i) => card.style.setProperty('--k', i));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);   // нэг гарсны дараа дахин нуугдахгүй
    }
  });
}, {
  rootMargin: '0px 0px -60px 0px'   // дэлгэцийн доод ирмэгээс 60px дээш орж ирэхэд гарна
});

document.querySelectorAll('.reveal, .reveal-row').forEach((el) => revealObserver.observe(el));

// ===== Киноны мөрийг зүүн, баруун тийш гүйлгэх =====
document.querySelectorAll('.studio-controls').forEach((controls) => {
  const previous = controls.querySelector('[data-scroll="prev"]');
  const next = controls.querySelector('[data-scroll="next"]');
  const row = document.getElementById(previous.getAttribute('aria-controls'));

  function updateControls() {
    const maxScroll = row.scrollWidth - row.clientWidth;
    controls.hidden = maxScroll <= 1;
    previous.disabled = row.scrollLeft <= 1;
    next.disabled = maxScroll - row.scrollLeft <= 1;
  }

  function scrollMovies(direction) {
    const card = row.querySelector('.zurg');
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    // Нэг картыг үлдээж, дараагийн хэсэг рүү шилжинэ.
    const count = Math.max(1, Math.floor(row.clientWidth / step) - 1);
    row.scrollBy({
      left: direction * step * count,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }

  previous.addEventListener('click', () => scrollMovies(-1));
  next.addEventListener('click', () => scrollMovies(1));
  row.addEventListener('scroll', updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(row);
  updateControls();
});
