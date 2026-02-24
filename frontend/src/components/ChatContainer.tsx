import { useRef } from 'react';
import { Trash2, RefreshCw, Zap } from 'lucide-react';
import { ChatWindow } from './ChatWindow';
import { ChatInput } from './ChatInput';
import { useConversation } from '../hooks/useConversation';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export function ChatContainer() {
  const {
    messages,
    isLoading,
    isProcessing,
    sendMessage,
    clearConversation,
    isClearingConversation,
    refetch,
  } = useConversation();

  const isDisabled = isProcessing || isClearingConversation;

  return (
    <div className="flex flex-col h-full">
      {/* Chat toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse-glow" />
          <span className="text-xs font-mono text-muted-foreground">
            {isLoading ? 'Loading...' : `${messages.length} message${messages.length !== 1 ? 's' : ''}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Refresh */}
          <button
            onClick={() => refetch()}
            disabled={isLoading || isDisabled}
            className="p-1.5 rounded-md text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Refresh conversation"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>

          {/* Clear chat */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button
                disabled={isDisabled || messages.length === 0}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-transparent hover:border-destructive/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-card border-border">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-foreground">Clear Conversation?</AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground">
                  This will permanently delete all messages in this conversation. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-secondary text-secondary-foreground border-border hover:bg-secondary/80">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={clearConversation}
                  className="bg-destructive/20 text-destructive border border-destructive/40 hover:bg-destructive/30"
                >
                  {isClearingConversation ? 'Clearing...' : 'Clear Chat'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Chat window */}
      <ChatWindow messages={messages} isProcessing={isProcessing} />

      {/* Input */}
      <ChatInput onSend={sendMessage} disabled={isDisabled} />
    </div>
  );
}
