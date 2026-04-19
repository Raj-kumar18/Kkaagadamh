import React from 'react';
import CounterStat from '../ui/CounterStat';
import { motion } from 'framer-motion';

const MetricsBand = () => {
  return (
    <section className="bg-[var(--color-carbon)] relative py-20 border-t-2 border-t-[var(--color-copper-hot)] mt-8">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[var(--color-copper-hot)] to-[var(--color-phosphor)]"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-[var(--color-smoke)]">
          
          <div className="flex flex-col items-center pt-8 md:pt-0">
             <CounterStat value={150000} label="kg / Month Capacity" suffix="+" />
             <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} className="w-16 h-[2px] bg-[var(--color-copper-hot)] mt-6 origin-left"></motion.div>
          </div>
          
          <div className="flex flex-col items-center pt-8 md:pt-0">
             <CounterStat value={99.4} label="Quality Pass Rate" suffix="%" />
             <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }} className="w-16 h-[2px] bg-[var(--color-phosphor)] mt-6 origin-left"></motion.div>
          </div>

          <div className="flex flex-col items-center pt-8 md:pt-0">
             <CounterStat value={72} label="Dispatch SLA" suffix="hr" />
             <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.6 }} className="w-16 h-[2px] bg-[var(--color-copper-hot)] mt-6 origin-left"></motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MetricsBand;
