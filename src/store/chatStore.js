import { create } from 'zustand';
import { chatResponses } from '../data/chatResponses';

export const useChatStore = create((set, get) => ({
  isOpen: false,
  messages: [{ sender: 'agent', text: "Hello! I'm Kkaagadamh AI. How can I help you today?" }],
  isTyping: false,
  leadCaptured: false,

  toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),
  
  sendMessage: (query) => {
    set((state) => ({ 
      messages: [...state.messages, { sender: 'user', text: query }],
      isTyping: true 
    }));

    setTimeout(() => {
      // Find answer based on matching keywords or fallback
      let responseText = chatResponses.fallback;
      Object.keys(chatResponses).forEach((key) => {
        if (query.toLowerCase().includes(key)) {
          responseText = chatResponses[key];
        }
      });
      // Specific exact map overrides
      if (chatResponses[query]) responseText = chatResponses[query];

      set((state) => ({ 
        messages: [...state.messages, { sender: 'agent', text: responseText }],
        isTyping: false,
        // Trigger lead capture if we have enough messages
        leadCaptured: state.messages.length >= 3 ? true : false
      }));
    }, 1200);
  }
}));
