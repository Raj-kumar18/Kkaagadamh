import { create } from 'zustand';

export const useCalculatorStore = create((set, get) => ({
  gsm: 140,
  quantity: 1000,
  coating: 'Single PE',
  zone: 'North',
  
  setGsm: (val) => set({ gsm: val }),
  setQuantity: (val) => set({ quantity: val }),
  setCoating: (val) => set({ coating: val }),
  setZone: (val) => set({ zone: val }),

  calculateEstimate: () => {
    const state = get();
    // base pricing logic mock
    const basePrice = { 140: 105, 150: 103, 170: 100, 210: 98, 250: 95, 350: 90 }[state.gsm] || 100;
    
    // volume discount logic
    let discount = 1;
    if (state.quantity >= 5000) discount = 0.98;
    if (state.quantity >= 25000) discount = 0.95;
    if (state.quantity >= 50000) discount = 0.90;

    // coating multiplier
    let coatingMult = 1;
    if (state.coating === 'Double PE') coatingMult = 1.08;
    if (state.coating === 'Aqueous Barrier') coatingMult = 1.15;

    // zone freight mock add
    let freight = 2.5; 
    if (state.zone === 'South') freight = 4.0;
    if (state.zone === 'Export') freight = 8.5;

    const estPerKg = (basePrice * discount * coatingMult) + freight;
    const totalCost = estPerKg * state.quantity;
    const gst = totalCost * 0.18;

    return {
      pricePerKg: estPerKg.toFixed(2),
      totalCost: Math.round(totalCost),
      gst: Math.round(gst),
      eta: state.zone === 'Export' ? '14-21 Days' : '72-96 hrs'
    };
  }
}));
