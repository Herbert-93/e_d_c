import { pricing, openBooking } from '../clinic';

export function Marquee() {
  const names = pricing.flatMap((p) => p.items.map((i) => i.name));
  return (
    <div className="bg-leaf text-navy-deep overflow-hidden py-3" aria-hidden="true">
      <div className="marquee flex w-max">
        {[0, 1].map((k) => <div key={k} className="flex">{names.map((n) => <span key={n} className="px-6 whitespace-nowrap font-serif text-lg">{n}</span>)}</div>)}
      </div>
    </div>
  );
}

const steps = [
  ['Request a time', 'Book on WhatsApp or call us.'],
  ['We confirm', 'Our team agrees a day and time with you.'],
  ['Check-up', 'The dentist examines your teeth and listens to your concerns.'],
  ['Your plan', 'You hear the options and costs before any treatment.'],
];
const faqs = [
  ['Are you open on weekends?', 'Yes. Saturday 8:00 AM to 11:00 PM, and Sunday 8:00 AM to 10:00 PM.'],
  ['What if I have sudden tooth pain?', 'Call us straight away. For trouble breathing or swallowing, or fast-spreading swelling, go to a hospital emergency unit.'],
  ['How much will my treatment cost?', 'See the Prices page or message us. The dentist confirms the cost after examining you.'],
  ['Can children visit?', 'Yes, we care for the whole family.'],
];

export function Visit() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <h2 data-reveal className="text-3xl sm:text-5xl text-navy mb-10">Your first visit</h2>
        <ol className="grid md:grid-cols-4 gap-6">
          {steps.map(([t, d], i) => (
            <li key={t} data-reveal style={{ transitionDelay: `${i * 120}ms` }} className="border-t-2 border-leaf pt-4">
              <span className="font-serif text-4xl text-leaf-dark">{i + 1}</span><h3 className="text-xl my-2">{t}</h3><p className="text-gray-600 text-sm">{d}</p>
            </li>
          ))}
        </ol>
        <div className="max-w-3xl mt-20">
          <h2 data-reveal className="text-3xl text-navy mb-6">Common questions</h2>
          {faqs.map(([q, a]) => <details key={q} className="border-b py-4"><summary className="cursor-pointer font-medium">{q}</summary><p className="pop mt-2 text-gray-600">{a}</p></details>)}
          <button onClick={() => openBooking()} className="mt-8 bg-navy text-white px-8 py-4 hover:bg-leaf hover:text-navy-deep">Book appointment</button>
        </div>
      </div>
    </section>
  );
}
