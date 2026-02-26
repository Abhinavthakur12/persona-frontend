import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';

const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user';
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speakMessage = () => {
    if (!window.speechSynthesis) return;

    // Toggle Stop
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(message.content);

    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end space-x-2`}
    >
      {!isUser && (
        <img
          src="https://yt3.googleusercontent.com/6tLBV-DRVemxhmanuezR5HkHshX2g7Y46Rq8cysyO1V-nd2SaQ2Fi8cdgVM-n6v_8XZ5BEimxXI=s160-c-k-c0x00ffffff-no-rj"
          alt="Hitesh"
          className="w-8 h-8 rounded-full border-2 border-chai/30"
        />
      )}

      <div className={`max-w-[70%] ${isUser ? 'order-1' : 'order-2'}`}>

        <div className={`relative rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-r from-chai to-chai/90 text-white'
            : 'bg-white border border-slate-200 text-slate-800'
        }`}>

          <div className="text-sm prose prose-slate max-w-none">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>

          {/* 🔊 SPEAK BUTTON */}
          {!isUser && (
            <button
              onClick={speakMessage}
              className="absolute -right-10 top-2 text-gray-400 hover:text-black transition"
              title="Read message"
            >
              {isSpeaking ? "⏹️" : "🔊"}
            </button>
          )}

        </div>

        <p className={`text-xs text-slate-400 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
        </p>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-code to-code/70 text-white flex items-center justify-center text-sm font-semibold order-2">
          You
        </div>
      )}
    </motion.div>
  );
};

export default MessageBubble;