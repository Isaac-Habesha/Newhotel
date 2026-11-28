(() => {
  // Mobile Navigation Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileToggle && mobileDrawer) {
    const toggleDrawer = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    };

    mobileToggle.addEventListener('click', () => toggleDrawer());

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }

  // Set sensible default Check-in / Check-out dates
  const checkinInput = document.getElementById('checkin');
  const checkoutInput = document.getElementById('checkout');

  const formatDate = (date) => date.toISOString().split('T')[0];

  if (checkinInput && checkoutInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const todayStr = formatDate(today);
    const tomorrowStr = formatDate(tomorrow);

    checkinInput.min = todayStr;
    checkinInput.value = todayStr;
    checkoutInput.min = tomorrowStr;
    checkoutInput.value = tomorrowStr;

    checkinInput.addEventListener('change', () => {
      const selected = new Date(checkinInput.value);
      if (Number.isNaN(selected.getTime())) return;
      const nextDay = new Date(selected);
      nextDay.setDate(selected.getDate() + 1);
      const nextDayStr = formatDate(nextDay);
      checkoutInput.min = nextDayStr;
      if (checkoutInput.value <= checkinInput.value) {
        checkoutInput.value = nextDayStr;
      }
    });
  }

  // Modal Helpers
  const modal = document.getElementById('detailModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalBookBtn = document.getElementById('modalBookBtn');

  const ROOM_DATA = {
    deluxe: {
      eyebrow: 'ACCOMMODATION • 38 m²',
      title: 'Deluxe King Room',
      subtitle: 'From $185 / night • Complimentary Airport Shuttle Included',
      description:
        'Designed for serene rest minutes from Bole International Airport, featuring triple-glazed acoustic windows, a king-size bed with crisp white linens, and a modern rain shower.',
      highlights: [
        '24/7 complimentary Bole International Airport shuttle',
        'High-speed fiber Wi-Fi & ergonomic executive desk',
        'In-room Ethiopian coffee & tea station',
        'Access to heated outdoor pool and 24-hour fitness center',
      ],
    },
    executive: {
      eyebrow: 'ACCOMMODATION • 68 m²',
      title: 'Executive Suite',
      subtitle: 'From $310 / night • Executive Lounge & Breakfast Included',
      description:
        'A spacious two-room sanctuary with a dedicated living salon, walnut architectural finishes, and exclusive access to the Executive Lounge overlooking Addis Ababa.',
      highlights: [
        'Private Executive Lounge check-in & evening canapés',
        'Daily international & Ethiopian buffet breakfast',
        'Separate guest powder room & espresso machine',
        'Priority early check-in / late check-out subject to availability',
      ],
    },
    presidential: {
      eyebrow: 'SIGNATURE SUITE • 160 m²',
      title: 'Presidential Suite',
      subtitle: 'From $890 / night • VIP Chauffeur & 24/7 Butler',
      description:
        'Our flagship diplomatic residence featuring panoramic skyline views, a private 8-seat dining salon, marble soaking bath, and dedicated private butler service.',
      highlights: [
        'Private VIP airport tarmac or terminal meet-and-greet',
        'Two bedrooms with walk-in dressing areas',
        'Private meeting & dining salon for diplomatic hosting',
        'Complimentary 60-minute spa treatment per stay',
      ],
    },
    terminal: {
      eyebrow: 'AIRSIDE TRANSIT • TERMINAL 2',
      title: 'In-Terminal Transit Suite',
      subtitle: 'Flexible 6-Hour, 12-Hour & Overnight Packages',
      description:
        'Located directly inside Addis Ababa Bole International Airport Terminal 2. Rest peacefully between international connections without clearing immigration or customs.',
      highlights: [
        'Zero transit visa or baggage collection required',
        'Soundproofed acoustic rooms with private en-suite shower',
        'Live flight departure monitor & wake-up call service',
        '24/7 reception & express refreshment bar',
      ],
    },
  };

  const openModal = ({ eyebrow, title, subtitle, html, showBook = true }) => {
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    modalBody.innerHTML = html;
    modalBookBtn.style.display = showBook ? 'inline-flex' : 'none';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-room]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = ROOM_DATA[btn.dataset.room];
      if (!data) return;
      const listHtml = data.highlights.map((item) => `<li>${item}</li>`).join('');
      openModal({
        eyebrow: data.eyebrow,
        title: data.title,
        subtitle: data.subtitle,
        html: `<p>${data.description}</p><ul>${listHtml}</ul>`,
        showBook: true,
      });
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', () => {
      closeModal();
      const bookingWidget = document.getElementById('booking-widget');
      if (bookingWidget) {
        bookingWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (checkinInput) checkinInput.focus();
      }
    });
  }

  // Apply Promo Code buttons
  const promoInput = document.getElementById('promo');
  document.querySelectorAll('.btn-apply-promo').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (promoInput) {
        promoInput.value = btn.dataset.promo || '';
      }
      const bookingWidget = document.getElementById('booking-widget');
      if (bookingWidget) {
        bookingWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Booking Search Form Submission
  const bookingForm = document.getElementById('booking-widget');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const checkin = checkinInput ? checkinInput.value : '';
      const checkout = checkoutInput ? checkoutInput.value : '';
      const adults = document.getElementById('adults')?.value || '2';
      const children = document.getElementById('children')?.value || '0';
      const promo = promoInput?.value.trim() || 'None';

      const nights = Math.max(
        1,
        Math.round((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24)) || 1
      );

      openModal({
        eyebrow: 'AVAILABILITY CONFIRMED',
        title: 'Your Stay at Ethiopian Skylight Hotel',
        subtitle: `${checkin} to ${checkout} (${nights} night${nights > 1 ? 's' : ''})`,
        html: `
          <p>Rooms are available for your selected dates in Addis Ababa, including complimentary 24/7 Bole International Airport shuttle service.</p>
          <ul>
            <li><strong>Guests:</strong> ${adults} Adult(s), ${children} Child(ren)</li>
            <li><strong>Promo Code:</strong> ${promo}</li>
            <li><strong>Available Categories:</strong> Deluxe King ($185/nt), Executive Suite ($310/nt), Presidential Suite ($890/nt)</li>
          </ul>
          <p style="margin-top:0.75rem;">To finalize your direct reservation, call <strong>+251 11 681 8181</strong> or email <strong>reservations@ethiopianskylighthotel.com</strong>.</p>
        `,
        showBook: false,
      });
    });
  }
})();
