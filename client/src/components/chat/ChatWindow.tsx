import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Message, ChatMessage, TypingIndicator } from './ChatMessage';

interface ChatWindowProps {
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (content: string) => void;
  onClose: () => void;
  onClear: () => void;
}

function ChatWindow({ messages, isTyping, onSendMessage, onClose, onClear }: ChatWindowProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Handle escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    onSendMessage(inputValue.trim());
    setInputValue('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-24 right-6 z-50 flex h-[500px] w-[360px] flex-col border border-border bg-surface shadow-card-hover"
    >
      {/* Header */}
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-dark-panel px-4">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-accent" aria-hidden="true" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-dark-panel-text">
            APIScope Assistant
          </span>
          <span className="ml-2 bg-accent/20 text-accent px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest border border-accent/50">
            DEMO MODE
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            className="text-text-muted transition-colors hover:text-accent font-mono text-[9px] uppercase tracking-widest"
            aria-label="Clear chat"
          >
            Clear
          </button>
          <div className="w-px h-3 bg-dark-panel-border" />
          <button
            type="button"
            onClick={onClose}
            className="text-text-muted transition-colors hover:text-white"
            aria-label="Close chat"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-background py-4">
        <div className="flex flex-col gap-1">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="border-t border-border bg-surface p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border border-border bg-surface-alt px-3 py-2 font-sans text-sm text-text-primary outline-none transition-colors focus:border-accent"
            disabled={isTyping}
            autoFocus
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center bg-accent text-white transition-colors hover:bg-[#c73d25] disabled:pointer-events-none disabled:opacity-50"
            aria-label="Send message"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M12 19V5m0 0l-7 7m7-7l7 7" />
            </svg>
          </button>
        </div>
      </form>
    </motion.div>
  );
}

export default ChatWindow;
