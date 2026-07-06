import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import ChatToggleButton from './ChatToggleButton';
import ChatWindow from './ChatWindow';
import { Message } from './ChatMessage';
import { sendMessage } from '@/services/chatService';

const INITIAL_MESSAGE: Message = {
  id: 'msg-initial',
  role: 'bot',
  content: 'Hi! I am the APIScope assistant. How can I help you today?',
  timestamp: new Date(),
};

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);

  const handleSendMessage = async (content: string) => {
    // 1. Add user message
    const userMsg: Message = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // 2. Fetch bot response (mocked for now)
      const responseText = await sendMessage(content);

      const botMsg: Message = {
        id: `msg-${Date.now()}-bot`,
        role: 'bot',
        content: responseText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMsg: Message = {
        id: `msg-${Date.now()}-error`,
        role: 'bot',
        content: 'Sorry, I am having trouble connecting to my backend right now.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <ChatWindow
            messages={messages}
            isTyping={isTyping}
            onSendMessage={handleSendMessage}
            onClose={handleClose}
            onClear={() => setMessages([INITIAL_MESSAGE])}
          />
        )}
      </AnimatePresence>
      <ChatToggleButton isOpen={isOpen} onClick={handleToggle} />
    </>
  );
}

export default ChatWidget;
