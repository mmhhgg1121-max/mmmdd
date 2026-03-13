// ─── CUSTOM CURSOR ───
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx - 4 + 'px';
  cursor.style.top  = my - 4 + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx - 18 + 'px';
  ring.style.top  = ry - 18 + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .product-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2.5)';
    ring.style.transform   = 'scale(1.5)';
    ring.style.borderColor = 'rgba(200,169,110,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    ring.style.transform   = 'scale(1)';
    ring.style.borderColor = 'rgba(200,169,110,0.4)';
  });
});

// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const parent = entry.target.closest(
      '.products-grid, .services-grid, .value-list, .contact-info, .stats-bar'
    );
    const delay = parent
      ? Array.from(parent.children).indexOf(entry.target) * 100
      : 0;

    setTimeout(() => entry.target.classList.add('visible'), delay);
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

// ─── CONTACT FORM SUBMIT ───
const submitBtn = document.querySelector('.btn-submit');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    alert('문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.');
  });
}
