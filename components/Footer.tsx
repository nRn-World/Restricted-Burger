
import React from 'react';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-zinc-950 border-t border-zinc-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <span className="text-4xl font-black tracking-tighter text-amber-500 italic block mb-6">RESTRICTED<span className="text-white">BURGER</span></span>
            <p className="text-zinc-500 max-w-sm mb-8 leading-relaxed">
              Vi är inte för alla. Vi är för dig som värdesätter exklusivitet, råvaror av världsklass och begränsad tillgång.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all">
                <Facebook size={20} />
              </a>
              <a href="mailto:contact@restrictedburger.com" className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Plats</h4>
            <div className="space-y-4 text-zinc-500">
              <div className="flex items-start gap-3">
                <MapPin className="text-amber-500 flex-shrink-0" size={18} />
                <p>Hemlig Gatan 20<br />111 22 Stockholm</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-amber-500" size={18} />
                <p>08-20 20 20</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Öppettider</h4>
            <div className="space-y-2 text-zinc-500">
              <p className="flex justify-between"><span>Tis - Sön:</span> <span>17:00 - Slut</span></p>
              <p className="flex justify-between font-bold text-rose-500"><span>Måndag:</span> <span>STÄNGT</span></p>
              <p className="mt-4 text-xs italic">*Vi stänger så fort den 20:a menyn är serverad.</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 text-center text-zinc-700 text-xs font-bold uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} Restricted Burger Group. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
