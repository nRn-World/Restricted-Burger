
import React, { useState, useMemo } from 'react';
import { format, isSameDay, isPast, startOfMonth, getDay, addMonths, getISOWeek, endOfMonth, eachDayOfInterval } from 'date-fns';
import { sv } from 'date-fns/locale/sv';
import { CheckCircle2, XCircle, AlertCircle, X, Clock, User, Phone, Info, ChevronLeft, ChevronRight } from 'lucide-react';

interface BookingCalendarProps {
  soldByDateAndTime: Record<string, Record<string, number>>;
  onBookingConfirmed: (date: Date, time: string) => void;
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({ soldByDateAndTime, onBookingConfirmed }) => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [currentMonthView, setCurrentMonthView] = useState<Date>(startOfMonth(today));
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  // Time slots between 19:00 and 20:30 with 30 min intervals
  const timeSlots = ["19:00", "19:30", "20:00", "20:30"];

  const getDayStatus = (date: Date) => {
    if (isPast(date) && !isSameDay(date, today)) return 'past';
    
    const dateKey = format(date, 'yyyy-MM-dd');
    const dayBookings: Record<string, number> = soldByDateAndTime[dateKey] || {};
    const totalSold = Object.values(dayBookings).reduce((acc, val) => acc + val, 0);
    
    // Check if total daily limit is reached (20/20)
    if (totalSold >= 20) return 'full';

    const day = getDay(date);
    if (day === 1) return 'closed'; // Monday closed
    
    return 'available';
  };

  const handlePrevMonth = () => {
    if (currentMonthView.getMonth() > 0) {
      setCurrentMonthView(addMonths(currentMonthView, -1));
    }
  };

  const handleNextMonth = () => {
    if (currentMonthView.getMonth() < 11) {
      setCurrentMonthView(addMonths(currentMonthView, 1));
    }
  };

  const calendarGrid = useMemo(() => {
    const start = startOfMonth(currentMonthView);
    const end = endOfMonth(currentMonthView);
    const days = eachDayOfInterval({ start, end });
    
    const weeks: Date[][] = [];
    let currentWeek: Date[] = [];
    
    const firstDayPadding = (getDay(start) + 6) % 7;
    for (let i = 0; i < firstDayPadding; i++) {
      currentWeek.push(null as any);
    }
    
    days.forEach((day) => {
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      currentWeek.push(day);
    });
    
    while (currentWeek.length < 7) {
      currentWeek.push(null as any);
    }
    weeks.push(currentWeek);
    
    return weeks;
  }, [currentMonthView]);

  const daysOfWeek = ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön'];

  const status = getDayStatus(selectedDate);
  const selectedDateKey = format(selectedDate, 'yyyy-MM-dd');
  const dayBookingsForSelected: Record<string, number> = soldByDateAndTime[selectedDateKey] || {};
  const totalSoldForSelected = Object.values(dayBookingsForSelected).reduce((acc, val) => acc + val, 0);
  const remainingForSelected = 20 - totalSoldForSelected;

  // Explicitly check slot and daily availability for the final confirmation button
  const isSelectedSlotAvailable = selectedTime ? (dayBookingsForSelected[selectedTime] || 0) < 5 : false;
  const isDayAvailable = totalSoldForSelected < 20;

  const isFormValid = 
    selectedTime && 
    isSelectedSlotAvailable && 
    isDayAvailable &&
    firstName.trim() && 
    lastName.trim() && 
    phone.trim();

  const handleBooking = () => {
    if (isFormValid && selectedTime) {
      setIsConfirmed(true);
      onBookingConfirmed(selectedDate, selectedTime);
    }
  };

  const handleDateSelect = (date: Date) => {
    if (!date) return;
    setSelectedDate(date);
    setSelectedTime(null);
  };

  return (
    <section id="booking" className="py-24 bg-zinc-900/30 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">
              Boka <span className="text-amber-500">Närvaro</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-12 max-w-xl">
              Välj ett datum i kalendern för att se tillgänglighet. Varje tidpunkt har ett tak på 5 bokningar för att bevara exklusiviteten.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
                <span className="text-zinc-300 font-bold">Grön: Platser kvar</span>
              </div>
              <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                <div className="w-4 h-4 rounded-full bg-rose-500"></div>
                <span className="text-zinc-300 font-bold">Röd: Fullbokat / Slutsålt</span>
              </div>
            </div>

            <div className="mt-12 p-8 bg-zinc-900 border border-zinc-800 rounded-3xl">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-black uppercase tracking-widest text-zinc-100">
                  {format(selectedDate, 'EEEE d MMMM', { locale: sv })}
                </h3>
                <span className="bg-zinc-800 text-zinc-400 text-[10px] px-2 py-1 rounded font-black uppercase tracking-widest">
                  V. {getISOWeek(selectedDate)}
                </span>
              </div>
              
              {status === 'available' ? (
                <div className="flex flex-col gap-6">
                  <div className="flex items-center text-emerald-500 gap-2">
                    <CheckCircle2 size={24} />
                    <span className="font-bold">
                      Ledigt - {remainingForSelected} menyer kvar av 20
                    </span>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                      <Clock size={14} /> Välj Tid (Max 5 per slot)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {timeSlots.map((time) => {
                        const soldInSlot = dayBookingsForSelected[time] || 0;
                        const isSlotFull = soldInSlot >= 5;
                        const isSelected = selectedTime === time;

                        return (
                          <button
                            key={time}
                            disabled={isSlotFull}
                            onClick={() => setSelectedTime(time)}
                            className={`relative py-3 rounded-xl font-bold transition-all border flex flex-col items-center justify-center ${
                              isSelected
                                ? 'bg-amber-500 border-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                                : isSlotFull
                                ? 'bg-zinc-950 border-rose-500/30 text-rose-500/50 cursor-not-allowed'
                                : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-amber-500/50'
                            }`}
                          >
                            <span className="text-sm">{time}</span>
                            <span className={`text-[10px] uppercase tracking-tighter mt-1 ${isSlotFull ? 'text-rose-500' : 'text-zinc-600'}`}>
                              {isSlotFull ? 'Fullt' : `${5 - soldInSlot} kvar`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-zinc-800">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                      <User size={14} /> Personuppgifter
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        placeholder="Förnamn"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                      <input 
                        type="text" 
                        placeholder="Efternamn"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                        <Phone size={14} /> Telefonnummer (för Swish)
                      </label>
                      <input 
                        type="tel" 
                        placeholder="070 000 00 00"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 bg-amber-500/5 border border-amber-500/20 p-4 rounded-xl">
                    <Info size={20} className="text-amber-500 shrink-0" />
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      <span className="text-amber-500 font-bold uppercase">Viktig info:</span> Bokningen är bindande efter betalning. Eftersom vi förbereder maten exklusivt för dig sker ingen återbetalning vid utebliven närvaro.
                    </p>
                  </div>

                  <button 
                    onClick={handleBooking}
                    disabled={!isFormValid}
                    className={`w-full font-black py-4 rounded-xl uppercase tracking-widest transition-all transform ${
                      isFormValid 
                        ? 'bg-amber-500 text-black hover:bg-white hover:-translate-y-1' 
                        : 'bg-zinc-800 text-zinc-600 cursor-not-allowed opacity-50'
                    }`}
                  >
                    {!selectedTime ? 'Välj tid' : (!isSelectedSlotAvailable ? 'Tiden är fullbokad' : (!isDayAvailable ? 'Dagen är fullbokad' : 'Slutför Bokning'))}
                  </button>
                </div>
              ) : status === 'full' ? (
                <div className="flex items-center text-rose-500 gap-2 py-4">
                  <XCircle size={24} />
                  <span className="font-bold italic uppercase tracking-widest">Fullbokat - Välj ett annat datum</span>
                </div>
              ) : (
                <div className="flex items-center text-zinc-500 gap-2 py-4 italic">
                  <AlertCircle size={24} />
                  <span>Stängt eller passerat datum</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-zinc-900/80 backdrop-blur-sm p-8 rounded-3xl border border-zinc-800 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-black uppercase tracking-widest text-amber-500">
                {format(currentMonthView, 'MMMM yyyy', { locale: sv })}
              </h4>
              <div className="flex gap-2">
                <button 
                  onClick={handlePrevMonth}
                  disabled={currentMonthView.getMonth() === 0}
                  className={`p-2 rounded-lg border border-zinc-800 transition-colors ${currentMonthView.getMonth() === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={handleNextMonth}
                  disabled={currentMonthView.getMonth() === 11}
                  className={`p-2 rounded-lg border border-zinc-800 transition-colors ${currentMonthView.getMonth() === 11 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-[3rem_repeat(7,1fr)] gap-2">
              <div className="text-center text-amber-500/50 font-black text-[10px] uppercase mb-4 flex items-center justify-center">V.</div>
              {daysOfWeek.map(day => (
                <div key={day} className="text-center text-zinc-500 font-bold text-xs uppercase mb-4 flex items-center justify-center">
                  {day}
                </div>
              ))}
              
              {calendarGrid.map((week, weekIdx) => {
                const firstDayInWeek = week.find(d => d !== null);
                const weekNum = firstDayInWeek ? getISOWeek(firstDayInWeek) : '';

                return (
                  <React.Fragment key={weekIdx}>
                    <div className="flex items-center justify-center text-[10px] font-black text-zinc-700 bg-zinc-950/30 rounded-lg">
                      {weekNum}
                    </div>
                    {week.map((date, dayIdx) => {
                      if (!date) return <div key={`empty-${weekIdx}-${dayIdx}`} className="h-12 md:h-16" />;
                      
                      const dayStatus = getDayStatus(date);
                      const isSelected = isSameDay(date, selectedDate);
                      const isToday = isSameDay(date, today);

                      return (
                        <button
                          key={`${weekIdx}-${dayIdx}`}
                          onClick={() => handleDateSelect(date)}
                          className={`
                            relative h-12 md:h-16 rounded-xl flex flex-col items-center justify-center transition-all
                            ${isSelected ? 'ring-2 ring-white scale-105 z-10 shadow-lg' : 'hover:scale-105'}
                            ${dayStatus === 'available' ? 'bg-emerald-500/10 border border-emerald-500/30' : 
                              dayStatus === 'full' ? 'bg-rose-500/10 border border-rose-500/30' : 
                              'bg-zinc-800/30 text-zinc-700 pointer-events-none'}
                          `}
                        >
                          <span className={`text-lg font-black ${dayStatus === 'available' ? 'text-emerald-500' : dayStatus === 'full' ? 'text-rose-500' : ''}`}>
                            {format(date, 'd')}
                          </span>
                          {isToday && <div className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full"></div>}
                        </button>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {isConfirmed && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-zinc-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 rounded-[2.5rem] max-w-xl w-full relative shadow-2xl animate-in zoom-in-95 duration-300 text-center overflow-y-auto max-h-[90vh]">
            <button 
              onClick={() => setIsConfirmed(false)}
              className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="w-20 h-20 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-8 border border-amber-500/30">
              <Clock size={40} className="animate-pulse" />
            </div>

            <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">Bokning Mottagen!</h3>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Bokningen gäller <span className="text-white font-bold">endast</span> efter att vi mottagit din Swish-betalning och skickat en bekräftelse via SMS till <span className="text-amber-500 font-bold">{phone}</span>.
            </p>

            <div className="bg-zinc-950/50 border border-zinc-800 rounded-2xl p-6 mb-8 text-left space-y-4">
              <h4 className="text-amber-500 font-black uppercase tracking-widest text-sm text-center border-b border-zinc-800 pb-4 mb-4">Swish-instruktioner</h4>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase text-xs font-bold">Nummer:</span>
                <span className="text-white font-black tracking-widest">123 21 21 21</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase text-xs font-bold">Meddelande:</span>
                <span className="text-white font-black tracking-widest uppercase">{firstName} {lastName}</span>
              </div>
              <div className="pt-4 border-t border-zinc-800">
                <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest text-center">
                  VIKTIGT: Du måste swisha från samma nummer ({phone}) som angavs vid bokningen.
                </p>
              </div>
            </div>

            <div className="flex gap-4 mb-8 bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-left">
              <AlertCircle size={20} className="text-rose-500 shrink-0" />
              <p className="text-xs text-rose-200/60 leading-relaxed italic">
                Vid utebliven närvaro sker ingen återbetalning då maten tillagas specifikt för din bokade plats och inte kan säljas till någon annan.
              </p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => setIsConfirmed(false)}
                className="w-full bg-white text-black font-black py-4 rounded-xl uppercase tracking-widest hover:bg-amber-500 transition-all"
              >
                Jag har förstått, stäng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BookingCalendar;
