import { useState, useRef, type KeyboardEvent } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  return (
    <div className="px-4 py-3 border-t border-border bg-background/80 backdrop-blur-sm">
      <div
        className={`flex items-end gap-2 rounded-xl border bg-card transition-all duration-200 ${
          disabled
            ? 'border-border opacity-60'
            : 'border-neon-cyan/30 focus-within:border-neon-cyan/60 focus-within:shadow-neon-cyan-sm'
        }`}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={disabled}
          placeholder={disabled ? 'AI is thinking...' : 'Type your message... (Enter to send, Shift+Enter for new line)'}
          rows={1}
          className="flex-1 resize-none bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed min-h-[44px] max-h-[160px] leading-relaxed"
        />
        <button
          onClick={handleSubmit}
          disabled={disabled || !value.trim()}
          className={`flex-shrink-0 m-2 w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${
            disabled || !value.trim()
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40 hover:bg-neon-cyan/30 hover:shadow-neon-cyan-sm active:scale-95'
          }`}
          aria-label="Send message"
        >
          {disabled ? (
            <div className="w-4 h-4 border-2 border-muted-foreground/40 border-t-muted-foreground rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>
      <p className="text-xs text-muted-foreground/50 mt-1.5 text-center">
        AI responses are generated client-side · Conversation saved on-chain
      </p>
    </div>
  );
}
