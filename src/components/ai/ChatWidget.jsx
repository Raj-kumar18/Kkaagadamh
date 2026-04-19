import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '../../store/chatStore';
import { MessageSquare, X, Send, Phone } from 'lucide-react';

const ChatWidget = () => {
  const { isOpen, toggleChat, messages, sendMessage, isTyping, leadCaptured } = useChatStore();
  const [notifBadge, setNotifBadge] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [leadData, setLeadData] = useState({ name: '', phone: '' });
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) setNotifBadge(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) setNotifBadge(false);
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    sendMessage(text);
    setInputValue('');
  };

  const handleLeadSubmit = () => {
    if (!leadData.phone || !leadData.name) return;
    const waText = encodeURIComponent(
      `Hi Kkaagadamh! I'm ${leadData.name}. I'd like a quote.`
    );
    window.open(`https://wa.me/919999999999?text=${waText}`, '_blank');
    setLeadData({ name: '', phone: '' });
  };

  const quickReplies = [
    "140 GSM pricing?",
    "Export MOQ?",
    "Custom printing?",
    "GST invoice?",
    "Delivery timeline?"
  ];

  // Color palette with fallbacks
  const colors = {
    bg: '#ffffff',
    bgSecondary: '#f9fafb',
    bgTertiary: '#f3f4f6',
    text: '#111827',
    textSecondary: '#6b7280',
    border: '#e5e7eb',
    borderSecondary: '#d1d5db',
    info: '#E8650A',
    success: '#0b1612ff',
    white: '#ffffff',
  };

  return (
    <>
      {/* FAB Button - Responsive */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => {
              toggleChat();
              setNotifBadge(false);
            }}
            className="fixed z-[90] flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            style={{
              bottom: 'max(1rem, calc(2rem + env(safe-area-inset-bottom)))',
              right: 'max(1rem, calc(2rem + env(safe-area-inset-right)))',
              width: 'clamp(56px, 12vw, 64px)',
              height: 'clamp(56px, 12vw, 64px)',
              borderRadius: '50%',
              background: colors.info,
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              color: 'white',
            }}
          >
            {/* Pulse ring */}
            <motion.span
              className="absolute inset-0 rounded-full pointer-events-none"
              animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              style={{ background: colors.info }}
            />

            <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 relative z-10" />

            {/* Notification badge */}
            <AnimatePresence>
              {notifBadge && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 20,
                  }}
                  className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full text-xs font-bold flex items-center justify-center text-white"
                  style={{ background: colors.success }}
                >
                  1
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel - Fully Responsive */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Mobile Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleChat}
              className="fixed inset-0 z-[95] bg-black/40 backdrop-blur-sm sm:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-[100] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl sm:inset-auto sm:bottom-8 sm:right-8 sm:left-auto"
              style={{
                width: '100%',
                maxWidth: '100vw',
                height: '85dvh',
                background: colors.bg,
                border: `1px solid ${colors.border}`,
                boxShadow: '0 -10px 40px rgba(0,0,0,0.15)',
                color: colors.text,
              }}
            >
              <style>{`
                @media (min-width: 640px) {
                  .responsive-chat {
                    width: clamp(380px, 30vw, 420px) !important;
                    height: clamp(550px, 80vh, 720px) !important;
                    box-shadow: 0 20px 60px -15px rgba(0,0,0,0.3) !important;
                  }
                }
              `}</style>
              <div className="responsive-chat absolute inset-0 sm:relative sm:inset-auto flex flex-col h-full w-full">
                {/* Header - Touch-friendly */}
                <div
                  className="shrink-0 px-4 sm:px-6 py-4 border-b flex items-center justify-between gap-3 bg-[var(--color-bg-secondary)]"
                  style={{ borderBottomColor: colors.border }}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: colors.info }}
                    >
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <p
                        className="font-medium text-base sm:text-sm truncate"
                        style={{ color: colors.text }}
                      >
                        Kkaagadamh AI
                      </p>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span
                          className="w-2 h-2 rounded-full animate-pulse shrink-0"
                          style={{ background: colors.success }}
                        />
                        <p
                          className="truncate"
                          style={{ color: colors.textSecondary }}
                        >
                          Online
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={toggleChat}
                    className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center transition-colors shrink-0 active:scale-95"
                    style={{ color: colors.textSecondary }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = colors.border)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)')
                    }
                  >
                    <X className="w-5 h-5 flex-shrink-0" />
                  </button>
                </div>

                {/* Chat Messages - Scrollable with safe padding */}
                <div
                  className="flex-1 overflow-y-auto px-4 py-4 sm:py-5 flex flex-col gap-3 sm:gap-4"
                  style={{ scrollbarWidth: 'thin' }}
                >
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`flex ${msg.sender === 'agent' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className="max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed break-words shadow-sm"
                        style={
                          msg.sender === 'agent'
                            ? {
                              background: colors.bgTertiary,
                              color: colors.text,
                              border: `1px solid ${colors.border}`,
                              borderBottomLeftRadius: '4px',
                            }
                            : {
                              background: colors.info,
                              color: 'white',
                              borderBottomRightRadius: '4px',
                            }
                        }
                      >
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <div
                        className="px-4 py-3 rounded-2xl flex gap-1.5 shadow-sm"
                        style={{
                          background: colors.bgTertiary,
                          border: `1px solid ${colors.border}`,
                          borderBottomLeftRadius: '4px',
                        }}
                      >
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              background: colors.textSecondary,
                            }}
                            animate={{ y: [0, -4, 0] }}
                            transition={{
                              duration: 0.7,
                              repeat: Infinity,
                              delay: i * 0.15,
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Lead Capture Form */}
                  <AnimatePresence>
                    {leadCaptured && (
                      <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="rounded-2xl p-4 sm:p-5 flex flex-col gap-3 sm:gap-4 border shadow-sm"
                        style={{
                          background: colors.bgSecondary,
                          borderColor: colors.borderSecondary,
                        }}
                      >
                        <p
                          className="text-xs sm:text-[10px] font-bold uppercase tracking-widest"
                          style={{ color: colors.info }}
                        >
                          Connect with sales
                        </p>
                        <div className="flex flex-col gap-2.5">
                          <input
                            type="text"
                            placeholder="Your name"
                            value={leadData.name}
                            onChange={(e) =>
                              setLeadData({ ...leadData, name: e.target.value })
                            }
                            className="w-full px-4 py-3 sm:py-2.5 rounded-xl text-base sm:text-sm outline-none transition-all border shadow-sm"
                            style={{
                              background: colors.white,
                              borderColor: colors.border,
                              color: colors.text,
                            }}
                          />
                          <input
                            type="tel"
                            placeholder="WhatsApp number"
                            value={leadData.phone}
                            onChange={(e) =>
                              setLeadData({ ...leadData, phone: e.target.value })
                            }
                            className="w-full px-4 py-3 sm:py-2.5 rounded-xl text-base sm:text-sm outline-none transition-all border shadow-sm"
                            style={{
                              background: colors.white,
                              borderColor: colors.border,
                              color: colors.text,
                            }}
                          />
                        </div>
                        <button
                          onClick={handleLeadSubmit}
                          disabled={!leadData.name || !leadData.phone}
                          className="flex items-center justify-center gap-2 px-4 py-3.5 sm:py-3 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-50 disabled:scale-100 active:scale-95 shadow-md"
                          style={{ background: colors.info }}
                        >
                          <Phone className="w-5 h-5 sm:w-4 sm:h-4" />
                          Get quote on WhatsApp
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Replies & Input - Touch-friendly */}
                <div
                  className="shrink-0 px-4 py-3 sm:py-4 flex flex-col gap-3 bg-[var(--color-bg-secondary)]"
                  style={{
                    borderTop: `1px solid ${colors.border}`,
                    paddingBottom: 'max(1rem, calc(1rem + env(safe-area-inset-bottom)))'
                  }}
                >
                  {/* Quick Reply Buttons - Scrollable */}
                  <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {quickReplies.map((reply, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(reply)}
                        className="shrink-0 text-xs sm:text-[13px] px-3.5 py-2 sm:py-1.5 rounded-full border transition-all whitespace-nowrap active:scale-95 shadow-sm font-medium"
                        style={{
                          color: colors.info,
                          borderColor: colors.borderSecondary,
                          background: colors.bg,
                        }}
                      >
                        {reply}
                      </button>
                    ))}
                  </div>

                  {/* Input Field - Touch optimized */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === 'Enter' && handleSend(inputValue)
                      }
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-3 sm:py-3 rounded-xl text-base sm:text-sm outline-none transition-all shadow-sm border"
                      style={{
                        background: colors.bg,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSend(inputValue)}
                      disabled={!inputValue.trim()}
                      className="w-12 h-12 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-all disabled:opacity-50 disabled:scale-100 shadow-md flex-shrink-0"
                      style={{
                        background: colors.info,
                        color: 'white',
                      }}
                    >
                      <Send className="w-5 h-5 sm:w-4 sm:h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;