import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import MagneticButton from '../ui/MagneticButton';
import { MessageCircle, Menu, X, Sun, Moon } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useThemeStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Products', path: '/products' },
    { name: 'Factory', path: '/factory' },
    { name: 'Sustainability', path: '/sustainability' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 md:px-8 px-4 ${scrolled ? 'h-[60px] bg-[#0D0D0D]/85 backdrop-blur-xl border-b border-[#2A2A2A]' : 'h-[80px] bg-transparent'}`}
    >
      <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.8 }} className="w-8 h-8 rounded-full border-2 border-[var(--color-copper-hot)] flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full mx-auto" />
          </motion.div>
          <span className="font-display font-extrabold text-xl tracking-tight text-[var(--color-white-off)] uppercase">Kkaagadamh</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link key={link.name} to={link.path} className="relative group text-sm font-body font-medium text-[var(--color-white-off)] hover:text-[var(--color-white-off)] transition-colors">
                {link.name}
                {isActive && (
                  <motion.div layoutId="underline" className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[var(--color-copper-hot)]" />
                )}
                {!isActive && (
                  <div className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[var(--color-copper-hot)] scale-x-0 origin-left transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 bg-[var(--color-carbon)] rounded-full flex items-center justify-center border border-[var(--color-smoke)] transition-colors hover:bg-[var(--color-charcoal)] text-[var(--color-grey-mid)] hover:text-[var(--color-copper-hot)]"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <div className="relative group cursor-pointer">
            <div className="w-10 h-10 bg-[var(--color-carbon)] rounded-full flex flex-col items-center justify-center border border-[var(--color-smoke)] transition-colors group-hover:bg-[var(--color-charcoal)]">
               <MessageCircle size={20} className="text-[var(--color-phosphor)]" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--color-phosphor)] rounded-full animate-pulse-ring"></div>
          </div>
          <MagneticButton onClick={() => window.location.href='/contact'} className="px-6 py-2.5 rounded-full font-body font-bold text-sm">
            Request Quote
          </MagneticButton>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[var(--color-white-off)]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-[60px] left-0 w-full h-[100dvh] bg-[var(--color-obsidian)] border-t border-[var(--color-smoke)] flex flex-col px-6 py-12 gap-8 md:hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-copper-glow),_transparent_60%)] opacity-30 pointer-events-none"></div>
          {links.map((link, i) => (
             <motion.div key={link.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
               <Link to={link.path} onClick={() => setMobileMenuOpen(false)} className="text-3xl font-display font-bold text-[var(--color-white-off)] block pb-4 border-b border-[#2a2a2a]">
                 {link.name}
               </Link>
             </motion.div>
          ))}
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
