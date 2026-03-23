
import React from 'react';
import { Menu, X, Instagram, Facebook, Mail } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-black tracking-tighter text-amber-500 italic">RESTRICTED<span className="text-white">BURGER</span></span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-sm font-medium hover:text-amber-500 transition-colors uppercase tracking-widest">Koncept</a>
            <a href="#menu" className="text-sm font-medium hover:text-amber-500 transition-colors uppercase tracking-widest">Meny</a>
            <a href="#booking" className="text-sm font-medium hover:text-amber-500 transition-colors uppercase tracking-widest">Boka Plats</a>
            <a href="#contact" className="text-sm font-medium hover:text-amber-500 transition-colors uppercase tracking-widest text-amber-500 border border-amber-500/30 px-4 py-2 rounded-full hover:bg-amber-500 hover:text-black transition-all">Kontakt</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-900 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-4 text-center">
            <a href="#about" onClick={() => setIsOpen(false)} className="block text-xl font-bold py-2">Koncept</a>
            <a href="#menu" onClick={() => setIsOpen(false)} className="block text-xl font-bold py-2">Meny</a>
            <a href="#booking" onClick={() => setIsOpen(false)} className="block text-xl font-bold py-2">Boka</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-xl font-bold py-2">Kontakt</a>
            <div className="flex justify-center space-x-6 pt-4 border-t border-zinc-900">
              <Instagram className="w-6 h-6 hover:text-amber-500" />
              <Facebook className="w-6 h-6 hover:text-amber-500" />
              <Mail className="w-6 h-6 hover:text-amber-500" />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
