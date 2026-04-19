import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '../../store/chatStore';
import { MessageSquare, X } from 'lucide-react';
import { chatResponses } from '../../data/chatResponses';

const ChatWidget = () => {
  const { isOpen, toggleChat, messages, sendMessage, isTyping, leadCaptured } = useChatStore();
  const [badges, setBadges] = useState(false);
  const [inputValue, setInputValue] = useState('');

  // Bounce badge after 8s
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) setBadges(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    sendMessage(text);
    setInputValue('');
  };

  const quickReplies = [
    "What's your 140 GSM price?",
    "MOQ for export orders?",
    "Do you offer custom printing?",
    "GST invoice available?",
    "What's the delivery timeline?"
  ];

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="fixed bottom-8 right-8 z-[90] flex items-center justify-center"
          >
            <button 
              onClick={() => { toggleChat(); setBadges(false); }}
              className="relative w-14 h-14 bg-[var(--color-copper-hot)] rounded-full flex items-center justify-center hover:bg-[var(--color-copper-mid)] shadow-2xl transition-colors"
            >
              <span className="absolute w-full h-full rounded-full border-[2px] border-[var(--color-copper-hot)] animate-[pulse-ring_3s_infinite_cubic-bezier(0.66,0,0,1)] pointer-events-none"></span>
              <MessageSquare className="text-[var(--color-white-off)]" />
              {badges && (
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.6 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--color-deep-rust)] border-2 border-[var(--color-obsidian)] rounded-full flex items-center justify-center text-[10px] font-bold text-[var(--color-white-off)] shadow-sm"
                >
                  1
                </motion.div>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ scale: 0.3, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.3, opacity: 0, y: 40 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-8 right-8 w-[380px] h-[580px] bg-[var(--color-carbon)] border border-[var(--color-smoke)] shadow-2xl rounded-2xl flex flex-col overflow-hidden z-[100]"
            style={{ transformOrigin: 'bottom right' }}
          >
            {/* Header */}
            <div className="p-4 bg-[var(--color-charcoal)] border-b border-[var(--color-smoke)] flex justify-between items-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-copper-glow)] blur-[40px] pointer-events-none"></div>
               <div className="flex flex-col relative z-10">
                 <h4 className="font-display font-bold text-[var(--color-white-off)] text-lg">Kkaagadamh AI</h4>
                 <div className="flex items-center gap-2 text-[var(--color-phosphor)] text-xs font-mono">
                   <div className="w-1.5 h-1.5 bg-[var(--color-phosphor)] rounded-full animate-pulse"></div> Online
                 </div>
               </div>
               <button onClick={toggleChat} className="text-[var(--color-grey-mid)] hover:text-[var(--color-white-off)] transition-colors relative z-10 p-2">
                 <X size={20} />
               </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-body scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.sender === 'agent' ? 'bg-[var(--color-smoke)] text-[var(--color-white-off)] self-start rounded-tl-sm' : 'bg-[var(--color-copper-hot)] text-[var(--color-white-off)] self-end rounded-tr-sm'}`}
                >
                  {msg.text}
                </motion.div>
              ))}
              
              {isTyping && (
                <div className="max-w-[85%] p-3 bg-[var(--color-smoke)] rounded-2xl rounded-tl-sm self-start flex gap-1">
                  <div className="w-1.5 h-1.5 bg-[var(--color-grey-mid)] rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[var(--color-grey-mid)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1.5 h-1.5 bg-[var(--color-grey-mid)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              )}
              
              {/* Lead Capture Form triggers after 3 messages */}
              {leadCaptured && (
                 <motion.div initial={{ opacity:0, y: 20 }} animate={{ opacity:1, y:0 }} className="p-4 border border-[var(--color-copper-hot)] bg-[var(--color-copper-glow)] rounded-xl mt-4 space-y-3">
                   <p className="text-xs text-[var(--color-white-off)] font-mono uppercase tracking-tight">Speak to a Human Agent</p>
                   <input type="text" placeholder="Name" className="w-full bg-[var(--color-obsidian)]/40 border border-[#333] text-[var(--color-white-off)] p-2 text-sm rounded outline-none" />
                   <input type="text" placeholder="WhatsApp Number" className="w-full bg-[var(--color-obsidian)]/40 border border-[#333] text-[var(--color-white-off)] p-2 text-sm rounded outline-none" />
                   <button className="w-full bg-[var(--color-copper-hot)] text-[var(--color-white-off)] font-bold py-2 rounded text-sm hover:bg-[var(--color-copper-mid)]">Send to WhatsApp</button>
                 </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-[var(--color-smoke)] bg-[var(--color-charcoal)]">
              {/* Quick Replies - Horizontal Scroll */}
              <div className="flex gap-2 w-full overflow-x-auto pb-4 scrollbar-hide">
                 {quickReplies.map((qr, i) => (
                   <button 
                     key={i} 
                     onClick={() => handleSend(qr)}
                     className="shrink-0 text-xs text-[var(--color-copper-hot)] border border-[var(--color-copper-hot)] px-3 py-1.5 rounded-full hover:bg-[var(--color-copper-glow)] transition-colors whitespace-nowrap"
                   >
                     {qr}
                   </button>
                 ))}
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-[var(--color-obsidian)] border border-[var(--color-smoke)] rounded-full px-4 text-sm text-[var(--color-white-off)] outline-none focus:border-[var(--color-copper-hot)]"
                />
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
