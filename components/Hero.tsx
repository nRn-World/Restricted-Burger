
import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center px-4 overflow-hidden pt-20">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          src={`${import.meta.env.BASE_URL}burger.mp4`}
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover object-[45%_center] md:object-center opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="mb-6 inline-block bg-amber-500 text-black text-xs font-black px-3 py-1 uppercase tracking-[0.3em] rounded-sm">
          Limited Edition Burgers
        </div>
        <h1 className="text-huge font-black tracking-tighter uppercase mb-6 leading-none">
          Restricted <br /> <span className="text-amber-500 italic">20 Menyer</span>
        </h1>
        <p className="text-lg md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Vi säljer exakt 20 hamburgare om dagen. När dagens kvot är nådd stänger vi portarna. Inga undantag, bara hantverk.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#booking" className="bg-amber-500 hover:bg-amber-400 text-black px-10 py-4 rounded-full font-black uppercase tracking-wider transition-all transform hover:scale-105">
            Säkra din meny
          </a>
          <a href="#menu" className="border border-white/20 hover:border-amber-500 px-10 py-4 rounded-full font-black uppercase tracking-wider transition-all">
            Se Dagens Meny
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
