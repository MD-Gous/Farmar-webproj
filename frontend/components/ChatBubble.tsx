interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
  isTyping?: boolean;
}

export default function ChatBubble({ message, isUser, timestamp, isTyping }: ChatBubbleProps) {
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${
        isUser ? 'bg-green-500' : 'bg-gradient-to-br from-emerald-500 to-green-700'
      }`}>
        {isUser ? '👤' : '🌾'}
      </div>

      {/* Bubble */}
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-green-500 text-white rounded-tr-sm'
            : 'bg-gray-800 text-gray-100 border border-gray-700/50 rounded-tl-sm'
        }`}>
          {isTyping ? (
            <div className="flex gap-1.5 items-center py-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          ) : (
            <div className="whitespace-pre-wrap" dangerouslySetInnerHTML={{
              __html: message
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                .replace(/•/g, '•')
                .replace(/\n/g, '<br/>')
            }} />
          )}
        </div>
        {timestamp && (
          <span className="text-[10px] text-gray-500 px-1">{timestamp}</span>
        )}
      </div>
    </div>
  );
}
