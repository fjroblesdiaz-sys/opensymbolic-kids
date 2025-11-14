
import React from 'react';
import { MessageData } from '../types';

interface MessageButtonProps {
  message: MessageData;
  onClick: (message: MessageData) => void;
}

const MessageButton: React.FC<MessageButtonProps> = ({ message, onClick }) => {
  return (
    <button
      onClick={() => onClick(message)}
      className="bg-gray-700 border-2 border-gray-600 rounded-xl p-4 flex flex-col items-center justify-center aspect-square shadow-lg transform transition-all duration-200 hover:bg-gray-600 hover:shadow-cyan-500/20 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900"
      style={{'--glow-color': message.conceptronParams.color} as React.CSSProperties}
    >
      <span className="text-5xl md:text-6xl mb-2" role="img" aria-label={message.label}>{message.icon}</span>
      <span className="text-base md:text-lg font-bold text-center text-gray-200">{message.label}</span>
    </button>
  );
};

export default MessageButton;
