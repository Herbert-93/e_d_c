// Single source of truth for clinic details.
// Phone numbers are taken from the clinic signboard.
export const phones = [
  { display: '0703 751 724', tel: '+256703751724' },
  { display: '0778 635 607', tel: '+256778635607' },
  { display: '0393 101 041', tel: '+256393101041' },
];

// TODO: replace with the clinic's real details
export const address = 'Kira, Mulawa City Mall\nWakiso, Uganda';
export const email = 'elegantdentalcare2026@gmail.com';
export const hours = ['Mon–Fri: 8:00 AM – 10:00 PM', 'Saturday: 8:00 AM – 10:00 PM', 'Sunday: 8:00 AM – 10:00 PM'];

export const whatsapp = '256703751724'; // confirm this number is on WhatsApp
export const waLink = (text = 'Hello Elegant Dental Care, I would like to book an appointment.') =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
export const openBooking = (service = '') => window.dispatchEvent(new CustomEvent('book', { detail: service }));

// PRICES: put the clinic's approved amounts in `price`, e.g. 'UGX 80,000'. null shows "Ask for price".
const items = (...names) => names.map((name) => ({ name, price: null }));
export const pricing = [
  { group: 'General Dental Care', items: items('Consultation and check-up', 'Scaling and polishing', 'Tooth-coloured filling', 'Tooth extraction', 'Root canal treatment', 'Dental X-ray') },
  { group: 'Cosmetic Dentistry', items: items('Porcelain veneer (per tooth)', 'Smile design', 'Crown (per tooth)') },
  { group: 'Teeth Whitening', items: items('In-clinic whitening', 'Take-home whitening kit') },
  { group: 'Dental Implants', items: items('Single implant with crown', 'Bridge', 'Dentures') },
  { group: 'Orthodontics', items: items('Metal braces', 'Clear aligners', 'Retainer') },
  { group: 'Emergency Dental', items: items('Emergency assessment', 'Pain relief treatment') },
];
