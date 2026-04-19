import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Inline pricing logic (no external store needed) ─── */
const BASE_PRICE = { 140: 88, 150: 92, 170: 98, 210: 108, 250: 118, 350: 132 };
const COATING_MULT = { 'Single PE': 1.0, 'Double PE': 1.08, 'Aqueous Barrier': 1.12 };
const ZONE_FREIGHT = { North: 0, South: 4, East: 5, West: 3, Export: 18 };
const QUANTITY_DISCOUNT = (qty) => {
  if (qty >= 25000) return 0.87;
  if (qty >= 10000) return 0.91;
  if (qty >= 5000) return 0.94;
  if (qty >= 2000) return 0.97;
  return 1.0;
};
const ETA = { North: '48–72 hrs', South: '72–96 hrs', East: '72–96 hrs', West: '48–72 hrs', Export: '7–10 days' };

const calculateEstimate = ({ gsm, quantity, coating, zone }) => {
  if (!gsm || !coating || !zone) return null;
  const base = BASE_PRICE[gsm];
  const discount = QUANTITY_DISCOUNT(quantity);
  const coat = COATING_MULT[coating];
  const freight = ZONE_FREIGHT[zone];
  const pricePerKg = parseFloat((base * discount * coat + freight).toFixed(2));
  const totalCost = Math.round(pricePerKg * quantity);
  const gst = Math.round(totalCost * 0.18);
  return { pricePerKg, totalCost, gst, eta: ETA[zone] };
};

/* ─── Step indicator ─── */
const StepDot = ({ num, label, active, done }) => (
  <div className="flex flex-col items-center gap-1">
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all duration-300"
      style={{
        background: done ? '#E8650A' : active ? 'rgba(232,101,10,0.2)' : '#1C1C1C',
        border: `1px solid ${done || active ? '#E8650A' : '#2A2A2A'}`,
        color: done ? '#fff' : active ? '#E8650A' : '#4A4A4A',
      }}
    >
      {done ? '✓' : num}
    </div>
    <span
      className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider hidden sm:block"
      style={{ color: active || done ? '#E8650A' : '#4A4A4A' }}
    >
      {label}
    </span>
  </div>
);

const StepLine = ({ done }) => (
  <div className="flex-1 h-[1px] mb-4 sm:mb-6 transition-all duration-500" style={{ background: done ? '#E8650A' : '#2A2A2A' }} />
);

/* ─── Section ─── */
const BulkCalculator = () => {
  const [gsm, setGsm] = useState(null);
  const [quantity, setQuantity] = useState(5000);
  const [coating, setCoating] = useState(null);
  const [zone, setZone] = useState('');
  const [revealed, setRevealed] = useState(false);

  const activeStep = !gsm ? 1 : !coating ? 3 : !zone ? 4 : 4;
  const estimate = revealed ? calculateEstimate({ gsm, quantity, coating, zone }) : null;

  const handleZoneChange = (val) => {
    setZone(val);
    if (gsm && coating && val) setRevealed(true);
  };

  const waLink = () => {
    const msg = encodeURIComponent(
      `Hi Kkaagadamh! I'd like to lock a price for:\n• GSM: ${gsm}\n• Quantity: ${quantity.toLocaleString()} kg\n• Coating: ${coating}\n• Zone: ${zone}\n• Estimate: ₹${estimate?.totalCost?.toLocaleString()}`
    );
    window.open(`https://wa.me/919999999999?text=${msg}`, '_blank');
  };

  return (
    <section
      id="calculator"
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
      style={{ background: '#141414' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute -top-1/4 -right-1/4 w-3/4 h-3/4 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232,101,10,0.07) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,229,176,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5 text-xs font-mono uppercase tracking-widest"
            style={{ background: 'rgba(232,101,10,0.08)', border: '1px solid rgba(232,101,10,0.25)', color: '#E8650A' }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#E8650A' }} />
            Instant Bulk Pricing
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold leading-tight tracking-tight mb-4"
            style={{ color: '#F0EDE8', fontSize: 'clamp(28px, 5vw, 56px)' }}
          >
            Bulk Order Calculator
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body max-w-lg mx-auto"
            style={{ color: '#8A8A8A', fontSize: 'clamp(14px, 1.6vw, 17px)' }}
          >
            Configure your exact specifications and get a live price estimate in seconds. No calls needed.
          </motion.p>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto rounded-2xl sm:rounded-3xl overflow-hidden"
          style={{
            maxWidth: 780,
            background: '#1C1C1C',
            border: '1px solid #2A2A2A',
            boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
          }}
        >
          {/* Step progress bar */}
          <div
            className="px-5 sm:px-8 pt-6 pb-4 flex items-center gap-2"
            style={{ borderBottom: '1px solid #2A2A2A', background: '#141414' }}
          >
            <StepDot num={1} label="GSM" active={activeStep === 1} done={!!gsm} />
            <StepLine done={!!gsm} />
            <StepDot num={2} label="Volume" active={activeStep === 2} done={!!gsm} />
            <StepLine done={!!coating} />
            <StepDot num={3} label="Coating" active={activeStep === 3} done={!!coating} />
            <StepLine done={!!zone} />
            <StepDot num={4} label="Zone" active={activeStep === 4} done={!!zone} />
          </div>

          <div className="p-5 sm:p-8 lg:p-10 flex flex-col gap-8 sm:gap-10">

            {/* ── Step 1: GSM ── */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0"
                  style={{ background: 'rgba(232,101,10,0.15)', color: '#E8650A', border: '1px solid rgba(232,101,10,0.3)' }}
                >1</span>
                <h3 className="font-display font-bold text-base sm:text-lg" style={{ color: '#F0EDE8' }}>
                  Select GSM Weight
                </h3>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
                {[140, 150, 170, 210, 250, 350].map((val) => (
                  <button
                    key={val}
                    onClick={() => { setGsm(val); setRevealed(false); }}
                    className="py-3 sm:py-3.5 rounded-xl font-mono text-sm sm:text-base font-bold transition-all duration-250 border"
                    style={
                      gsm === val
                        ? {
                          background: '#E8650A',
                          borderColor: '#E8650A',
                          color: '#fff',
                          boxShadow: '0 0 22px rgba(232,101,10,0.45)',
                          transform: 'translateY(-2px)',
                        }
                        : {
                          background: '#141414',
                          borderColor: '#2A2A2A',
                          color: '#4A4A4A',
                        }
                    }
                    onMouseEnter={(e) => gsm !== val && (e.currentTarget.style.borderColor = 'rgba(232,101,10,0.5)')}
                    onMouseLeave={(e) => gsm !== val && (e.currentTarget.style.borderColor = '#2A2A2A')}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] font-mono" style={{ color: '#4A4A4A' }}>
                GSM = grams per square meter · higher = thicker & more rigid
              </p>
            </div>

            {/* ── Step 2: Quantity ── */}
            <div>
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0"
                    style={{ background: 'rgba(232,101,10,0.15)', color: '#E8650A', border: '1px solid rgba(232,101,10,0.3)' }}
                  >2</span>
                  <h3 className="font-display font-bold text-base sm:text-lg" style={{ color: '#F0EDE8' }}>
                    Volume Required
                  </h3>
                </div>
                <div
                  className="px-4 py-1.5 rounded-full font-mono font-bold text-sm sm:text-base"
                  style={{ background: 'rgba(232,101,10,0.1)', color: '#E8650A', border: '1px solid rgba(232,101,10,0.2)' }}
                >
                  {quantity.toLocaleString()} kg
                </div>
              </div>

              {/* Slider */}
              <div className="relative">
                <style>{`
                  .calc-slider { -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 9999px; outline: none; cursor: pointer; }
                  .calc-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: #E8650A; box-shadow: 0 0 12px rgba(232,101,10,0.5); cursor: pointer; border: 2px solid #fff; transition: transform 0.15s; }
                  .calc-slider::-webkit-slider-thumb:hover { transform: scale(1.2); }
                  .calc-slider::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #E8650A; cursor: pointer; border: 2px solid #fff; }
                `}</style>
                <input
                  type="range"
                  min="500" max="50000" step="500"
                  value={quantity}
                  onChange={(e) => { setQuantity(Number(e.target.value)); setRevealed(false); }}
                  className="calc-slider"
                  style={{
                    background: `linear-gradient(to right, #E8650A ${((quantity - 500) / 49500) * 100}%, #2A2A2A ${((quantity - 500) / 49500) * 100}%)`,
                  }}
                />
              </div>

              {/* Milestone markers */}
              <div className="grid grid-cols-4 sm:grid-cols-5 mt-3 gap-1">
                {[
                  { label: '500 kg', val: 500, note: 'MOQ' },
                  { label: '5K kg', val: 5000, note: '3% off' },
                  { label: '10K kg', val: 10000, note: '6% off' },
                  { label: '25K kg', val: 25000, note: '9% off' },
                  { label: '50K+', val: 50000, note: 'Best rate', hidden: true },
                ].map(({ label, val, note, hidden }) => (
                  <button
                    key={val}
                    onClick={() => { setQuantity(val); setRevealed(false); }}
                    className={`flex flex-col items-center py-2 rounded-lg transition-all duration-200 ${hidden ? 'hidden sm:flex' : ''}`}
                    style={{
                      background: quantity === val ? 'rgba(232,101,10,0.1)' : 'transparent',
                      border: `1px solid ${quantity === val ? 'rgba(232,101,10,0.3)' : '#2A2A2A'}`,
                    }}
                  >
                    <span className="font-mono text-[10px] sm:text-xs font-bold" style={{ color: quantity === val ? '#E8650A' : '#8A8A8A' }}>{label}</span>
                    <span className="font-mono text-[9px]" style={{ color: '#4A4A4A' }}>{note}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Step 3: Coating ── */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0"
                  style={{ background: 'rgba(232,101,10,0.15)', color: '#E8650A', border: '1px solid rgba(232,101,10,0.3)' }}
                >3</span>
                <h3 className="font-display font-bold text-base sm:text-lg" style={{ color: '#F0EDE8' }}>
                  Coating Type
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { val: 'Single PE', note: 'Standard · most common', eco: false },
                  { val: 'Double PE', note: 'Hot fill · premium seal', eco: false },
                  { val: 'Aqueous Barrier', note: 'Eco-friendly · plastic-free', eco: true },
                ].map(({ val, note, eco }) => (
                  <button
                    key={val}
                    onClick={() => { setCoating(val); setRevealed(false); }}
                    className="flex flex-col items-start p-4 rounded-xl text-left transition-all duration-250 border"
                    style={
                      coating === val
                        ? {
                          background: eco ? 'rgba(0,229,176,0.08)' : 'rgba(232,101,10,0.08)',
                          borderColor: eco ? '#00E5B0' : '#E8650A',
                          transform: 'translateY(-2px)',
                        }
                        : { background: '#141414', borderColor: '#2A2A2A' }
                    }
                    onMouseEnter={(e) => coating !== val && (e.currentTarget.style.borderColor = 'rgba(232,101,10,0.4)')}
                    onMouseLeave={(e) => coating !== val && (e.currentTarget.style.borderColor = '#2A2A2A')}
                  >
                    <div className="flex items-center justify-between w-full mb-1.5">
                      <span
                        className="font-display font-bold text-sm sm:text-base"
                        style={{ color: coating === val ? (eco ? '#00E5B0' : '#E8650A') : '#F0EDE8' }}
                      >
                        {val}
                      </span>
                      {eco && (
                        <span
                          className="text-[9px] font-mono px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(0,229,176,0.1)', color: '#00E5B0', border: '1px solid rgba(0,229,176,0.2)' }}
                        >
                          ECO
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-body" style={{ color: '#4A4A4A' }}>{note}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Step 4: Zone ── */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0"
                  style={{ background: 'rgba(232,101,10,0.15)', color: '#E8650A', border: '1px solid rgba(232,101,10,0.3)' }}
                >4</span>
                <h3 className="font-display font-bold text-base sm:text-lg" style={{ color: '#F0EDE8' }}>
                  Delivery Zone
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
                {[
                  { val: 'North', flag: '🏔️', note: '48–72 hrs' },
                  { val: 'South', flag: '🌴', note: '72–96 hrs' },
                  { val: 'East', flag: '🌅', note: '72–96 hrs' },
                  { val: 'West', flag: '🌊', note: '48–72 hrs' },
                  { val: 'Export', flag: '✈️', note: '7–10 days', wide: true },
                ].map(({ val, flag, note, wide }) => (
                  <button
                    key={val}
                    onClick={() => handleZoneChange(val)}
                    className={`flex flex-col items-center py-3 sm:py-4 rounded-xl transition-all duration-250 border ${wide ? 'col-span-2 sm:col-span-1' : ''}`}
                    style={
                      zone === val
                        ? { background: 'rgba(232,101,10,0.1)', borderColor: '#E8650A', transform: 'translateY(-2px)' }
                        : { background: '#141414', borderColor: '#2A2A2A' }
                    }
                    onMouseEnter={(e) => zone !== val && (e.currentTarget.style.borderColor = 'rgba(232,101,10,0.4)')}
                    onMouseLeave={(e) => zone !== val && (e.currentTarget.style.borderColor = '#2A2A2A')}
                  >
                    <span className="text-xl mb-1">{flag}</span>
                    <span className="font-display font-bold text-xs sm:text-sm" style={{ color: zone === val ? '#E8650A' : '#F0EDE8' }}>{val}</span>
                    <span className="font-mono text-[9px] sm:text-[10px] mt-0.5" style={{ color: '#4A4A4A' }}>{note}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Output Panel ── */}
            <AnimatePresence>
              {revealed && estimate && (
                <motion.div
                  key="estimate"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl overflow-hidden"
                  style={{ border: '1px solid rgba(232,101,10,0.3)', background: '#141414' }}
                >
                  {/* Top accent */}
                  <div className="h-[2px]" style={{ background: 'linear-gradient(90deg, #E8650A, #00E5B0)' }} />

                  <div className="p-5 sm:p-7">
                    <p className="font-mono text-[10px] uppercase tracking-widest mb-5" style={{ color: '#E8650A' }}>
                      ▸ Price Estimate — {gsm} GSM · {coating} · {zone} India
                    </p>

                    {/* Stats grid */}
                    <div className="grid grid-cols-2 gap-4 sm:gap-5 mb-6">
                      {[
                        { label: 'Price / kg', value: `₹${estimate.pricePerKg}`, color: '#E8650A', size: 'text-2xl sm:text-3xl' },
                        { label: 'Dispatch ETA', value: estimate.eta, color: '#00E5B0', size: 'text-lg sm:text-xl' },
                        { label: 'Total Cost', value: `₹${estimate.totalCost.toLocaleString()}`, color: '#F0EDE8', size: 'text-xl sm:text-2xl' },
                        { label: 'GST (18%)', value: `₹${estimate.gst.toLocaleString()}`, color: '#4A4A4A', size: 'text-base sm:text-lg' },
                      ].map(({ label, value, color, size }) => (
                        <div
                          key={label}
                          className="flex flex-col gap-1 p-3 sm:p-4 rounded-xl"
                          style={{ background: '#1C1C1C', border: '1px solid #2A2A2A' }}
                        >
                          <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: '#4A4A4A' }}>{label}</span>
                          <span className={`font-mono font-bold ${size}`} style={{ color }}>{value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Disclaimer */}
                    <p className="text-[10px] font-mono mb-5" style={{ color: '#4A4A4A' }}>
                      * Estimate based on current price tiers. Final invoice may vary ±3% based on exact specs and freight confirmation.
                    </p>

                    {/* CTA */}
                    <button
                      onClick={waLink}
                      className="group relative w-full py-4 sm:py-5 rounded-xl font-display font-bold text-sm sm:text-base text-white overflow-hidden transition-all duration-300 hover:shadow-[0_16px_40px_rgba(232,101,10,0.4)] hover:scale-[1.02]"
                      style={{ background: 'linear-gradient(135deg, #E8650A, #C4500A)' }}
                    >
                      {/* shimmer */}
                      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)' }} />
                      <span className="relative z-10">Lock This Price — Talk to Sales →</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Incomplete prompt */}
            {!revealed && (
              <p className="text-center font-mono text-xs" style={{ color: '#2A2A2A' }}>
                {!gsm ? 'Select a GSM weight above to begin ↑' : !coating ? 'Choose a coating type ↑' : !zone ? 'Select a delivery zone to generate your estimate ↑' : ''}
              </p>
            )}

          </div>
        </motion.div>

        {/* Below card reassurance */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-8 sm:mt-10"
        >
          {['No commitment required', 'Response within 15 minutes', 'GST invoice guaranteed'].map((item) => (
            <span key={item} className="flex items-center gap-2 font-body text-xs sm:text-sm" style={{ color: '#4A4A4A' }}>
              <span style={{ color: '#00E5B0' }}>✓</span> {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BulkCalculator;