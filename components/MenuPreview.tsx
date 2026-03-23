
import React from 'react';

const MenuPreview: React.FC = () => {
  const items = [
    {
      name: "The Restricted Original",
      price: "200:-",
      desc: "150g 100% Wagyu, lagrad cheddar, karamelliserad lök, vår hemliga restricted sauce, briochebulle."
    },
    {
      name: "Truffle Enigma",
      price: "200:-",
      desc: "150g Wagyu, tryffelmajonnäs, smörstekta skogschampinjoner, Gruyère-ost, rostad lök."
    },
    {
      name: "Hot Lockdown",
      price: "200:-",
      desc: "150g smashburgare, jalapeño-creme, pepperjack ost, röd lök, pickles, stark chilisås."
    }
  ];

  return (
    <section id="menu" className="py-24 px-4 bg-zinc-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-8xl font-black uppercase text-center mb-20 tracking-tighter">
          Dagens <span className="text-amber-500">Meny</span>
        </h2>
        
        <div className="space-y-16">
          {items.map((item, idx) => (
            <div key={idx} className="group relative flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-900 pb-8 hover:border-amber-500/50 transition-colors">
              <div className="max-w-xl">
                <span className="text-amber-500 font-black text-sm uppercase tracking-widest mb-2 block">Menu Item #0{idx + 1}</span>
                <h3 className="text-3xl md:text-4xl font-black uppercase mb-4 group-hover:text-amber-500 transition-colors">{item.name}</h3>
                <p className="text-zinc-400 leading-relaxed italic">{item.desc}</p>
              </div>
              <div className="mt-4 md:mt-0">
                <span className="text-2xl font-black text-amber-500">{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 border-2 border-dashed border-amber-500/30 rounded-3xl text-center">
          <p className="text-zinc-400 font-bold uppercase tracking-widest text-sm">Inkluderar alltid handskuren pommes & tryffeldipp</p>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
