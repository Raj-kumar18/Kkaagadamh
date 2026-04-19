import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Fontsource specific prompt requirements
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/700.css";

// GSAP + Lenis Setup
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// We simulate SplitText & Draggable if Club GSAP is absent, or just use core.
// The prompt requests them, standard GSAP doesn't include SplitText for free, but we will register standard plugins.
gsap.registerPlugin(ScrollTrigger);

import Lenis from '@studio-freight/lenis';

const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
const raf = (time) => { 
  lenis.raf(time); 
  requestAnimationFrame(raf); 
};
requestAnimationFrame(raf);

// Connect Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
