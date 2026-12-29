import { pricing, openBooking, waLink } from '../clinic';

export default function Pricing() {
  return (
    <main className="pb-28">
      <header className="bg-navy text-white text-center px-5 py-16">
        <h1 className="pop text-4xl sm:text-6xl">Our prices</h1>
        <p className="mt-4 text-white/80 max-w-xl mx-auto">The final cost depends on your teeth. The dentist confirms it with you before treatment starts.</p>
      </header>
      <div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pricing.map((g) => (
          <section key={g.group} data-reveal className="bg-white p-6 shadow-card border-t-4 border-leaf flex flex-col">
            <h2 className="text-xl text-navy mb-3">{g.group}</h2>
            <ul className="flex-1">
              {g.items.map((i) => (
                <li key={i.name} className="flex justify-between gap-3 py-2.5 border-b border-mist-dark text-sm">
                  <span>{i.name}</span>
                  {i.price ? <b className="text-navy shrink-0 text-right">{i.price}</b> : <a className="text-leaf-dark underline shrink-0 whitespace-nowrap" target="_blank" rel="noopener noreferrer" href={waLink(`Hello, what is the price of: ${i.name}?`)}>Ask for price</a>}
                </li>
              ))}
            </ul>
            <button onClick={() => openBooking(g.group)} className="mt-5 bg-navy hover:bg-leaf hover:text-navy-deep text-white py-3 text-sm font-medium">Book appointment</button>
          </section>
        ))}
      </div>
    </main>
  );
}
