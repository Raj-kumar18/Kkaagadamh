import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const formSchema = z.object({
  companyType: z.string().min(1, 'Required'),
  productInterest: z.array(z.string()).min(1, 'Select at least one'),
  volume: z.string().min(1, 'Required'),
  name: z.string().min(2, 'Name too short'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Invalid phone number'),
  city: z.string().min(2, 'Required')
});

const ContactPage = () => {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const { register, handleSubmit, watch, formState: { errors }, trigger } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { companyType: '', productInterest: [], volume: '', name: '', email: '', phone: '', city: '' }
  });

  const formData = watch();

  const nextStep = async () => {
    let fieldsToValidate = [];
    if (step === 1) fieldsToValidate = ['companyType'];
    if (step === 2) fieldsToValidate = ['productInterest', 'volume'];
    if (step === 3) fieldsToValidate = ['name', 'email', 'phone', 'city'];
    
    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) setStep(prev => prev + 1);
  };

  const onSubmit = (data) => {
    console.log("Form Data Submitted:", data);
    setIsSuccess(true);
  };

  return (
    <main className="min-h-[100dvh] flex flex-col md:flex-row bg-[var(--color-obsidian)]">
      
      {/* Left Cover */}
      <div className="w-full md:w-1/2 bg-[var(--color-obsidian)] border-r border-[var(--color-smoke)] pt-32 p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-[var(--color-copper-hot)] to-transparent"></div>
        
        <div>
          <h1 className="text-5xl md:text-6xl font-display font-extrabold text-[var(--color-white-off)] mb-6">
            Directly to <br/><span className="text-[var(--color-copper-hot)]">Enterprise Sales.</span>
          </h1>
          <p className="text-[var(--color-grey-mid)] font-body text-xl max-w-sm mb-12">
            No middle men. Configure your exact bulk logistical requirements directly into our production system.
          </p>
          
          <div className="space-y-6">
             <div className="flex items-center gap-4 text-[var(--color-white-off)]">
               <Mail className="text-[var(--color-phosphor)]" /> sales@kkaagadamh.com
             </div>
             <div className="flex items-center gap-4 text-[var(--color-white-off)]">
               <Phone className="text-[var(--color-phosphor)]" /> +91 98765 43210
             </div>
             <div className="flex items-start gap-4 text-[var(--color-white-off)]">
               <MapPin className="text-[var(--color-phosphor)] mt-1" /> Sector 5, Industrial Area<br/>Navi Mumbai, MH 400705
             </div>
          </div>
        </div>

        <button className="flex items-center justify-center gap-3 w-max mt-16 px-6 py-4 bg-[#141414] border border-[var(--color-phosphor)] text-[var(--color-phosphor)] rounded-xl hover:bg-[var(--color-phosphor-dim)] font-bold transition-colors">
          <span className="block w-2 h-2 rounded-full bg-[var(--color-phosphor)] animate-pulse"></span> Redirect to WhatsApp
        </button>
      </div>

      {/* Right Form */}
      <div className="w-full md:w-1/2 bg-[var(--color-carbon)] pt-32 p-12 flex items-center justify-center relative">
        <div className="w-full max-w-lg">
          
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Step indicator */}
                <div className="flex gap-2 mb-12">
                  {[1, 2, 3, 4].map(num => (
                    <div key={num} className={`h-1 flex-1 rounded-full bg-[var(--color-smoke)] overflow-hidden`}>
                      <motion.div 
                         initial={{ scaleX: 0 }} 
                         animate={{ scaleX: step >= num ? 1 : 0 }} 
                         className="w-full h-full bg-[var(--color-copper-hot)] origin-left transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                   
                   {/* Step 1 */}
                   {step === 1 && (
                     <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                        <h2 className="text-3xl font-display font-bold text-[var(--color-white-off)] mb-8">What describes your company best?</h2>
                        <div className="grid grid-cols-2 gap-4">
                          {['Wholesaler', 'Cafe Chain', 'Packaging OEM', 'Export/Importer'].map(type => (
                            <label key={type} className={`cursor-pointer border p-6 rounded-xl text-center font-bold text-sm transition-colors ${formData.companyType === type ? 'bg-[var(--color-copper-hot)] border-[var(--color-copper-hot)] text-[var(--color-white-off)]' : 'bg-[var(--color-obsidian)] border-[var(--color-smoke)] text-[var(--color-white-off)] hover:border-[var(--color-grey-mid)]'}`}>
                               <input type="radio" value={type} {...register('companyType')} className="hidden" />
                               {type}
                            </label>
                          ))}
                        </div>
                        {errors.companyType && <p className="text-red-500 mt-2 text-xs font-mono">{errors.companyType.message}</p>}
                        <button type="button" onClick={nextStep} className="mt-12 w-full py-4 bg-[var(--color-white-off)] hover:bg-[var(--color-grey-mid)] text-[var(--color-carbon)] font-bold rounded cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.05)] active:scale-95">Continue →</button>
                     </motion.div>
                   )}

                   {/* Step 2 */}
                   {step === 2 && (
                     <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                        <h2 className="text-3xl font-display font-bold text-[var(--color-white-off)] mb-8">Volume Requirements</h2>
                        
                        <label className="block mb-4 text-sm font-mono text-[var(--color-grey-mid)]">Product Interest</label>
                        <div className="grid grid-cols-2 gap-4 mb-8">
                          {['Cup Blanks', 'Bottom Rolls', 'PE Rolls', 'Custom Size'].map(prod => (
                            <label key={prod} className={`cursor-pointer border p-4 rounded-xl text-center font-bold text-sm transition-colors ${formData.productInterest.includes(prod) ? 'bg-[var(--color-copper-hot)] border-[var(--color-copper-hot)] text-[var(--color-white-off)]' : 'bg-[var(--color-obsidian)] border-[var(--color-smoke)] text-[var(--color-white-off)]'}`}>
                               <input type="checkbox" value={prod} {...register('productInterest')} className="hidden" />
                               {prod}
                            </label>
                          ))}
                        </div>
                        
                        <label className="block mb-4 text-sm font-mono text-[var(--color-grey-mid)]">Expected Monthly Volume</label>
                        <select {...register('volume')} className="w-full bg-[var(--color-obsidian)] border border-[var(--color-smoke)] text-[var(--color-white-off)] p-4 rounded-xl outline-none focus:border-[var(--color-copper-hot)] mb-4">
                          <option value="">Select Volume...</option>
                          <option value="500kg">~500 kg (MOQ)</option>
                          <option value="1000kg">1,000 - 5,000 kg</option>
                          <option value="10000kg">10,000+ kg</option>
                        </select>
                        
                        <button type="button" onClick={nextStep} className="mt-8 w-full py-4 bg-[var(--color-white-off)] hover:bg-[var(--color-grey-mid)] text-[var(--color-carbon)] font-bold rounded cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.05)] active:scale-95">Continue →</button>
                     </motion.div>
                   )}

                   {/* Step 3 */}
                   {step === 3 && (
                     <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                        <h2 className="text-3xl font-display font-bold text-[var(--color-white-off)] mb-8">Contact & Dispatch Info</h2>
                        <div className="space-y-4">
                          <input type="text" placeholder="Full Name" {...register('name')} className="w-full bg-[var(--color-obsidian)] border border-[var(--color-smoke)] text-[var(--color-white-off)] p-4 rounded-xl outline-none focus:border-[var(--color-copper-hot)]" />
                          <input type="email" placeholder="Work Email" {...register('email')} className="w-full bg-[var(--color-obsidian)] border border-[var(--color-smoke)] text-[var(--color-white-off)] p-4 rounded-xl outline-none focus:border-[var(--color-copper-hot)]" />
                          <input type="tel" placeholder="Phone Number" {...register('phone')} className="w-full bg-[var(--color-obsidian)] border border-[var(--color-smoke)] text-[var(--color-white-off)] p-4 rounded-xl outline-none focus:border-[var(--color-copper-hot)]" />
                          <input type="text" placeholder="City / Port" {...register('city')} className="w-full bg-[var(--color-obsidian)] border border-[var(--color-smoke)] text-[var(--color-white-off)] p-4 rounded-xl outline-none focus:border-[var(--color-copper-hot)]" />
                        </div>
                        <button type="button" onClick={nextStep} className="mt-8 w-full py-4 bg-[var(--color-white-off)] hover:bg-[var(--color-grey-mid)] text-[var(--color-carbon)] font-bold rounded cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.05)] active:scale-95">Review →</button>
                     </motion.div>
                   )}

                   {/* Step 4 */}
                   {step === 4 && (
                     <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                        <h2 className="text-3xl font-display font-bold text-[var(--color-white-off)] mb-8">Quote Summary</h2>
                        <div className="bg-[var(--color-obsidian)] border border-[var(--color-smoke)] rounded-2xl p-6 font-mono text-sm space-y-4 mb-8">
                           <div className="flex justify-between"><span className="text-[var(--color-grey-mid)]">Company:</span> <span className="text-[var(--color-white-off)]">{formData.companyType}</span></div>
                           <div className="flex justify-between"><span className="text-[var(--color-grey-mid)]">Interest:</span> <span className="text-[var(--color-copper-hot)]">{formData.productInterest.join(', ')}</span></div>
                           <div className="flex justify-between"><span className="text-[var(--color-grey-mid)]">Volume:</span> <span className="text-[var(--color-white-off)]">{formData.volume}</span></div>
                           <div className="flex justify-between"><span className="text-[var(--color-grey-mid)]">Dispatch:</span> <span className="text-[var(--color-phosphor)]">{formData.city}</span></div>
                        </div>
                        <button type="submit" className="w-full py-4 bg-[var(--color-copper-hot)] hover:bg-[var(--color-copper-mid)] text-[var(--color-white-off)] font-bold rounded shadow-xl hover:shadow-[0_0_20px_rgba(196,80,10,0.3)] transition-all">Submit Request For Quote</button>
                     </motion.div>
                   )}
                </form>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
                 <div className="w-24 h-24 bg-[var(--color-phosphor)] rounded-full text-[var(--color-white-off)] flex items-center justify-center mx-auto mb-8 animate-pulse-ring">
                    ✓
                 </div>
                 <h2 className="text-3xl font-display font-bold text-[var(--color-white-off)] mb-4">Request Received.</h2>
                 <p className="text-[var(--color-grey-mid)] font-body text-lg max-w-sm mx-auto">
                   Our logistics team is processing your requirements. A senior sales representative will contact {formData.phone} directly within 24 hours.
                 </p>
                 <button onClick={() => window.location.href='/'} className="mt-8 text-[var(--color-copper-hot)] hover:text-[var(--color-copper-mid)] font-mono underline text-sm uppercase">Return to Homepage</button>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
