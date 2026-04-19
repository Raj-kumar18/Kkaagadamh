import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ChevronRight, Sparkles, Phone } from 'lucide-react';

/* ─── Response Map ─── */
const RESPONSES = {
  '150gsm': {
    text: "Great choice! Our **150 GSM Single PE Blank** is our most popular SKU for standard 8oz–12oz cups.\n\n**Pricing tiers:**\n• 500–2,000 kg → ₹98/kg\n• 2,001–10,000 kg → ₹91/kg\n• 10,001 kg+ → ₹84/kg\n\nMOQ: 500 kg. Dispatch: 72 hrs.",
    followUp: ['Get 150 GSM sample', 'Check 140 GSM pricing', 'Talk to sales'],
  },
  'peroll': {
    text: "Our **PE Coated Bottom Rolls** come in single and double PE coating.\n\n**Specs:**\n• GSM: 170–350\n• Width: 700–1,400mm\n• Core ID: 76mm or 152mm\n• MOQ: 500 kg per variant\n\n**Price starts at ₹102/kg** for double PE.",
    followUp: ['Get PE Roll sample', 'Request custom width', 'Talk to sales'],
  },
  'export': {
    text: "Yes! We handle **export orders** to UAE, Bangladesh, Sri Lanka & Southeast Asia.\n\n• Documentation: GSP + COO available\n• Min container: 1×20ft FCL\n• Lead time: 7–10 working days\n• Payment: LC / TT / DA 30",
    followUp: ['Get export quote', 'Check certifications', 'Talk to sales'],
  },
  'moq': {
    text: "Our **MOQ is 500 kg per variant** for domestic orders.\n\nFor export: **1 MT minimum** per SKU.\n\nWe also offer **sample rolls (5–10 kg)** for quality testing before bulk commitment.",
    followUp: ['Request sample', '150 GSM pricing', 'Talk to sales'],
  },
  'custom': {
    text: "Absolutely! We offer **custom die-cut blanks**:\n\n• Any diameter 73–115mm\n• Custom GSM on request\n• Your brand print-ready surface\n• Tooling time: 5–7 days\n\nMinimum run: 1,000 kg for custom specs.",
    followUp: ['Get custom quote', 'Check 350 GSM lid', 'Talk to sales'],
  },
  'gst': {
    text: "Yes, we issue **GST-compliant tax invoices** for all orders.\n\n• GSTIN: 09XXXXX1234X1ZX\n• HSN Code: 48236990\n• GST Rate: 12% on paper blanks\n\nAll invoices dispatched within 24 hrs of payment confirmation.",
    followUp: ['Download sample invoice', '150 GSM pricing', 'Talk to sales'],
  },
  'talk': {
    text: "Perfect — let me connect you with our sales team right away. Drop your WhatsApp number and we'll reach out within **15 minutes** during business hours (9AM–6PM IST).",
    followUp: null,
    showLead: true,
  },
  'default': {
    text: "Thanks for reaching out! I can help you with **GSM specs, pricing, MOQ, export, and custom orders**. What would you like to know?",
    followUp: ['150 GSM pricing', 'PE Roll specs', 'Export orders', 'MOQ details'],
  },
};

const QUICK_CHIPS = [
  { label: '150 GSM pricing', key: '150gsm' },
  { label: 'PE Roll specs', key: 'peroll' },
  { label: 'Export orders', key: 'export' },
  { label: 'MOQ details', key: 'moq' },
  { label: 'Custom blanks', key: 'custom' },
  { label: 'GST invoice', key: 'gst' },
];

/* ─── Markdown-ish renderer ─── */
const renderText = (text) =>
  text.split('\n').map((line, i) => {
    const formatted = line
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#F0EDE8">$1</strong>')
      .replace(/^•\s/, '');
    const isBullet = line.startsWith('• ');
    return (
      <span key={i} className={`block ${isBullet ? 'flex gap-1.5 items-start' : ''} ${i > 0 ? 'mt-1' : ''}`}>
        {isBullet && <span style={{ color: '#E8650A' }} className="mt-0.5 shrink-0">▸</span>}
        <span dangerouslySetInnerHTML={{ __html: formatted }} />
      </span>
    );
  });

/* ─── Main Component ─── */
const AISalesAgent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'bot',
      text: "Hello! I'm **Kkaagadamh AI** — your instant bulk materials advisor.\n\nAsk me about GSM specs, pricing, MOQ, export, or custom orders.",
      chips: QUICK_CHIPS.map((c) => c.label),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', company: '', phone: '' });
  const [notifBadge, setNotifBadge] = useState(false);
  const bottomRef = useRef(null);

  /* Show notification badge after 7s */
  useEffect(() => {
    const t = setTimeout(() => !isOpen && setNotifBadge(true), 7000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (isOpen) setNotifBadge(false);
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, showLead]);

  const resolveResponse = (text) => {
    const t = text.toLowerCase();
    if (t.includes('150') || t.includes('gsm') || t.includes('price')) return RESPONSES['150gsm'];
    if (t.includes('pe') || t.includes('roll') || t.includes('bottom')) return RESPONSES['peroll'];
    if (t.includes('export') || t.includes('international')) return RESPONSES['export'];
    if (t.includes('moq') || t.includes('minimum')) return RESPONSES['moq'];
    if (t.includes('custom') || t.includes('print')) return RESPONSES['custom'];
    if (t.includes('gst') || t.includes('invoice') || t.includes('tax')) return RESPONSES['gst'];
    if (t.includes('talk') || t.includes('sales') || t.includes('call')) return RESPONSES['talk'];
    return RESPONSES['default'];
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), from: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      const res = resolveResponse(text);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: 'bot',
          text: res.text,
          chips: res.followUp
            ? res.followUp.map((f) =>
              f === 'Talk to sales' ? 'Talk to sales' : f
            )
            : null,
        },
      ]);
      if (res.showLead) setShowLead(true);
    }, 1300);
  };

  const handleLeadSubmit = () => {
    if (!leadData.phone) return;
    const waText = encodeURIComponent(
      `Hi Kkaagadamh! I'm ${leadData.name} from ${leadData.company}. I'd like a bulk quote.`
    );
    window.open(`https://wa.me/919999999999?text=${waText}`, '_blank');
    setLeadSent(true);
    setShowLead(false);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        from: 'bot',
        text: `Perfect, **${leadData.name || 'there'}**! Our sales team will WhatsApp you within 15 minutes. 🚀`,
        chips: null,
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end select-none">

      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.88, y: 30, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="mb-6 flex flex-col rounded-[24px] overflow-hidden"
            style={{
              width: 'min(400px, calc(100vw - 32px))',
              height: 'min(640px, calc(100dvh - 120px))',
              background: 'rgba(13, 13, 13, 0.85)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 40px 100px -20px rgba(0,0,0,0.9), 0 0 0 1px rgba(232,101,10,0.1)',
            }}
          >
            {/* Header */}
            <div
              className="shrink-0 flex items-center justify-between px-6 py-5 relative"
              style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.9) 0%, rgba(13,13,13,0.6) 100%)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[rgba(232,101,10,0.4)] to-transparent"></div>
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="relative">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(232,101,10,0.3)] transform rotate-3"
                    style={{ background: 'linear-gradient(135deg, #E8650A, #993B00)' }}
                  >
                    <Sparkles className="w-5 h-5 text-white animate-pulse" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#00E5B0] border-2 border-[#0D0D0D] rounded-full"></div>
                </div>
                <div>
                  <p className="font-display font-extrabold text-[15px] tracking-wide" style={{ color: '#ffffff' }}>
                    Kkaagadamh AI
                  </p>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: '#00E5B0' }}
                    />
                    <span className="text-[10px] font-mono" style={{ color: '#8A8A8A' }}>
                      Online · Instant replies
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                style={{ color: '#4A4A4A' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#1C1C1C')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              <style>{`.no-scroll::-webkit-scrollbar{display:none}`}</style>

              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col gap-2 ${msg.from === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className="rounded-2xl px-5 py-3.5 text-[14px] shadow-sm leading-[1.6] max-w-[85%]"
                    style={
                      msg.from === 'user'
                        ? {
                          background: 'linear-gradient(135deg, #E8650A, #993B00)',
                          color: '#ffffff',
                          borderBottomRightRadius: 4,
                          boxShadow: '0 10px 20px -5px rgba(232,101,10,0.3)'
                        }
                        : {
                          background: 'rgba(28, 28, 28, 0.7)',
                          backdropFilter: 'blur(10px)',
                          color: '#F0EDE8',
                          border: '1px solid rgba(255,255,255,0.06)',
                          borderBottomLeftRadius: 4,
                        }
                    }
                  >
                    {renderText(msg.text)}
                  </div>

                  {/* Quick-reply chips */}
                  {msg.chips && msg.id === messages[messages.length - 1]?.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                      className="flex flex-wrap gap-1.5 max-w-[88%]"
                    >
                      {msg.chips.map((chip) => (
                        <button
                          key={chip}
                          onClick={() => sendMessage(chip)}
                          className="text-[11px] font-mono px-3 py-1.5 rounded-full transition-all duration-200"
                          style={{
                            color: chip === 'Talk to sales' ? '#00E5B0' : '#E8650A',
                            border: `1px solid ${chip === 'Talk to sales' ? 'rgba(0,229,176,0.3)' : 'rgba(232,101,10,0.3)'}`,
                            background: chip === 'Talk to sales' ? 'rgba(0,229,176,0.06)' : 'rgba(232,101,10,0.06)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background =
                              chip === 'Talk to sales' ? 'rgba(0,229,176,0.15)' : 'rgba(232,101,10,0.15)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background =
                              chip === 'Talk to sales' ? 'rgba(0,229,176,0.06)' : 'rgba(232,101,10,0.06)';
                          }}
                        >
                          {chip}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-[4px] w-fit"
                    style={{ background: '#1C1C1C', border: '1px solid #2A2A2A' }}
                  >
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: '#4A4A4A' }}
                        animate={{ y: [0, -4, 0], background: ['#4A4A4A', '#E8650A', '#4A4A4A'] }}
                        transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Lead Capture Card */}
              <AnimatePresence>
                {showLead && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl p-5 flex flex-col gap-4 shadow-xl"
                    style={{ background: 'rgba(28, 28, 28, 0.6)', backdropFilter: 'blur(12px)', border: '1px solid rgba(232,101,10,0.3)' }}
                  >
                    <p className="text-xs font-mono uppercase tracking-widest font-bold" style={{ color: '#E8650A' }}>
                      ▸ Connect with Sales
                    </p>
                    <div className="flex flex-col gap-2.5">
                      {['name', 'company', 'phone'].map((field) => (
                        <div key={field} className="relative">
                          <input
                            type={field === 'phone' ? 'tel' : 'text'}
                            placeholder={field === 'name' ? 'Your name' : field === 'company' ? 'Company name' : 'WhatsApp number'}
                            value={leadData[field]}
                            onChange={(e) => setLeadData((p) => ({ ...p, [field]: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl text-xs outline-none transition-all duration-300"
                            style={{
                              background: 'rgba(13, 13, 13, 0.6)',
                              border: '1px solid rgba(255,255,255,0.06)',
                              color: '#F0EDE8',
                            }}
                            onFocus={(e) => {
                              e.target.style.borderColor = 'rgba(232,101,10,0.5)';
                              e.target.style.background = 'rgba(13, 13, 13, 0.8)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(255,255,255,0.06)';
                              e.target.style.background = 'rgba(13, 13, 13, 0.6)';
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={handleLeadSubmit}
                      className="flex items-center justify-center gap-2 mt-1 px-4 py-3.5 rounded-xl text-[13px] font-extrabold text-white transition-all duration-300 hover:scale-[1.02] shadow-[0_10px_20px_-5px_rgba(232,101,10,0.4)]"
                      style={{ background: 'linear-gradient(135deg, #E8650A, #993B00)' }}
                    >
                      <Phone className="w-4 h-4" />
                      Get Quote on WhatsApp
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            <div
              className="shrink-0 px-4 py-4 flex items-center gap-3 relative"
              style={{ background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex-1 relative group">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage(inputVal)}
                  placeholder="Ask about GSM, pricing, MOQ…"
                  className="w-full pl-5 pr-12 py-3 rounded-[14px] text-sm outline-none transition-all duration-300 placeholder:text-[#4A4A4A]"
                  style={{
                    background: 'rgba(28, 28, 28, 0.5)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#ffffff',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(232,101,10,0.6)';
                    e.target.style.background = 'rgba(28, 28, 28, 0.8)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.target.style.background = 'rgba(28, 28, 28, 0.5)';
                  }}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => sendMessage(inputVal)}
                  disabled={!inputVal.trim()}
                  className="absolute right-1.5 top-1.5 w-9 h-9 rounded-[10px] flex items-center justify-center transition-all duration-300 disabled:opacity-0 disabled:scale-75"
                  style={{ background: 'linear-gradient(135deg, #E8650A, #993B00)' }}
                >
                  <Send className="w-4 h-4 text-white -ml-0.5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB Button ── */}
      <motion.button
        onClick={() => setIsOpen((p) => !p)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center rounded-2xl shadow-2xl overflow-hidden group"
        style={{
          width: 64,
          height: 64,
          background: isOpen ? '#141414' : 'linear-gradient(135deg, #E8650A, #993B00)',
          border: isOpen ? '1px solid rgba(255,255,255,0.1)' : 'none',
          boxShadow: isOpen ? '0 10px 30px rgba(0,0,0,0.5)' : '0 15px 40px rgba(232,101,10,0.4)',
        }}
      >
        {/* Subtle inner glow for FAB */}
        {!isOpen && <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>}
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="w-5 h-5" style={{ color: '#8A8A8A' }} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        {!isOpen && (
          <motion.span
            className="absolute inset-0 rounded-full pointer-events-none"
            animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
            style={{ background: 'rgba(232,101,10,0.35)' }}
          />
        )}

        {/* Notification badge */}
        <AnimatePresence>
          {notifBadge && !isOpen && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center"
              style={{ background: '#00E5B0', color: '#0D0D0D' }}
            >
              1
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default AISalesAgent;