import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: "Raw Material Sourcing",
    description: "Premium virgin wood pulp harvested from FSC-certified sustainable forests, ensuring uncompromising strength and environmental responsibility.",
    img: "https://images.unsplash.com/photo-1590682283181-12f71802eef5?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Precision Coating",
    description: "Advanced extrusion coating applies a flawless layer of PE or PLA, providing guaranteed leak resistance without compromising structural integrity.",
    img: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Die-Cutting & Blanking",
    description: "High-speed automated die-cutting machines punch out blanks with zero-tolerance precision, resulting in perfectly uniform cups every time.",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop"
  }
];

const FactoryTour = () => {
  const containerRef = useRef();

  useGSAP(() => {
    const panels = gsap.utils.toArray('.tour-panel');
    
    panels.forEach((panel, i) => {
      gsap.from(panel, {
        scrollTrigger: {
          trigger: panel,
          start: 'top 85%',
        },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
      
      const img = panel.querySelector('.tour-img');
      if (img) {
        gsap.to(img, {
          scrollTrigger: {
            trigger: panel,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          },
          y: 50,
          scale: 1.1,
          ease: 'none'
        });
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-brand-navy text-brand-snow py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-24">
          <h2 className="text-sm tracking-widest text-brand-kraft font-bold uppercase mb-4">Inside the Factory</h2>
          <h3 className="text-4xl md:text-6xl font-display font-extrabold leading-tight">
            From Forest to the <br/> Assembly Line.
          </h3>
        </div>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <div key={step.id} className={`tour-panel flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16`}>
              <div className="w-full md:w-1/2 overflow-hidden rounded-2xl h-[400px] relative shadow-2xl">
                <div className="absolute inset-0 bg-brand-navy/20 z-10 mix-blend-overlay"></div>
                <img 
                  src={step.img} 
                  alt={step.title} 
                  className="tour-img w-full h-[120%] object-cover absolute -top-[10%] opacity-80"
                />
              </div>
              <div className="w-full md:w-1/2">
                <div className="text-brand-kraft text-8xl font-display font-black opacity-20 mb-[-40px] relative z-0">
                  0{step.id}
                </div>
                <div className="relative z-10">
                  <h4 className="text-3xl font-display font-bold mb-4">{step.title}</h4>
                  <p className="text-lg text-brand-snow/70 font-body leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FactoryTour;
