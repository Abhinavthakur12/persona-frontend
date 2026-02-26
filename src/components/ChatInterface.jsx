import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = "hitesh_chat_history";

const getInitialMessages = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);

  return [
    {
      role: 'assistant',
      content:
        'Hnji! Main Hitesh Choudhary hu. Kaise ho aap? Koi tech doubt ho ya guidance chahiye, batao! 😊',
      timestamp: new Date().toISOString(),
    },
  ];
};

const ChatInterface = () => {
  const [messages, setMessages] = useState(getInitialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(scrollToBottom, [messages]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);


  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      inputRef.current?.focus();
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = () => {
    recognitionRef.current?.start();
  };

  const speak = (text) => {
    if (!window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        `https://persona-imi4.onrender.com/api/chat`,
        {
          message: userMessage.content,
          chatHistory: messages.map(({ role, content }) => ({ role, content })),
        }
      );

      const assistantMessage = {
        role: 'assistant',
        content: response.data.content,
        timestamp: response.data.timestamp,
      };

      setMessages(prev => [...prev, assistantMessage]);
      speak(assistantMessage.content);

    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Failed to get response. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  const clearChat = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMessages(getInitialMessages());
  };

  const suggestedQuestions = [
    "Tell me about yourself",
    "How to learn JavaScript?",
    "FastAPI vs Spring Boot?",
    "Your YouTube channels",
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50/50 overflow-hidden">

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        <AnimatePresence>
          {messages.map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))}
        </AnimatePresence>

        {isLoading && <TypingIndicator />}

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 text-red-600 p-3 rounded-lg text-sm"
          >
            {error}
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && !isLoading && (
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => setInput(q)}
                className="text-xs bg-white border px-3 py-1.5 rounded-full"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t bg-white p-4">
        <div className="flex items-end space-x-2">

          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type or speak..."
            className="flex-1 border rounded-lg px-4 py-3 resize-none"
            rows="1"
          />

          {/* 🎤 MIC BUTTON */}
          <button
            onClick={startListening}
            className={`p-3 rounded-lg transition ${
              isListening
                ? "bg-red-100 text-red-500 animate-pulse"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            🎤
          </button>

          {/* SEND */}
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 text-chai"
          >
            ➤
          </button>
        </div>

        <div className="flex justify-center mt-2">
          <button
            onClick={clearChat}
            className="text-xs text-red-500"
          >
            Clear Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;