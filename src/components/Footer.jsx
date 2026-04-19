import React, { useRef } from 'react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Footer = () => {
  const footerRef = useRef();

  useGSAP(() => {
    gsap.from('.footer-fade', {
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 90%'
      },
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out'
    });
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="bg-brand-snap bg-[#07101C] text-brand-snow pt-24 pb-12 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="footer-fade xl:col-span-1">
            <h2 className="text-2xl font-display font-black mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-brand-green rounded-bl-xl rounded-tr-xl inline-block"></span>
              Kkaagadamh.
            </h2>
            <p className="text-brand-snow/50 font-body mb-6 text-sm">
              Precision engineered paper cup raw materials and blanks, scaled for multi-national chains and independent distributors alike.
            </p>
            <div className="text-brand-snow/40 text-xs uppercase tracking-widest font-bold">
              GST: 27AABCK1234D1Z5
            </div>
          </div>

          {/* Links */}
          <div className="footer-fade">
            <h4 className="font-bold mb-6 text-lg tracking-wide">Products</h4>
            <ul className="space-y-4 text-brand-snow/60 font-medium">
              <li><a href="#" className="hover:text-brand-kraft transition-colors">140-150 GSM Blanks</a></li>
              <li><a href="#" className="hover:text-brand-kraft transition-colors">200-300 GSM Premium</a></li>
              <li><a href="#" className="hover:text-brand-kraft transition-colors">PE Coated Bottom Rolls</a></li>
              <li><a href="#" className="hover:text-brand-kraft transition-colors">Biodegradable Range</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-fade">
            <h4 className="font-bold mb-6 text-lg tracking-wide">Contact Us</h4>
            <ul className="space-y-4 text-brand-snow/60 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <span>Sector 5, Industrial Area<br/>Navi Mumbai, MH 400705</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-green shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-green shrink-0" />
                <span>sales@kkaagadamh.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="footer-fade">
            <h4 className="font-bold mb-6 text-lg tracking-wide">Ready for Bulk?</h4>
            <p className="text-brand-snow/60 mb-4 text-sm">Get real-time pricing for wholesale orders delivered straight to your port.</p>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center justify-between w-full bg-brand-green/20 hover:bg-brand-green border border-brand-green px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer"
            >
              <span className="font-bold text-sm tracking-wide group-hover:text-brand-snow">Chat on WhatsApp</span>
              <Send className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>

        <div className="footer-fade border-t border-brand-snow/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-snow/40 font-medium">
          <p>&copy; {new Date().getFullYear()} Kkaagadamh Manufacturing. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-snow transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-snow transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
