import React, { useEffect, useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Contact = () => {
  const containerRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    volume: '',
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.contact-header', {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
    .from('.contact-info-block', {
      x: -30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out'
    }, "-=0.6")
    .from('.contact-form-wrapper', {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'back.out(1)'
    }, "-=1.2")
    .from('.form-element', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out'
    }, "-=0.6");
  }, { scope: containerRef });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Example button pop
    gsap.to('.submit-btn', { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });
    alert('Thank you! Our B2B sales team will contact you within 24 hours.');
  };

  return (
    <main ref={containerRef} className="pt-32 pb-24 bg-brand-snow text-brand-navy min-h-screen overflow-hidden">
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Info Section */}
          <div className="w-full lg:w-1/2">
            <h1 className="contact-header text-5xl md:text-7xl font-display font-extrabold text-brand-navy mb-8">
              Let's talk <span className="text-brand-green relative inline-block">
                scale.
                <span className="absolute bottom-0 left-0 w-full h-2 bg-brand-green/20 rounded-full"></span>
              </span>
            </h1>
            <p className="contact-header text-xl text-brand-navy/70 max-w-lg mb-16 font-body leading-relaxed">
              Whether you need 1 million or 10 million blanks a month, input your requirements below. Our logistics team will model a precise quote directly to your facility.
            </p>

            <div className="space-y-10">
              <div className="contact-info-block group flex items-start gap-6 cursor-default">
                <div className="w-16 h-16 bg-white border border-brand-navy/5 shadow-sm rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-navy transition-colors duration-500">
                  <Mail className="w-7 h-7 text-brand-green transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-display text-brand-navy mb-1 group-hover:text-brand-green transition-colors">Email Sales</h4>
                  <p className="text-brand-navy/60 font-body text-lg">sales@kkaagadamh.com</p>
                </div>
              </div>
              
               <div className="contact-info-block group flex items-start gap-6 cursor-default">
                <div className="w-16 h-16 bg-white border border-brand-navy/5 shadow-sm rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-navy transition-colors duration-500">
                  <Phone className="w-7 h-7 text-brand-green transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-display text-brand-navy mb-1 group-hover:text-brand-green transition-colors">Direct Line</h4>
                  <p className="text-brand-navy/60 font-body text-lg">+91 98765 43210</p>
                </div>
              </div>

               <div className="contact-info-block group flex items-start gap-6 cursor-default">
                <div className="w-16 h-16 bg-white border border-brand-navy/5 shadow-sm rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-navy transition-colors duration-500">
                  <MapPin className="w-7 h-7 text-brand-green transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-display text-brand-navy mb-1 group-hover:text-brand-green transition-colors">Headquarters</h4>
                  <p className="text-brand-navy/60 font-body text-lg leading-relaxed">Sector 5, Industrial Area<br/>Navi Mumbai, MH 400705</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="w-full lg:w-1/2">
            <div className="contact-form-wrapper bg-white p-10 md:p-14 rounded-[2.5rem] shadow-[0_30px_60px_rgba(11,25,44,0.06)] border border-brand-navy/5 relative overflow-hidden">
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-kraft/20 rounded-full blur-3xl text-brand-navy"></div>

              <h3 className="form-element text-3xl font-display font-bold mb-8 relative z-10">Request Bulk Pricing</h3>
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-element space-y-2">
                    <label className="text-sm font-bold text-brand-navy/70 uppercase tracking-widest text-[10px]">Full Name *</label>
                    <input required name="name" onChange={handleChange} type="text" className="w-full bg-brand-snow px-5 py-4 rounded-xl border border-transparent focus:bg-white focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition-all font-body outline-none" placeholder="John Doe" />
                  </div>
                  <div className="form-element space-y-2">
                    <label className="text-sm font-bold text-brand-navy/70 uppercase tracking-widest text-[10px]">Company Name *</label>
                    <input required name="company" onChange={handleChange} type="text" className="w-full bg-brand-snow px-5 py-4 rounded-xl border border-transparent focus:bg-white focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition-all font-body outline-none" placeholder="Acme Corp" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-element space-y-2">
                    <label className="text-sm font-bold text-brand-navy/70 uppercase tracking-widest text-[10px]">Work Email *</label>
                    <input required name="email" onChange={handleChange} type="email" className="w-full bg-brand-snow px-5 py-4 rounded-xl border border-transparent focus:bg-white focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition-all font-body outline-none" placeholder="john@acme.com" />
                  </div>
                  <div className="form-element space-y-2">
                    <label className="text-sm font-bold text-brand-navy/70 uppercase tracking-widest text-[10px]">Expected Monthly Volume</label>
                    <select name="volume" onChange={handleChange} className="w-full bg-brand-snow px-5 py-4 rounded-xl border border-transparent focus:bg-white focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition-all font-body appearance-none cursor-pointer">
                      <option value="">Select volume...</option>
                      <option value="100k-500k">100k - 500k Blanks</option>
                      <option value="500k-1M">500k - 1M Blanks</option>
                      <option value="1M+">1 Million+ Blanks</option>
                      <option value="bottom-rolls">Bottom Rolls (Tons)</option>
                    </select>
                  </div>
                </div>

                <div className="form-element space-y-2">
                  <label className="text-sm font-bold text-brand-navy/70 uppercase tracking-widest text-[10px]">Requirements & Specs</label>
                  <textarea required name="message" onChange={handleChange} rows="4" className="w-full bg-brand-snow px-5 py-4 rounded-xl border border-transparent focus:bg-white focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition-all font-body resize-none outline-none" placeholder="Provide GSM, coating requirements, and target destination..."></textarea>
                </div>

                <button type="submit" className="form-element submit-btn w-full bg-brand-green hover:bg-brand-navy text-brand-snow py-5 rounded-xl font-bold text-lg transition-all duration-500 flex items-center justify-center gap-3 mt-6 group shadow-lg hover:shadow-2xl">
                  <span>Submit Secure Request</span>
                  <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default Contact;
