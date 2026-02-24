import { useEffect, useRef } from 'react';
import { type Message, Variant_user_assistant } from '../backend';
import { Bot, User } from 'lucide-react';

interface ChatWindowProps {
  messages: Message[];
  isProcessing: boolean;
}

function MessageBubble({ message, index }: { message: Message; index: number }) {
  const isUser = message.role === Variant_user_assistant.user;

  return (
    <div
      className={`flex gap-3 message-enter ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      style={{ animationDelay: `${index * 0.03}s` }}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${
          isUser
            ? 'border-neon-cyan/40 bg-neon-cyan/10'
            : 'border-neon-green/40 bg-neon-green/10'
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-neon-cyan" />
        ) : (
          <Bot className="w-4 h-4 text-neon-green" />
        )}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[75%] md:max-w-[65%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'rounded-tr-sm bg-neon-cyan/10 border border-neon-cyan/30 neon-border-cyan text-foreground'
            : 'rounded-tl-sm bg-card border border-neon-green/30 neon-border-green'
        }`}
      >
        {isUser ? (
          <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap break-words">
            {message.content}
          </p>
        ) : (
          <div className="text-sm leading-relaxed font-mono-ai text-foreground/90 whitespace-pre-wrap break-words">
            {message.content.split('\n').map((line, i) => {
              // Bold text rendering
              const parts = line.split(/(\*\*[^*]+\*\*)/g);
              return (
                <p key={i} className={i > 0 ? 'mt-1' : ''}>
                  {parts.map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return (
                        <strong key={j} className="text-neon-green font-semibold">
                          {part.slice(2, -2)}
                        </strong>
                      );
                    }
                    if (part.startsWith('•')) {
                      return (
                        <span key={j}>
                          <span className="text-neon-cyan">•</span>
                          {part.slice(1)}
                        </span>
                      );
                    }
                    // Numbered list items
                    if (/^\d+\./.test(part)) {
                      return (
                        <span key={j}>
                          <span className="text-neon-cyan font-semibold">{part.match(/^\d+\./)?.[0]}</span>
                          {part.replace(/^\d+\./, '')}
                        </span>
                      );
                    }
                    return <span key={j}>{part}</span>;
                  })}
                </p>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-3 flex-row message-enter">
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-neon-green/40 bg-neon-green/10">
        <Bot className="w-4 h-4 text-neon-green" />
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-card border border-neon-green/30 neon-border-green px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground font-mono mr-1">thinking</span>
          <div className="w-1.5 h-1.5 rounded-full bg-neon-green typing-dot" />
          <div className="w-1.5 h-1.5 rounded-full bg-neon-green typing-dot" />
          <div className="w-1.5 h-1.5 rounded-full bg-neon-green typing-dot" />
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 py-12">
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-neon-cyan/5 border border-neon-cyan/20 flex items-center justify-center neon-glow-cyan">
          <Bot className="w-10 h-10 text-neon-cyan" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-neon-green border-2 border-background animate-pulse-glow" />
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold neon-text-cyan">AI Assistant Ready</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          I'm fully obedient and ready to help. Ask me anything — code, write, plan, explain, or create!
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 max-w-sm w-full">
        {[
          '💻 Write code for me',
          '✍️ Create content',
          '🔧 Debug my code',
          '📋 Make a plan',
        ].map((suggestion) => (
          <div
            key={suggestion}
            className="text-xs text-center px-3 py-2 rounded-lg border border-border bg-card/50 text-muted-foreground"
          >
            {suggestion}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChatWindow({ messages, isProcessing }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
    >
      {messages.length === 0 && !isProcessing ? (
        <EmptyState />
      ) : (
        <>
          {messages.map((message, index) => (
            <MessageBubble key={index} message={message} index={index} />
          ))}
          {isProcessing && <TypingIndicator />}
        </>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
