import { useEffect, useRef, useState } from 'react';
import { Phone, X, Send, Bot } from 'lucide-react';
import { phones, address, hours, waLink, openBooking } from '../clinic';

const rules = [
  [/swell|bleed|accident|knock|broke|fever|breath|swallow|emergency|pain|ache|hurt/i, `Please call us now on ${phones[0].display}. If you have trouble breathing or swallowing, fast-spreading swelling, or bleeding that will not stop, go to the nearest hospital emergency unit immediately.`],
  [/price|cost|how much|fee|charge/i, 'See our Prices page, or ask on WhatsApp for a quote. The dentist confirms the final cost after a check-up.'],
  [/hour|open|close|time|sunday|saturday/i, hours.join('. ')],
  [/where|location|address|direction/i, `We are at ${address.replace('\n', ', ')}.`],
  [/service|offer|brace|implant|whiten|clean|filling|veneer|extract/i, 'We offer general care, cosmetic dentistry, whitening, implants, orthodontics and emergency care. Tap "Book" below to choose one.'],
  [/phone|call|number|contact|whatsapp/i, `Call ${phones.map((p) => p.display).join(' or ')}, or use the green WhatsApp button.`],
  [/book|appointment|visit/i, 'Tap "Book" below and fill in your preferred day and time.'],
  [/^(hi|hello|hey|good)/i, 'Hello! How can I help with your visit?'],
];
const reply = (q) => rules.find(([r]) => r.test(q))?.[1] ?? 'I am not able to answer that. Please ask our team on WhatsApp or by phone.';

function Chat({ close }) {
  const [log, setLog] = useState([['bot', 'Hello, I am Dr Nasif, the clinic’s virtual assistant. I am an automated helper, not a live dentist. What would you like to know?']]);
  const [text, setText] = useState('');
  const end = useRef(null);
  useEffect(() => end.current?.scrollIntoView({ block: 'nearest' }), [log]);
  const ask = (q) => { if (q.trim()) { setLog((l) => [...l, ['me', q], ['bot', reply(q)]]); setText(''); } };
  return (
    <div className="pop fixed z-50 right-3 bottom-24 w-[min(92vw,22rem)] bg-white shadow-elegant rounded-2xl overflow-hidden flex flex-col">
      <div className="bg-navy text-white p-3 flex items-center gap-2"><Bot className="text-leaf" /><b className="flex-1">Dr Nasif</b><button onClick={close} aria-label="Close chat"><X /></button></div>
      <div className="h-[min(18rem,40vh)] overflow-y-auto p-3 space-y-2 bg-mist text-sm" aria-live="polite">
        {log.map(([who, t], i) => <p key={i} className={`pop w-fit max-w-[85%] px-3 py-2 rounded-2xl ${who === 'me' ? 'ml-auto bg-navy text-white' : 'bg-white'}`}>{t}</p>)}
        <div ref={end} />
      </div>
      <div className="flex gap-2 overflow-x-auto p-2 text-xs">
        <button onClick={() => openBooking()} className="bg-leaf text-navy-deep rounded-full px-3 py-1 font-semibold">Book</button>
        <a href="#/pricing" onClick={close} className="border rounded-full px-3 py-1">Prices</a>
        {['Opening hours', 'Location', 'I am in pain'].map((q) => <button key={q} onClick={() => ask(q)} className="border rounded-full px-3 py-1 whitespace-nowrap">{q}</button>)}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex border-t">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question" aria-label="Your question" className="flex-1 min-w-0 px-3 py-3 text-sm" />
        <button className="px-4 text-leaf-dark" aria-label="Send"><Send /></button>
      </form>
    </div>
  );
}

const fab = 'w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-elegant hover:scale-110';
export default function Floating() {
  const [chat, setChat] = useState(false);
  return (
    <>
      {chat && <Chat close={() => setChat(false)} />}
      <div className="fixed z-40 left-3 sm:left-5 bottom-5 flex gap-2 sm:gap-3">
        <a href={`tel:${phones[0].tel}`} aria-label="Call the clinic" className={`${fab} bg-leaf text-navy-deep border-2 border-white`}><Phone fill="currentColor" /></a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Elegant Dental Care" className={`${fab} bg-[#25D366] text-white border-2 border-white`}>
          <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.500z" /><path fill="currentColor" stroke="none" d="M8.5 7.500c.5-.3 1 0 1.200.5l.8 1.900-.8 1c.8 1.600 1.900 2.700 3.500 3.400l.9-1 2 1c0 1.200-1 2-2.100 2-3 0-7-4-6.800-6.800 0-.8.600-1.600 1.300-2z" /></svg>
        </a>
      </div>
      <button onClick={() => setChat(!chat)} aria-expanded={chat} aria-label={chat ? 'Close chat' : 'Chat with Dr Nasif'} className="shimmer fixed z-40 right-3 sm:right-5 bottom-5 h-12 sm:h-14 min-w-[3rem] rounded-full flex items-center justify-center gap-2 px-3 sm:px-5 bg-navy text-white border border-leaf shadow-elegant font-medium text-xs sm:text-sm hover:scale-105">
        {chat ? <X /> : <><Bot className="w-5 h-5 text-leaf-light" />Chat with Dr Nasif</>}
      </button>
    </>
  );
}
