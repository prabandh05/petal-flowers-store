const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');
if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.innerHTML = open ? 'Close <span>×</span>' : 'Menu <span>+</span>';
  });
}

const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
  const dateInput = bookingForm.querySelector('input[type="date"]');
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().slice(0, 10);

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }
    const data = new FormData(bookingForm);
    const name = data.get('name');
    const message = encodeURIComponent(
      `Hello Anoop, I would like to book a custom bouquet.\n\nName: ${name}\nMy WhatsApp: ${data.get('whatsapp')}\nOccasion: ${data.get('occasion')}\nDelivery date: ${data.get('date')}\nPreferred time: ${data.get('time')}\nDelivery area: ${data.get('area')}\nBouquet mood: ${data.get('mood')}\nIdeas / notes: ${data.get('notes') || 'No additional notes'}\n\nPlease share flower samples and the next steps.`
    );
    const whatsappUrl = `https://wa.me/917411897913?text=${message}`;
    document.querySelector('#customer-name').textContent = name.split(' ')[0];
    document.querySelector('#whatsapp-enquiry').href = whatsappUrl;
    const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!whatsappWindow) {
      window.location.href = whatsappUrl;
    }
    bookingForm.hidden = true;
    document.querySelector('#form-success').hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
