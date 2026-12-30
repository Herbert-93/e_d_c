import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BookingForm, PreferToCall } from './Booking';
import { phones, address, email, hours } from '../clinic';
import exteriorDay from '../assets/photos/exterior-day.jpg';

const contactInfo = [
  { icon: <MapPin className="w-5 h-5 text-navy flex-shrink-0" />, label: 'Address', value: address },
  { icon: <Phone className="w-5 h-5 text-navy flex-shrink-0" />, label: 'Phone', phones },
  { icon: <Mail className="w-5 h-5 text-navy flex-shrink-0" />, label: 'Email', value: email, href: `mailto:${email}` },
  { icon: <Clock className="w-5 h-5 text-navy flex-shrink-0" />, label: 'Hours', value: hours.join('\n') },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-mist">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-leaf-dark uppercase tracking-[0.3em] text-xs font-medium mb-3">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">Book Your Appointment</h2>
          <div className="w-16 h-0.5 bg-leaf mx-auto" />
          <p className="mt-6 text-gray-500 font-light max-w-lg mx-auto">
            Ready for a healthier, more beautiful smile? Contact us today to schedule your visit.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <div>
            <div className="space-y-7 mb-10">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-0.5 w-10 h-10 bg-white flex items-center justify-center shadow-card flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-medium mb-1">{item.label}</p>
                    {item.phones ? (
                      <div className="flex flex-col gap-1">
                        {item.phones.map((p) => (
                          <a key={p.tel} href={`tel:${p.tel}`} className="text-ink hover:text-leaf-dark font-light text-sm">
                            {p.display}
                          </a>
                        ))}
                      </div>
                    ) : item.href ? (
                      <a href={item.href} className="text-ink hover:text-leaf-dark font-light whitespace-pre-line text-sm">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-ink font-light whitespace-pre-line text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Clinic frontage so patients know what to look for */}
            <figure className="relative h-64 overflow-hidden">
              <img src={exteriorDay} alt="Elegant Dental Care entrance" className="w-full h-full object-cover object-center" loading="lazy" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/85 to-transparent pt-10 pb-3 px-4 text-white text-xs tracking-widest uppercase font-light">
                Look for the green and navy sign
              </figcaption>
            </figure>

            <iframe title="Map to Elegant Dental Care" src="https://maps.google.com/maps?q=0.4059282,32.6422577&z=16&output=embed" className="w-full h-64 mt-4 border-0" loading="lazy" />
            <a href="https://www.google.com/maps/dir/?api=1&destination=0.4059282,32.6422577&destination_place_id=ChIJn9YnCwC3fRcRfMn0a_k7PjI" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center gap-2 bg-navy text-white py-4 font-semibold hover:bg-leaf hover:text-navy-deep">
              <MapPin className="w-5 h-5" />Get directions
            </a>
          </div>

          {/* Booking form */}
          <div data-reveal className="bg-white p-6 sm:p-10 shadow-card">
            <PreferToCall />
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
