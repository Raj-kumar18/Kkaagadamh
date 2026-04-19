import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  // Is this the home page?
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  // Determine text colors based on route and scroll state
  const getTextColor = () => {
    return 'text-[#F8FAFC]';
  };

  const getHoverColor = () => {
    return 'hover:text-[#D4A373]';
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-[#0B192C]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.05)] py-4 border-b border-[#F8FAFC]/10' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-display font-black flex items-center gap-2 group">
          <span className={`w-8 h-8 rounded-bl-xl rounded-tr-xl inline-block transition-all duration-300 transform group-hover:scale-110 ${isHome && !scrolled ? 'bg-brand-green' : 'bg-brand-navy'}`}></span>
          <span className={`transition-colors ${getTextColor()}`}>
            Kkaagadamh.
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink 
                  to={link.path}
                  className={({ isActive }) => `
                    font-medium text-[13px] uppercase tracking-widest relative transition-all duration-300
                    ${getTextColor()} ${getHoverColor()}
                    ${isActive ? '!font-extrabold after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-brand-green' : 'opacity-80'}
                  `}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link 
            to="/contact" 
            className={`px-8 py-3 rounded-full font-bold text-sm transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 bg-brand-snow text-brand-navy shadow-lg hover:shadow-xl hover:text-white hover:bg-[var(--color-copper-hot)]`}
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen 
            ? <X className={getTextColor()} size={28} /> 
            : <Menu className={getTextColor()} size={28} />
          }
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-snow/95 backdrop-blur-xl shadow-2xl flex flex-col py-8 px-6 gap-6 border-t border-brand-navy/10 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `
                text-xl font-display font-bold border-b border-brand-navy/5 pb-4 flex justify-between items-center group
                ${isActive ? 'text-brand-green' : 'text-brand-navy'}
              `}
            >
              {link.name}
              <span className={`w-2 h-2 rounded-full transition-transform ${isActive ? 'bg-brand-green scale-100' : 'bg-transparent scale-0 group-hover:scale-100 group-hover:bg-brand-navy/20'}`}></span>
            </NavLink>
          ))}
          <Link 
            to="/contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="mt-6 bg-brand-navy text-brand-snow text-center py-5 rounded-2xl font-bold shadow-xl active:scale-95 transition-transform"
          >
            Request Pricing
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
