import { useEffect, useRef, useState } from 'react';
import { Phone, X, MessageCircle } from 'lucide-react';
import { phones, email, pricing, waLink } from '../clinic';

export function PreferToCall() {
  return (
    <div className="bg-navy text-white p-4 mb-6">
      <p className="font-serif text-xl mb-3 text-center">Prefer to call?</p>
      <div className="grid sm:grid-cols-3 gap-2">
        {phones.map((p) => (
          <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center justify-center gap-2 h-11 rounded-full bg-leaf text-navy-deep text-sm font-semibold whitespace-nowrap hover:bg-leaf-light">
            <Phone className="w-4 h-4" />{p.display}
          </a>
        ))}
      </div>
    </div>
  );
}

const field = 'block w-full min-w-0 h-12 appearance-auto rounded-lg border border-gray-200 bg-mist px-4 text-sm focus:border-leaf';
const L = ({ t, children, wide }) => (
  <label className={`block text-sm text-gray-600 ${wide ? 'sm:col-span-2' : ''}`}><span className="block mb-1">{t}</span>{children}</label>
);
const Select = ({ name, options, ...rest }) => (
  <select name={name} className={field} {...rest}>{options.map((o) => <option key={o}>{o}</option>)}</select>
);

export function BookingForm({ service = '' }) {
  const [msg, setMsg] = useState('');
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Kampala' });
  const submit = (e) => {
    e.preventDefault();
    const lines = [...new FormData(e.target)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const text = `Hello Elegant Dental Care, I would like to book an appointment.\n${lines.join('\n')}`;
    setMsg(text);
    window.open(waLink(text), '_blank', 'noopener');
  };
  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
      <L t="Full name"><input name="Name" required autoComplete="name" className={field} /></L>
      <L t="Phone number"><input name="Phone" type="tel" required autoComplete="tel" placeholder="07XX XXX XXX" className={field} /></L>
      <L t="Email (optional)"><input name="Email" type="email" autoComplete="email" className={field} /></L>
      <L t="Have you visited us before?"><Select name="Patient" options={['New patient', 'Returning patient']} /></L>
      <L t="Service"><Select name="Service" defaultValue={service || 'Not sure yet'} options={['Not sure yet', ...pricing.map((p) => p.group)]} /></L>
      <L t="How urgent is it?"><Select name="Urgency" options={['Routine visit', 'Soon, it is bothering me', 'Urgent, I am in pain']} /></L>
      <L t="Preferred date"><input name="Date" type="date" min={today} required className={field} /></L>
      <L t="Preferred time"><Select name="Time" options={['Morning', 'Afternoon', 'Evening']} /></L>
      <L t="Contact me by" wide><Select name="Contact by" options={['Phone call', 'WhatsApp', 'Email']} /></L>
      <L t="Anything we should know?" wide><textarea name="Notes" rows="3" className={`${field} !h-28 py-3`} /></L>
      <button className="sm:col-span-2 mt-2 w-full min-h-[3.5rem] px-4 flex items-center justify-center gap-3 rounded-full bg-leaf hover:bg-navy hover:text-white text-navy-deep text-base whitespace-nowrap font-semibold shadow-card">
        <MessageCircle className="w-5 h-5 shrink-0" />Book on WhatsApp
      </button>
      {msg && (
        <p role="status" className="sm:col-span-2 text-sm text-center text-leaf-dark">
          Almost done: press send in WhatsApp to deliver your request. No WhatsApp?{' '}
          <a className="underline" href={`mailto:${email}?subject=Appointment request&body=${encodeURIComponent(msg)}`}>Send it by email</a>.
        </p>
      )}
    </form>
  );
}

export function BookingDialog() {
  const ref = useRef(null);
  const [service, setService] = useState(null);
  useEffect(() => {
    const open = (e) => { setService(e.detail || ''); ref.current.showModal(); };
    window.addEventListener('book', open);
    return () => window.removeEventListener('book', open);
  }, []);
  return (
    <dialog ref={ref} onClose={() => setService(null)} className="pop w-[min(94vw,40rem)] max-h-[90vh] p-5 sm:p-8 backdrop:bg-navy-deep/70 backdrop:backdrop-blur-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl text-navy">Book an appointment</h2>
        <button onClick={() => ref.current.close()} aria-label="Close"><X /></button>
      </div>
      {service !== null && <><PreferToCall /><BookingForm service={service} /></>}
    </dialog>
  );
}
