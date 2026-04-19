import React from 'react';
import { useCounterAnim } from '../../hooks/useCounterAnim';

const CounterStat = ({ value, label, prefix = '', suffix = '' }) => {
  const counterRef = useCounterAnim(value);

  return (
    <div className="flex flex-col items-center">
      <div className="text-[48px] md:text-[80px] text-mono-copper leading-tight">
        {prefix}<span ref={counterRef}>0</span>{suffix}
      </div>
      <div className="text-[var(--color-grey-mid)] uppercase tracking-[0.12em] font-body font-medium text-sm mt-1">
        {label}
      </div>
    </div>
  );
};

export default CounterStat;
