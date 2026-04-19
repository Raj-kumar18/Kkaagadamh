import React, { useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import CounterStat from '../components/ui/CounterStat';

const SustainabilityPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const data = [
    { name: 'PE Coating', value: 85, fill: '#8A8A8A' },
    { name: 'PLA Coating', value: 45, fill: '#D4A843' },
    { name: 'Aqueous Barrier', value: 10, fill: '#00E5B0' },
  ];

  return (
    <main className="min-h-screen bg-[var(--color-obsidian)] pt-32 pb-24 border-t border-[var(--color-smoke)]">
      
      {/* Hero */}
      <section className="text-center px-6 max-w-5xl mx-auto mb-32">
        <h1 className="text-5xl md:text-7xl font-display font-extrabold text-[var(--color-white-off)] mb-8">
          The Future of <span className="text-[var(--color-phosphor)]">Sustainable Packaging.</span>
        </h1>
        <p className="text-[var(--color-grey-mid)] font-body text-xl max-w-2xl mx-auto leading-relaxed">
           Transitioning to fully repulpable and biodegradable cups isn't just an ecological imperative; it is our standard protocol.
        </p>
      </section>

      {/* Impact Counters */}
      <section className="bg-[var(--color-carbon)] py-20 border-y border-[var(--color-smoke)] mb-32">
        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 divide-y md:divide-y-0 md:divide-x divide-[var(--color-smoke)]">
          <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
             <CounterStat value={24000} label="Plastic Tons Replaced" suffix="+" />
          </div>
          <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
             <div className="text-[48px] md:text-[80px] text-mono-copper leading-tight text-[var(--color-phosphor)] tracking-tight">100%</div>
             <div className="text-[var(--color-grey-mid)] uppercase tracking-[0.12em] font-body font-medium text-sm mt-1">FSC Certified Pulp</div>
          </div>
          <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
             <CounterStat value={2} label="CO₂ Offset (kg / 1k blanks)" />
          </div>
        </div>
      </section>

      {/* Chart Section */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
         <div>
            <h2 className="text-4xl font-display font-bold text-[var(--color-white-off)] mb-6">Carbon Footprint Analysis</h2>
            <p className="text-[var(--color-grey-mid)] font-body text-lg mb-8">
              Aqueous Barrier coatings represent a 88% reduction in total life-cycle carbon emissions compared to standard Polyethylene lining, whilst retaining absolute thermal structural integrity.
            </p>
            <button className="px-6 py-3 border border-[var(--color-phosphor)] text-[var(--color-phosphor)] rounded hover:bg-[var(--color-phosphor-dim)] transition-colors font-mono uppercase text-xs tracking-widest">
              Download Full LCA Report [PDF]
            </button>
         </div>

         <div className="h-[400px] w-full bg-[var(--color-carbon)] p-8 rounded-2xl border border-[var(--color-smoke)]">
            <h3 className="text-[var(--color-white-off)] font-mono text-xs uppercase tracking-widest mb-8 text-center text-[var(--color-grey-mid)]">Relative Carbon Cost (g/unit)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#8A8A8A" tick={{ fill: '#8A8A8A', fontSize: 12, fontFamily: 'DM Mono' }} />
                <YAxis stroke="#8A8A8A" tick={{ fill: '#8A8A8A', fontSize: 12, fontFamily: 'DM Mono' }} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#141414', border: '1px solid #2A2A2A', color: 'white', fontFamily: 'DM Mono' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
         </div>
      </section>

    </main>
  );
};

export default SustainabilityPage;
