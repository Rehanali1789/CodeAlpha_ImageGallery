/* ═══════════════════════════════════════════
   Image Gallery · script.js
   ═══════════════════════════════════════════ */
'use strict';

/* ── 50 Images · 10 per category ── */
const IMAGES = [

  /* ── Nature (10) ── */
  {id:1,  title:'Misty Mountains',     cat:'nature',     src:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80'},
  {id:2,  title:'Golden Forest',       cat:'nature',     src:'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80'},
  {id:3,  title:'Ocean Sunrise',       cat:'nature',     src:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80'},
  {id:4,  title:'Lavender Fields',     cat:'nature',     src:'https://images.unsplash.com/photo-1468581264429-2548ef9eb732?w=600&q=80'},
  {id:5,  title:'Tropical Waterfall',  cat:'nature',     src:'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600&q=80'},
  {id:6,  title:'Snowy Mountain',      cat:'nature',     src:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80'},
  {id:7,  title:'Green Valley',        cat:'nature',     src:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80'},
  {id:8,  title:'Autumn Forest',       cat:'nature',     src:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80'},
  {id:9,  title:'Desert Dunes',        cat:'nature',     src:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80'},
  {id:10, title:'Northern Cliffs',     cat:'nature',     src:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=600&q=80'},

  /* ── Cars (10) ── */
  {id:11, title:'Red Ferrari',         cat:'cars',       src:'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80'},
  {id:12, title:'Ford Mustang',        cat:'cars',       src:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80'},
  {id:13, title:'Porsche 911',         cat:'cars',       src:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80'},
  {id:14, title:'Lamborghini',         cat:'cars',       src:'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=600&q=80'},
  {id:15, title:'McLaren Supercar',    cat:'cars',       src:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80'},
  {id:16, title:'Classic Roadster',    cat:'cars',       src:'https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?w=600&q=80'},
  {id:17, title:'Tesla Electric',      cat:'cars',       src:'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80'},
  {id:18, title:'Luxury Sedan',        cat:'cars',       src:'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&q=80'},
  {id:19, title:'Sports Coupe',        cat:'cars',       src:'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80'},
  {id:20, title:'Race Track Car',      cat:'cars',       src:'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=600&q=80'},

  /* ── Animals (10) ── */
  {id:21, title:'Majestic Lion',       cat:'animals',    src:'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&q=80'},
  {id:22, title:'Arctic Fox',          cat:'animals',    src:'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=600&q=80'},
  {id:23, title:'Bengal Tiger',        cat:'animals',    src:'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=600&q=80'},
  {id:24, title:'African Elephant',    cat:'animals',    src:'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600&q=80'},
  {id:25, title:'Snowy Owl',           cat:'animals',    src:'https://images.unsplash.com/photo-1543549049-9fbda871c1da?w=600&q=80'},
  {id:26, title:'Colorful Parrot',     cat:'animals',    src:'https://images.unsplash.com/photo-1491485880348-85d48a9e5312?w=600&q=80'},
  {id:27, title:'Red Panda',           cat:'animals',    src:'https://images.unsplash.com/photo-1597953601374-1ff2d5640c85?w=600&q=80'},
  {id:28, title:'Giraffe Portrait',    cat:'animals',    src:'https://images.unsplash.com/photo-1564349683136-77e08dba1ef3?w=600&q=80'},
  {id:29, title:'Dolphin Leap',        cat:'animals',    src:'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80'},
  {id:30, title:'Golden Eagle',        cat:'animals',    src:'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&q=80'},

  /* ── Technology (10) ── */
  {id:31, title:'Circuit Board',       cat:'technology', src:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80'},
  {id:32, title:'Coding Screen',       cat:'technology', src:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80'},
  {id:33, title:'Server Room',         cat:'technology', src:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80'},
  {id:34, title:'VR Headset',          cat:'technology', src:'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&q=80'},
  {id:35, title:'AI Robot',            cat:'technology', src:'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80'},
  {id:36, title:'Drone Flying',        cat:'technology', src:'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80'},
  {id:37, title:'Smart Watch',         cat:'technology', src:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'},
  {id:38, title:'Data Center',         cat:'technology', src:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80'},
  {id:39, title:'Microchip',           cat:'technology', src:'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80'},
  {id:40, title:'Laptop Workspace',    cat:'technology', src:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80'},

  /* ── Travel (10) ── */
  {id:41, title:'Santorini Greece',    cat:'travel',     src:'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80'},
  {id:42, title:'Tokyo Japan',         cat:'travel',     src:'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80'},
  {id:43, title:'Northern Lights',     cat:'travel',     src:'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80'},
  {id:44, title:'Machu Picchu',        cat:'travel',     src:'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80'},
  {id:45, title:'Venice Canals',       cat:'travel',     src:'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600&q=80'},
  {id:46, title:'Bali Temple',         cat:'travel',     src:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80'},
  {id:47, title:'Paris Eiffel Tower',  cat:'travel',     src:'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80'},
  {id:48, title:'New York City',       cat:'travel',     src:'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80'},
  {id:49, title:'Dubai Skyline',       cat:'travel',     src:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80'},
  {id:50, title:'Iceland Glacier',     cat:'travel',     src:'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=600&q=80'},
];

/* ── State ── */
let activeCat  = 'all';
let query      = '';
let lbIdx      = 0;
let visible    = [...IMAGES];
let favs       = new Set(JSON.parse(localStorage.getItem('lv_favs') || '[]'));
let isMasonry  = false;
let swipeX     = 0;

/* ── DOM ── */
const grid      = document.getElementById('grid');
const counter   = document.getElementById('counter');
const noRes     = document.getElementById('no-results');
const searchEl  = document.getElementById('search');
const sClear    = document.getElementById('search-clear');
const fBtns     = document.querySelectorAll('.f-btn');
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lb-img');
const lbTitle   = document.getElementById('lb-title');
const lbCat     = document.getElementById('lb-cat');
const lbNum     = document.getElementById('lb-num');
const lbClose   = document.getElementById('lb-close');
const lbPrev    = document.getElementById('lb-prev');
const lbNext    = document.getElementById('lb-next');
const lbDl      = document.getElementById('lb-dl');
const lbDots    = document.getElementById('lb-dots');
const loader    = document.getElementById('loader');
const themeBtn  = document.getElementById('theme-btn');
const layoutBtn = document.getElementById('layout-btn');
const topBtn    = document.getElementById('top-btn');

/* ════════════════════════════════════
   RENDER
════════════════════════════════════ */
function getVisible() {
  return IMAGES.filter(img => {
    const catOk = activeCat === 'all' || img.cat === activeCat;
    const qOk   = img.title.toLowerCase().includes(query.toLowerCase());
    return catOk && qOk;
  });
}

function render() {
  visible = getVisible();
  counter.textContent = `${visible.length} image${visible.length !== 1 ? 's' : ''}`;
  noRes.classList.toggle('hide', visible.length > 0);

  /* fade-out existing */
  grid.querySelectorAll('.card').forEach(c => c.classList.add('out'));

  setTimeout(() => {
    grid.innerHTML = '';
    visible.forEach((img, i) => grid.appendChild(makeCard(img, i)));
    revealCards();
  }, 310);
}

function makeCard(img, idx) {
  const div = document.createElement('div');
  div.className = 'card';
  div.dataset.idx = idx;

  const liked = favs.has(img.id);
  div.innerHTML = `
    <img src="${img.src}" alt="${img.title}" loading="lazy" />
    <div class="card-ov">
      <p class="card-title">${img.title}</p>
      <p class="card-cat">${img.cat}</p>
    </div>
    <button class="card-dl" aria-label="Download ${img.title}">⬇ Download</button>
    <button class="card-fav ${liked ? 'liked' : ''}" aria-label="${liked ? 'Remove favourite' : 'Add favourite'}" data-id="${img.id}">
      ${liked ? '❤️' : '🤍'}
    </button>`;

  /* safe fallback — set after insertion so onerror never fires from file:// context */
  const imgEl = div.querySelector('img');
  imgEl.addEventListener('error', () => {
    if (!imgEl.dataset.fallback) {
      imgEl.dataset.fallback = '1';
      imgEl.src = `https://picsum.photos/seed/${img.id}/600/600`;
    }
  });

  /* open lightbox */
  div.addEventListener('click', e => {
    if (e.target.closest('.card-fav') || e.target.closest('.card-dl')) return;
    openLightbox(idx);
  });

  /* download */
  div.querySelector('.card-dl').addEventListener('click', e => {
    e.stopPropagation();
    dlImage(img);
  });

  /* favourite */
  div.querySelector('.card-fav').addEventListener('click', e => {
    e.stopPropagation();
    toggleFav(img.id, div.querySelector('.card-fav'));
  });

  return div;
}

/* ── Scroll Reveal ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('reveal');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

function revealCards() {
  grid.querySelectorAll('.card').forEach((c, i) => {
    c.style.transitionDelay = `${i * 0.045}s`;
    revealObs.observe(c);
  });
}

/* ════════════════════════════════════
   FILTERS
════════════════════════════════════ */
fBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    fBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    render();
  });
});

/* ════════════════════════════════════
   SEARCH
════════════════════════════════════ */
searchEl.addEventListener('input', () => {
  query = searchEl.value.trim();
  sClear.classList.toggle('show', query.length > 0);
  render();
});

sClear.addEventListener('click', () => {
  searchEl.value = ''; query = '';
  sClear.classList.remove('show');
  render(); searchEl.focus();
});

/* ════════════════════════════════════
   FAVOURITES
════════════════════════════════════ */
function toggleFav(id, btn) {
  if (favs.has(id)) {
    favs.delete(id);
    btn.textContent = '🤍'; btn.classList.remove('liked');
    btn.setAttribute('aria-label', 'Add favourite');
  } else {
    favs.add(id);
    btn.textContent = '❤️'; btn.classList.add('liked');
    btn.setAttribute('aria-label', 'Remove favourite');
    btn.animate([{transform:'scale(1.5)'},{transform:'scale(1)'}], {duration:320});
  }
  localStorage.setItem('lv_favs', JSON.stringify([...favs]));
}

/* ════════════════════════════════════
   LIGHTBOX
════════════════════════════════════ */
function openLightbox(idx) {
  lbIdx = idx;
  paintLightbox('none');
  lightbox.classList.remove('hide');
  document.body.style.overflow = 'hidden';
  buildDots();
}

function closeLightbox() {
  lightbox.classList.add('hide');
  document.body.style.overflow = '';
}

function paintLightbox(dir) {
  const img = visible[lbIdx];
  if (!img) return;

  /* slide animation */
  lbImg.classList.remove('sl-left', 'sl-right');
  void lbImg.offsetWidth;                          /* reflow */
  if (dir === 'next') lbImg.classList.add('sl-left');
  if (dir === 'prev') lbImg.classList.add('sl-right');

  lbImg.src = img.src.replace('w=600', 'w=1200');
  lbImg.onerror = null; // clear any previous handler
  lbImg.addEventListener('error', function handler() {
    lbImg.removeEventListener('error', handler);
    lbImg.src = `https://picsum.photos/seed/${img.id}/1200/800`;
  });
  lbImg.alt = img.title;
  lbTitle.textContent = img.title;
  lbCat.textContent   = img.cat;
  lbNum.textContent   = `${lbIdx + 1} / ${visible.length}`;
  lbDl.onclick        = () => dlImage(img);
  syncDots();
}

function go(dir) {
  const len = visible.length;
  lbIdx = (lbIdx + (dir === 'next' ? 1 : -1) + len) % len;
  paintLightbox(dir);
}

lbClose.addEventListener('click', closeLightbox);
lightbox.querySelector('.lb-backdrop').addEventListener('click', closeLightbox);
lbNext.addEventListener('click', () => go('next'));
lbPrev.addEventListener('click', () => go('prev'));

/* Keyboard */
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('hide')) return;
  if (e.key === 'ArrowRight') go('next');
  if (e.key === 'ArrowLeft')  go('prev');
  if (e.key === 'Escape')     closeLightbox();
});

/* Touch swipe — mobile */
lightbox.addEventListener('touchstart', e => { swipeX = e.touches[0].clientX; }, {passive:true});
lightbox.addEventListener('touchend',   e => {
  const dx = e.changedTouches[0].clientX - swipeX;
  if (Math.abs(dx) > 48) go(dx < 0 ? 'next' : 'prev');
});

/* Dots */
function buildDots() {
  lbDots.innerHTML = '';
  const max = Math.min(visible.length, 12);
  for (let i = 0; i < max; i++) {
    const d = document.createElement('button');
    d.className = 'lb-dot' + (i === lbIdx ? ' on' : '');
    d.setAttribute('aria-label', `Image ${i + 1}`);
    d.addEventListener('click', () => {
      const dir = i > lbIdx ? 'next' : 'prev';
      lbIdx = i; paintLightbox(dir);
    });
    lbDots.appendChild(d);
  }
}
function syncDots() {
  lbDots.querySelectorAll('.lb-dot').forEach((d, i) =>
    d.classList.toggle('on', i === lbIdx));
}

/* ════════════════════════════════════
   DOWNLOAD
════════════════════════════════════ */
async function dlImage(img) {
  try {
    const res  = await fetch(img.src);
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement('a'),
                   {href: url, download: img.title.replace(/\s+/g,'_') + '.jpg'});
    a.click();
    URL.revokeObjectURL(url);
  } catch {
    window.open(img.src, '_blank');
  }
}

/* ════════════════════════════════════
   THEME
════════════════════════════════════ */
function setTheme(t) {
  document.body.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('lv_theme', t);
}
themeBtn.addEventListener('click', () =>
  setTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ════════════════════════════════════
   LAYOUT TOGGLE (masonry ↔ grid)
════════════════════════════════════ */
layoutBtn.addEventListener('click', () => {
  isMasonry = !isMasonry;
  if (isMasonry) {
    Object.assign(grid.style, {display:'block', columnCount:'4', columnGap:'22px'});
    grid.querySelectorAll('.card').forEach(c =>
      Object.assign(c.style, {aspectRatio:'unset', marginBottom:'22px', breakInside:'avoid'}));
  } else {
    Object.assign(grid.style, {display:'', columnCount:'', columnGap:''});
    grid.querySelectorAll('.card').forEach(c =>
      Object.assign(c.style, {aspectRatio:'', marginBottom:'', breakInside:''}));
  }
});

/* ════════════════════════════════════
   BACK TO TOP
════════════════════════════════════ */
window.addEventListener('scroll', () =>
  topBtn.classList.toggle('hide', scrollY < 400), {passive:true});
topBtn.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));

/* ════════════════════════════════════
   EXPLORE BUTTON — smooth scroll without file:// href error
════════════════════════════════════ */
document.getElementById('explore-btn').addEventListener('click', () => {
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});

/* ════════════════════════════════════
   INIT
════════════════════════════════════ */
function init() {
  setTheme(localStorage.getItem('lv_theme') || 'dark');
  render();
  setTimeout(() => loader.classList.add('out'), 950);
}

init();
