import { motion } from 'framer-motion';

export interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 px-4 py-3">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-surface-alt">
        <span className="block h-1.5 w-1.5 bg-accent" />
      </div>
      <div className="flex items-center gap-1 border border-border bg-surface-alt px-4 py-3">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-1.5 w-1.5 bg-text-muted"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
}

function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} px-4 py-1.5`}
    >
      <div className={`flex max-w-[85%] gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {!isUser && (
          <div className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-surface-alt">
            <span className="block h-1.5 w-1.5 bg-accent" />
          </div>
        )}
        <div>
          <div
            className={`border px-3 py-2 font-sans text-sm leading-relaxed ${
              isUser
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-surface-alt text-text-primary'
            }`}
          >
            {message.content}
          </div>
          <span
            className={`mt-1 block font-mono text-[10px] text-text-muted ${
              isUser ? 'text-right' : 'text-left'
            }`}
          >
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export { ChatMessage, TypingIndicator };
