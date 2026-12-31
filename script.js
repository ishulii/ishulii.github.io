// ===== EDITÁ ACÁ =====
// Seguidores de cada red, en números sin puntos (ej: 1500). null = sin cargar.
const followers = { twitch: 419, youtube: 152, youtubeLol: null, tiktok: 14, instagram: 1902, x: null };
// Miniaturas para la cinta, ej: ['assets/mini1.webp', 'assets/mini2.webp']
const thumbnails = [];

const short = n => n >= 1e6 ? +(n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? +(n / 1e3).toFixed(1) + 'K' : String(n);
const exact = n => n < 1e4 ? n.toLocaleString('es-AR', { useGrouping: 'always' }) : short(n);
document.querySelectorAll('[data-followers]').forEach(el => {
  const n = followers[el.dataset.followers];
  if (n !== null) el.textContent = exact(n);
  else el.hidden = true;
});
const loaded = Object.values(followers).filter(n => n !== null);
if (loaded.length) document.getElementById('total-followers').textContent = exact(loaded.reduce((a, b) => a + b, 0));

document.querySelectorAll('.reel-track').forEach((track, row) => {
  if (thumbnails.length) {
    track.querySelectorAll('.reel-tile').forEach((tile, i) => {
      const img = new Image();
      img.src = thumbnails[(row * 4 + i) % thumbnails.length];
      img.alt = '';
      tile.replaceChildren(img);
    });
  }
  // Duplicado para que el movimiento no tenga cortes
  track.append(...[...track.children].map(t => t.cloneNode(true)));
});

document.getElementById('year').textContent = new Date().getFullYear();
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();
    const subject = encodeURIComponent('Propuesta de colaboración - ' + name);
    const body = encodeURIComponent('Nombre o marca: ' + name + '\nEmail de contacto: ' + email + '\n\nPropuesta:\n' + message);
    window.location.href = 'mailto:ishuliijobs@gmail.com?subject=' + subject + '&body=' + body;
  });
}
