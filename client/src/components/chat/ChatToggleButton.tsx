import { motion } from 'framer-motion';

interface ChatToggleButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

function ChatToggleButton({ isOpen, onClick }: ChatToggleButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.93 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center border border-border bg-dark-panel shadow-card-hover transition-colors hover:border-accent"
      aria-label={isOpen ? 'Close chat' : 'Open chat'}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isOpen ? 90 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {isOpen ? (
          <svg className="h-5 w-5 text-dark-panel-text" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-5 w-5 text-dark-panel-text" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="square"
              strokeLinejoin="miter"
              strokeWidth={1.5}
              d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </motion.div>
    </motion.button>
  );
}

export default ChatToggleButton;
