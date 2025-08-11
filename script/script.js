const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
  bar.addEventListener('click', () => {
    nav.classList.add('active');
  });
}

if (close) {
  close.addEventListener('click', () => {
    nav.classList.remove('active');
  });
}

// ✅ Fix: Close navbar when any link is clicked
document.querySelectorAll('#navbar a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});