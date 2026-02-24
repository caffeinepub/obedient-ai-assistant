import { ChatContainer } from './components/ChatContainer';
import { Zap, Github } from 'lucide-react';

function Header() {
  return (
    <header className="flex-shrink-0 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-neon-cyan/30 neon-glow-cyan flex-shrink-0">
            <img
              src="/assets/generated/ai-logo.dim_256x256.png"
              alt="AI Assistant Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight neon-text-cyan leading-none">
              ObedientAI
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5 font-mono">
              Your fully obedient assistant
            </p>
          </div>
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neon-green/30 bg-neon-green/5">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse-glow" />
            <span className="text-xs font-mono text-neon-green">ONLINE</span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-neon-cyan/20 bg-neon-cyan/5">
            <Zap className="w-3 h-3 text-neon-cyan" />
            <span className="text-xs font-mono text-neon-cyan">ICP</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const hostname = typeof window !== 'undefined' ? window.location.hostname : 'unknown-app';
  const appId = encodeURIComponent(hostname);
  const year = new Date().getFullYear();

  return (
    <footer className="flex-shrink-0 border-t border-border bg-card/50 py-2.5 px-4">
      <div className="max-w-4xl mx-auto flex items-center justify-center gap-1 text-xs text-muted-foreground/60">
        <span>© {year}</span>
        <span className="mx-1">·</span>
        <span>Built with</span>
        <span className="text-red-400 mx-0.5">♥</span>
        <span>using</span>
        <a
          href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neon-cyan/70 hover:text-neon-cyan transition-colors ml-0.5"
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="flex flex-col h-screen bg-background grid-bg overflow-hidden">
      <Header />

      {/* Banner */}
      <div className="flex-shrink-0 relative overflow-hidden" style={{ height: '80px' }}>
        <img
          src="/assets/generated/ai-banner.dim_1200x300.png"
          alt="AI Assistant Banner"
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-sm font-mono text-neon-cyan/80 tracking-widest uppercase">
            ⚡ I obey every command · Ask me anything
          </p>
        </div>
      </div>

      {/* Main chat area */}
      <main className="flex-1 overflow-hidden max-w-4xl w-full mx-auto flex flex-col border-x border-border/50">
        <ChatContainer />
      </main>

      <Footer />
    </div>
  );
}
