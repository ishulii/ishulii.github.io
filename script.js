// ===== EDITÁ ACÁ =====
// Seguidores de cada red, en números sin puntos (ej: 1500). null = sin cargar.
const followers = { twitch: 419, youtube: 152, youtubeLol: 9, tiktok: 14, instagram: 1902, x: 13 };
// Videos de la cinta: pegá acá los links de YouTube
const videos = [
  'https://www.youtube.com/watch?v=PzSwESU93pw&t=12s',
  'https://www.youtube.com/watch?v=HygzczYyukg&t=185s',
  'https://www.youtube.com/watch?v=E3FJSv_gEMQ&t=25s',
  'https://www.youtube.com/shorts/n1MWkwTfAq8',
  'https://www.youtube.com/shorts/C-KasD3W-Ww',
  'https://www.youtube.com/shorts/6XLvII2Y6jo',
  'https://www.youtube.com/shorts/dwtTtuydvlM'
];

const short = n => n >= 1e6 ? +(n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? +(n / 1e3).toFixed(1) + 'K' : String(n);
const exact = n => n < 1e4 ? n.toLocaleString('es-AR', { useGrouping: 'always' }) : short(n);
document.querySelectorAll('[data-followers]').forEach(el => {
  const n = followers[el.dataset.followers];
  if (n !== null) el.textContent = exact(n);
  else el.hidden = true;
});
const loaded = Object.values(followers).filter(n => n !== null);
if (loaded.length) document.getElementById('total-followers').textContent = exact(loaded.reduce((a, b) => a + b, 0));

// Ordena el marcador y dibuja las barras
const score = document.querySelector('.score');
const count = row => followers[row.querySelector('[data-followers]').dataset.followers] || 0;
const rows = [...score.children].sort((a, b) => count(b) - count(a));
rows.forEach(row => row.querySelector('i').style.width = Math.max(2, count(row) / count(rows[0]) * 100) + '%');
score.append(...rows);
rows.forEach(row => row.querySelector('.score-name').dataset.count = row.querySelector('strong').textContent);
// Copias para que la banda sea continua
for (let i = 0; i < 3; i++) score.append(...rows.map(row => {
  const copy = row.cloneNode(true);
  copy.tabIndex = -1;
  copy.setAttribute('aria-hidden', 'true');
  return copy;
}));

const videoTile = (url, number) => {
  const id = url.match(/(?:v=|shorts\/)([\w-]{11})/)[1];
  const link = document.createElement('a');
  link.className = 'reel-tile';
  link.href = url;
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.setAttribute('aria-label', 'Ver video ' + number + ' en YouTube');
  const img = new Image();
  img.alt = '';
  // Si no hay miniatura grande, YouTube devuelve una gris chiquita: se usa la mediana
  img.onload = img.onerror = () => {
    if (img.naturalWidth <= 120 && img.src.includes('maxres')) img.src = img.src.replace('maxres', 'mq');
  };
  img.src = 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg';
  link.append(img);
  return link;
};

document.querySelectorAll('.reel-track').forEach((track, row) => {
  const tiles = videos.map((url, i) => videoTile(url, i + 1));
  track.append(...tiles.slice(row * 4), ...tiles.slice(0, row * 4));
  // Duplicado para que el movimiento no tenga cortes
  track.append(...[...track.children].map(t => {
    const copy = t.cloneNode(true);
    copy.tabIndex = -1;
    return copy;
  }));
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
