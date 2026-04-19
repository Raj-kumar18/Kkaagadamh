import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FactoryPage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const panels = gsap.utils.toArray('.factory-panel');
    const ctx = gsap.context(() => {
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: '.factory-track',
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          start: "top top",
          end: () => '+=' + (panels.length * window.innerWidth)
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const stages = [
    { title: "Raw Pulp Assembly", speed: "12 tons/hr", img: "https://images.unsplash.com/photo-1590682283181-12f71802eef5?q=80&w=1200" },
    { title: "Extrusion Coating", speed: "300°C PE", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200" },
    { title: "Precision Slitting", speed: "±0.1mm", img: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=1200" },
    { title: "Die-Cut Pressing", speed: "600 cuts/min", img: "https://plus.unsplash.com/premium_photo-1675806659714-3aeeff86c752?q=80&w=1200" },
  ];

  return (
    <main className="bg-[var(--color-obsidian)]" ref={containerRef}>
      
      {/* Cinematic Video Hero */}
      <section className="h-[100dvh] relative flex items-center justify-center">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-screen">
          <source src="https://player.vimeo.com/external/498425261.sd.mp4?s=d120f2621ecbce418ca4718cd395b0fe6ed6c0dc&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian)] to-[var(--color-copper-glow)] opacity-80 z-10"></div>
        
        <div className="relative z-20 text-center px-6">
          <h1 className="text-6xl md:text-8xl font-display font-extrabold text-[var(--color-white-off)] mb-6 uppercase tracking-tighter">
            Where Precision <br/>Meets <span className="text-[var(--color-copper-hot)]">Scale.</span>
          </h1>
          <p className="text-[var(--color-white-off)] text-xl font-body">Scroll to tour our 100,000 sq ft unit.</p>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <div className="w-[1px] h-16 bg-[var(--color-smoke)] relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-[var(--color-copper-hot)] translate-y-[-100%] animate-[slideDown_2s_infinite]"></div>
          </div>
        </div>
      </section>

      {/* GSAP Horizontal Scroll Track */}
      <section className="factory-track h-[100dvh] w-full overflow-hidden relative">
         <div className="w-[400vw] h-full flex">
            {stages.map((stage, i) => (
               <div key={i} className="factory-panel w-[100vw] h-[100dvh] relative flex items-center justify-center overflow-hidden border-r border-[#2A2A2A]">
                 
                 {/* Bg Image */}
                 <img src={stage.img} alt={stage.title} className="absolute inset-0 w-full h-full object-cover opacity-15" />
                 
                 {/* Content */}
                 <div className="relative z-10 p-12 bg-[var(--color-obsidian)] border border-[var(--color-copper-hot)]/30 rounded-3xl backdrop-blur-xl max-w-2xl text-center shadow-2xl shadow-[var(--color-copper-glow)]">
                    <span className="text-[var(--color-phosphor)] font-mono tracking-widest uppercase text-sm mb-4 block">Stage 0{i + 1}</span>
                    <h3 className="text-4xl md:text-6xl font-display font-bold text-[var(--color-white-off)] mb-6">{stage.title}</h3>
                    <div className="inline-block px-6 py-2 border border-[var(--color-copper-hot)] text-[var(--color-copper-hot)] font-mono text-xl rounded-full">
                       {stage.speed}
                    </div>
                 </div>
                 
               </div>
            ))}
         </div>
      </section>

    </main>
  );
};

export default FactoryPage;
