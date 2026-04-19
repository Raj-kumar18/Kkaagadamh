import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useCounterAnim = (target, duration = 2.2) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    ScrollTrigger.create({
      trigger: ref.current, 
      start: 'top 85%',
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target, 
          duration, 
          ease: 'power2.out',
          onUpdate: function () {
            if (ref.current) {
              ref.current.textContent = Math.floor(this.targets()[0].val).toLocaleString();
            }
          }
        });
      },
      once: true
    });
  }, [target, duration]);

  return ref;
};
