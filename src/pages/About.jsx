import React, { useEffect, useRef } from 'react';
import { Award, Leaf, Shield, CheckCircle } from 'lucide-react';
import FactoryTour from '../components/FactoryTour';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const About = () => {
  const containerRef = useRef();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.about-title', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
      stagger: 0.2
    })
    .from('.about-desc', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, "-=0.6")
    .from('.feature-card', {
      y: 60,
      opacity: 0,
      rotateX: -15,
      duration: 1,
      stagger: 0.15,
      ease: 'back.out(1.2)'
    }, "-=0.4");
  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="pt-32 bg-brand-snow text-brand-navy min-h-screen overflow-hidden">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-brand-navy mb-8 leading-[1.1]">
            <div className="overflow-hidden pb-1"><div className="about-title">The Standard in</div></div>
            <div className="overflow-hidden pb-1"><div className="about-title text-brand-green">Manufacturing scale.</div></div>
          </h1>
          <p className="about-desc text-xl text-brand-navy/70 max-w-2xl mx-auto font-body leading-relaxed">
            Founded with a singular vision to completely eliminate supply chain friction for global food service brands, Kkaagadamh has become the apex of precise, rapid paper blank manufacturing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32 perspective-1000">
          {[
            { icon: <Award className="w-8 h-8 text-brand-kraft" />, title: "Quality Assured", desc: "ISO 9001:2015 process standard." },
            { icon: <Leaf className="w-8 h-8 text-brand-green" />, title: "Sustainable", desc: "100% FSC Certified raw wood pulp." },
            { icon: <Shield className="w-8 h-8 text-brand-navy" />, title: "Durable", desc: "Leak-proof rigid core technology." },
            { icon: <CheckCircle className="w-8 h-8 text-brand-kraft" />, title: "Compliance", desc: "Strict BPC regulatory standards." }
          ].map((feature, i) => (
            <div key={i} className="feature-card group p-8 bg-white rounded-2xl shadow-sm border border-brand-navy/5 transform transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl cursor-default">
              <div className="mb-6 bg-brand-snow p-4 inline-block rounded-xl group-hover:scale-110 group-hover:bg-brand-navy/5 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
              <p className="text-brand-navy/60 font-body text-sm leading-relaxed">{feature.desc}</p>
              
              <div className="mt-6 w-0 h-1 bg-brand-green group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>

      <FactoryTour />
    </main>
  );
};

export default About;
