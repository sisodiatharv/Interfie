import type { FC } from 'react';
import type { ChatMessage } from '../../types';
import { Sparkles, User } from 'lucide-react';

interface AIChatBubbleProps {
  message: ChatMessage;
  isTyping?: boolean;
}

export const AIChatBubble: FC<AIChatBubbleProps> = ({ message, isTyping = false }) => {
  const isAI = message.role === 'ai';

  return (
    <div className={`flex gap-3 ${isAI ? 'justify-start' : 'justify-end'}`}>
      {isAI && (
        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500">
          <Sparkles size={14} className="text-white" />
        </div>
      )}

      <div
        className={`
          max-w-[75%] px-4 py-3 text-sm leading-relaxed
          ${isAI
            ? 'bg-gray-100 text-gray-900 rounded-2xl rounded-bl-md'
            : 'bg-blue-500 text-white rounded-2xl rounded-br-md'
          }
        `}
      >
        {isTyping ? (
          <div className="flex items-center gap-1 py-1 px-1">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        ) : (
          message.content
        )}
      </div>

      {!isAI && (
        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gray-200">
          <User size={14} className="text-gray-600" />
        </div>
      )}
    </div>
  );
};

export default AIChatBubble;
