
import React, { useEffect, useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingCalendar from './components/BookingCalendar';
import MenuPreview from './components/MenuPreview';
import Footer from './components/Footer';
import { ShieldCheck, Clock, Gem } from 'lucide-react';
import { format } from 'date-fns';

const App: React.FC = () => {
  const todayKey = useMemo(() => format(new Date(), 'yyyy-MM-dd'), []);
  
  // Track bookings per date and time: YYYY-MM-DD -> { HH:MM -> count }
  const [bookingsByDateAndTime, setBookingsByDateAndTime] = useState<Record<string, Record<string, number>>>({ 
    [todayKey]: { "19:00": 2, "19:30": 3, "20:00": 1, "20:30": 1 }, // Total 7
    [format(new Date().setDate(new Date().getDate() + 1), 'yyyy-MM-dd')]: { "19:00": 5, "19:30": 1 } // Total 6
  });
  
  const [displayCount, setDisplayCount] = useState(0);
  const totalMenus = 20;

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  // Calculate total sold count for today across all time slots
  const soldToday = useMemo(() => {
    const slots = bookingsByDateAndTime[todayKey] || {};
    return Object.values(slots).reduce((acc: number, val: number) => acc + val, 0);
  }, [bookingsByDateAndTime, todayKey]);

  // Animate the counter when the today's value changes
  useEffect(() => {
    let animationFrameId: number;
    const startValue = displayCount;
    const endValue = soldToday;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const nextValue = Math.round(startValue + (endValue - startValue) * easeProgress);
      setDisplayCount(nextValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [soldToday]);

  // Function to handle a new booking for a specific date and time slot
  const handleNewBooking = (date: Date, time: string) => {
    const key = format(date, 'yyyy-MM-dd');
    setBookingsByDateAndTime(prev => {
      const currentSlots = prev[key] || {};
      const currentSlotCount = currentSlots[time] || 0;
      
      return {
        ...prev,
        [key]: {
          ...currentSlots,
          [time]: Math.min(5, currentSlotCount + 1) // Max 5 per slot
        }
      };
    });
  };

  const progressPercentage = (displayCount / totalMenus) * 100;
  const isSoldOutToday = soldToday >= totalMenus;

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-amber-500 selection:text-black">
      <Navbar />
      
      <main>
        <Hero />

        <section className="py-24 bg-zinc-950 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="group p-8 bg-zinc-900/50 border border-zinc-900 rounded-[2rem] hover:border-amber-500/30 transition-all duration-500">
                <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 text-amber-500 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Precision</h3>
                <p className="text-zinc-500 leading-relaxed">
                  Varje detalj är planerad. Från den exakta temperaturen på grillen till balansen i vår restricted sauce. Vi lämnar inget åt slumpen.
                </p>
              </div>

              <div className="group p-8 bg-zinc-900/50 border border-zinc-900 rounded-[2rem] hover:border-amber-500/30 transition-all duration-500">
                <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 text-amber-500 group-hover:scale-110 transition-transform">
                  <Clock size={32} />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Integritet</h3>
                <p className="text-zinc-500 leading-relaxed">
                  Vårt löfte om 20 menyer är inte ett marknadsföringsknep. Det är vår garanti för att varje gäst får vår fulla uppmärksamhet.
                </p>
              </div>

              <div className="group p-8 bg-zinc-900/50 border border-zinc-900 rounded-[2rem] hover:border-amber-500/30 transition-all duration-500">
                <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 text-amber-500 group-hover:scale-110 transition-transform">
                  <Gem size={32} />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Kvalitet</h3>
                <p className="text-zinc-500 leading-relaxed">
                  Vi arbetar uteslutande med 100% Wagyu och lokala producenter som delar vår passion för det extraordinära. Råvaror utan kompromiss.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-zinc-900/20 border-y border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-center md:text-left">
              <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
                Idag: <span className="text-amber-500 italic tabular-nums inline-block transition-all duration-300 transform">
                  {displayCount}
                </span>
                <span className="text-zinc-700 italic">/{totalMenus}</span>
              </h3>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm">Menyer bokade för dagens servering</p>
            </div>
            <div className="flex-1 max-w-md w-full">
              <div className="h-4 bg-zinc-800 rounded-full overflow-hidden p-1 border border-zinc-700">
                <div 
                  className="h-full bg-amber-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(245,158,11,0.5)]" 
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className={`w-4 h-4 rounded-full ${!isSoldOutToday ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></div>
              <span className="text-sm font-black uppercase tracking-widest text-zinc-400">
                Status: {!isSoldOutToday ? 'Öppet' : 'Slutsålt'}
              </span>
            </div>
          </div>
        </section>

        <section id="about" className="py-32 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-500/10 blur-3xl rounded-full transition-all duration-700 group-hover:bg-amber-500/20 group-hover:scale-150"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-500/10 blur-3xl rounded-full transition-all duration-700 group-hover:bg-amber-500/20 group-hover:scale-150"></div>
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-800/50 transform transition-all duration-700 group-hover:scale-[1.02] group-hover:border-amber-500/30 bg-zinc-900">
                <video 
                  src={`${import.meta.env.BASE_URL}burger2.mp4`}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full aspect-[9/16] object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 relative z-10"
                  poster="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1965&auto=format&fit=crop"
                />
                
                {/* Play overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 z-20 pointer-events-none"></div>
              </div>
            </div>
            <div>
              <h2 className="text-huge font-black uppercase tracking-tighter mb-8 opacity-20">Koncept</h2>
              <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-tight">
                Världen behöver inte fler burgare. <span className="text-amber-500 italic">Den behöver bättre burgare.</span>
              </h3>
              <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
                <p>
                  Restricted Burger föddes ur frustration över massproduktion. Vi tror på begränsning. Genom att bara servera 20 menyer per dag kan vi garantera att varje ingrediens är perfekt, varje stekyta är exakt och varje gäst får en upplevelse utöver det vanliga.
                </p>
                <p>
                  När den sista burgaren lämnar köket låser vi dörren. Det spelar ingen roll om klockan är 18:00 eller 22:00. Exklusivitet handlar om att våga säga nej.
                </p>
              </div>
            </div>
          </div>
        </section>

        <MenuPreview />

        <BookingCalendar 
          soldByDateAndTime={bookingsByDateAndTime} 
          onBookingConfirmed={handleNewBooking} 
        />

        <section className="py-24 px-4 bg-amber-500">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-7xl font-black text-black uppercase tracking-tighter mb-10 leading-none">
              Vågar du vänta <br /> tills imorgon?
            </h2>
            <a href="#booking" className="inline-block bg-black text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:scale-110 transition-transform">
              Boka Nu
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
