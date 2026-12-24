import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { K, phones, callHref, waHref, mapsHref, yearsCount } from '@/lib/site';

const ContactSection = () => {
  const [f, setF] = useState({ name: '', phone: '', type: 'Wedding', date: '', msg: '' });
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Ami Events, I would like a quote.\nName: ${f.name}\nPhone: ${f.phone}\nEvent: ${f.type}\nDate: ${f.date || 'not decided'}\n${f.msg}`;
    window.open(waHref(text), '_blank');
  };
  const inp = "w-full px-4 py-3 border border-gray-700 bg-neutral-900 text-white rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent";
  return (
    <section id="contact" className="py-20 bg-neutral-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Plan Your Perfect Event
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Ready to create magical moments? Get in touch with us for a personalized quote and let's bring your vision to life.
          </p>
        </div>

        <div className="">
          {/* Get Your Quote (opens WhatsApp with the details filled in) */}
          <div className="bg-neutral-800 rounded-2xl shadow-xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Get Your Quote</h3>
            <p className="text-gray-300 mb-6">Fill this in and tap send. It opens WhatsApp with your details ready to send to us.</p>
            <form className="space-y-4" onSubmit={send}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required className={inp} placeholder="Your name" value={f.name} onChange={set('name')} />
                <input required type="tel" className={inp} placeholder="Phone number" value={f.phone} onChange={set('phone')} />
                <select className={inp} value={f.type} onChange={set('type')}>
                  {['Wedding', 'Haldi', 'Mehndi', 'Sangeet Sandhya', 'Reception', 'Family Function', 'Cultural Event', 'Corporate Event', 'Reunion', 'Other'].map((o) => <option key={o}>{o}</option>)}
                </select>
                <input type="date" className={inp} value={f.date} onChange={set('date')} />
              </div>
              <textarea rows={3} className={inp} placeholder="Tell us about your event..." value={f.msg} onChange={set('msg')}></textarea>
              <Button type="submit" className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black py-3 text-lg font-semibold rounded-lg shadow-lg">
                Send on WhatsApp
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-neutral-800 rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Phone</h4>
                    {phones.map((p) => <p key={p.tel} className="text-gray-200">{p.display}</p>)}
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Email</h4>
                    <p className="text-gray-200">{K.EMAIL}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Address</h4>
                    <p className="text-gray-200">{(K.ADDRESS_LINES || []).map((l: string, i: number) => <span key={i}>{l}<br /></span>)}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Business Hours</h4>
                    {(K.HOURS || []).map((h: string) => <p key={h} className="text-gray-200">{h}</p>)}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <a href={callHref} className="flex-1 min-w-[120px] text-center bg-yellow-400 text-black font-semibold px-4 py-3 rounded-xl hover:bg-yellow-500 transition-colors"><Phone className="inline w-4 h-4 mr-2" />Call Now</a>
                <a href={waHref()} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[120px] text-center bg-green-500 text-white font-semibold px-4 py-3 rounded-xl hover:bg-green-600 transition-colors"><MessageCircle className="inline w-4 h-4 mr-2" />WhatsApp</a>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[120px] text-center bg-white text-neutral-900 font-semibold px-4 py-3 rounded-xl hover:bg-gray-200 transition-colors"><MapPin className="inline w-4 h-4 mr-2" />Google Maps</a>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-2xl p-8 text-black">
              <h3 className="text-2xl font-bold mb-4">Why Choose Ami Events?</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>{yearsCount()} years of experience</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>5000+ successful events</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Expert team of planners</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Customized solutions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
