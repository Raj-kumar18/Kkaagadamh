import { MapPin } from 'lucide-react';
import React from 'react';

const LinkedinIcon = ({ size = 24, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const InstagramIcon = ({ size = 24, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const YoutubeIcon = ({ size = 24, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);

const Footer = () => {
  return (
    <footer className="bg-[var(--color-obsidian)] border-t-[1px] border-[var(--color-smoke)] relative text-[var(--color-white-off)] pt-20 pb-8 overflow-hidden">
      {/* 1px Gradient Top Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-[var(--color-copper-hot)] via-[var(--color-phosphor)] to-transparent"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full border-2 border-[var(--color-copper-hot)] flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full mx-auto" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-[var(--color-white-off)] uppercase">Kkaagadamh</span>
            </div>
            <p className="text-[var(--color-grey-mid)] font-body text-lg mb-8 max-w-sm">
              Industrial-scale supplier of paper cup blanks, PE-coated rolls, and sustainable raw materials.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-smoke)] flex items-center justify-center hover:border-[var(--color-copper-hot)] hover:text-[var(--color-copper-hot)] transition-colors"><LinkedinIcon size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-smoke)] flex items-center justify-center hover:border-[var(--color-copper-hot)] hover:text-[var(--color-copper-hot)] transition-colors"><InstagramIcon size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-smoke)] flex items-center justify-center hover:border-[var(--color-copper-hot)] hover:text-[var(--color-copper-hot)] transition-colors"><YoutubeIcon size={18} /></a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col">
            <h4 className="font-mono text-[var(--color-grey-mid)] uppercase tracking-widest text-sm mb-6">Company & Legal</h4>
            <div className="flex flex-col gap-4 text-[var(--color-white-off)] font-body font-medium">
              <a href="/products" className="hover:text-[var(--color-copper-hot)] transition-colors">Raw Material Portfolio</a>
              <a href="/factory" className="hover:text-[var(--color-copper-hot)] transition-colors">Virtual Factory Tour</a>
              <a href="/sustainability" className="hover:text-[var(--color-copper-hot)] transition-colors">Sustainability Reports</a>
              <a href="/contact" className="hover:text-[var(--color-copper-hot)] transition-colors">Bulk Volume Orders</a>
            </div>
            
            <div className="mt-8 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-grey-mid)] text-xs font-mono uppercase">GST:</span>
                <span className="text-[var(--color-phosphor)] text-sm font-mono">09XXXXX1234X1ZX</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-grey-mid)] text-xs font-mono uppercase">FSSAI:</span>
                <span className="text-[var(--color-white-off)] text-sm font-mono">11521000000000</span>
              </div>
            </div>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col">
            <h4 className="font-mono text-[var(--color-grey-mid)] uppercase tracking-widest text-sm mb-6">Headquarters</h4>
            <div className="flex items-start gap-4 mb-8">
              <MapPin size={24} className="text-[var(--color-copper-hot)] shrink-0 mt-1" />
              <p className="text-[var(--color-white-off)] font-body leading-relaxed max-w-xs">
                Kkaagadamh Manufacturing Unit,<br/>Sector 5, Industrial Area,<br/>Navi Mumbai, MH 400705<br/>India
              </p>
            </div>
            
            <button className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-[#141414] border border-[var(--color-phosphor)] text-[var(--color-phosphor)] rounded-xl hover:bg-[var(--color-phosphor-dim)] font-bold transition-colors group relative overflow-hidden">
              <span className="absolute w-full h-full rounded-xl inset-0 border-[3px] border-[var(--color-phosphor)] opacity-0 group-hover:animate-pulse-ring"></span>
              <span className="relative z-10 block w-2 h-2 rounded-full bg-[var(--color-phosphor)] animate-pulse"></span>
              <span className="relative z-10 text-sm tracking-wide">WhatsApp Direct Logisitcs</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--color-smoke)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-body text-[var(--color-grey-mid)]">
          <p>© 2025 Kkaagadamh Manufacturing. All rights reserved.</p>
          <div className="flex items-center gap-2">
             <span>Made in India</span>
             <span className="text-[14px]">🇮🇳</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[var(--color-white-off)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-white-off)] transition-colors">Terms of Spec</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
