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
