const root = document.documentElement;
const bar = document.querySelector('.bar');
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
const links = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];

// İşıqlı / qaranlıq rejim
document.querySelector('.theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Mobil menyu
function setMenu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
if (nav) {
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
}

// Scroll: irəliləyiş xətti, fon, aktiv bölmə
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  bar.classList.toggle('scrolled', scrollY > 10);
  if (!links.length) return;
  let current = links[0];
  links.forEach(a => {
    if (document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * .35) current = a;
  });
  if (scrollY >= max - 4) current = links[links.length - 1];
  links.forEach(a => a.classList.toggle('active', a === current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Görünmə animasiyası
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  io.unobserve(e.target);
}), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Dərs cədvəli: filial seçimi
const tabs = [...document.querySelectorAll('.tabs button')];
const panels = document.querySelectorAll('.cards .card');
function show(i) {
  tabs.forEach((t, n) => t.setAttribute('aria-pressed', n === i));
  panels.forEach((p, n) => p.classList.toggle('on', n === i));
  panels[i].classList.add('in');
}
tabs.forEach((t, i) => t.addEventListener('click', () => show(i)));
if (tabs.length) show(0);

// Scroll xətti
const line = () => root.style.setProperty('--scroll', scrollY / Math.max(root.scrollHeight - innerHeight, 1));
addEventListener('scroll', line, { passive: true });

// Ballar görünəndə sayılır
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const counter = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    counter.unobserve(e.target);
    const el = e.target, end = Number(el.dataset.score), t0 = performance.now();
    (function step(now) {
      const p = Math.min(Math.max((now - t0) / 1500, 0), 1);
      el.textContent = p === 1 ? el.dataset.score : Math.round(end * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }));
  document.querySelectorAll('[data-score]').forEach(el => counter.observe(el));
}
