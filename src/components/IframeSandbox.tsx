import { motion } from 'motion/react';
import { X, ExternalLink, RefreshCw, ChevronLeft, ShieldAlert } from 'lucide-react';

interface IframeSandboxProps {
  url: string;
  title: string;
  theme: 'cover' | 'klassisk' | 'bold' | 'premium';
  onClose: () => void;
}

export default function IframeSandbox({ url, title, theme, onClose }: IframeSandboxProps) {
  const handleOpenNewTab = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Theme design configs for the mock browser frame
  const themeClasses = {
    cover: {
      overlay: 'bg-zinc-900/60 backdrop-blur-sm',
      window: 'bg-white border border-zinc-200 shadow-2xl font-mono-dm',
      header: 'bg-zinc-50 border-b border-zinc-200 px-4 py-2.5 flex items-center justify-between',
      urlBar: 'bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-600 rounded px-4 py-1 text-xs select-all text-center max-w-sm w-full mx-auto font-mono-dm',
      buttonPrimary: 'bg-zinc-900 text-white text-xs px-3 py-1.5 rounded font-mono-dm flex items-center gap-1 hover:bg-zinc-800'
    },
    klassisk: {
      overlay: 'bg-stone-900/40 backdrop-blur-md',
      window: 'bg-stone-50 border border-stone-300 shadow-xl font-sans-pj',
      header: 'bg-stone-100 border-b border-stone-200 px-5 py-3 flex items-center justify-between',
      urlBar: 'bg-[#faf9f6] border border-stone-300 text-stone-700 rounded-md px-4 py-1 text-xs select-all text-center max-w-md w-full mx-auto font-serif-garamond italic',
      buttonPrimary: 'bg-stone-900 text-white text-xs px-4 py-2 rounded-md font-sans-pj uppercase tracking-wider flex items-center gap-1.5 hover:bg-stone-800 font-medium'
    },
    bold: {
      overlay: 'bg-black/90 backdrop-blur-sm',
      window: 'bg-black border-2 border-[#ff3c00] shadow-[0_0_50px_rgba(255,60,0,0.15)] font-sans-bebas',
      header: 'bg-[#121212] border-b-2 border-[#ff3c00]/30 px-6 py-4 flex items-center justify-between',
      urlBar: 'bg-black border border-[#ff3c00]/50 text-white focus:border-[#ff3c00]/100 px-4 py-1 text-sm tracking-widest text-center max-w-md w-full mx-auto font-mono',
      buttonPrimary: 'bg-[#ff3c00] text-white text-sm px-5 py-2.5 font-black uppercase tracking-wider flex items-center gap-2 hover:bg-[#cc3000] active:scale-95 transition-transform duration-100'
    },
    premium: {
      overlay: 'bg-[#08080a]/90 backdrop-blur-lg',
      window: 'bg-[#0c0c0e] border border-[#c9a96e]/30 shadow-[0_25px_60px_rgba(0,0,0,0.8)] font-sans-pj',
      header: 'bg-[#141418] border-b border-[#c9a96e]/15 px-6 py-4.5 flex items-center justify-between',
      urlBar: 'bg-[#09090b] border border-[#c9a96e]/15 text-[#c9a96e] rounded px-4 py-1 text-xs select-all text-center max-w-md w-full mx-auto font-serif-garamond italic tracking-wide',
      buttonPrimary: 'bg-transparent border border-[#c9a96e] text-[#c9a96e] text-xs px-4 py-2 rounded font-sans-pj uppercase tracking-widest flex items-center gap-2 hover:bg-[#c9a96e]/15'
    }
  };

  const currentTheme = themeClasses[theme];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 ${currentTheme.overlay}`}
    >
      <motion.div
        initial={{ scale: 0.95, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className={`w-full h-full max-w-6xl rounded-xl overflow-hidden flex flex-col ${currentTheme.window}`}
      >
        {/* Mock Browser Header Utilities */}
        <div className={currentTheme.header}>
          {/* Mock Red/Yellow/Green Window Dots */}
          <div className="flex items-center gap-2 min-w-[70px]">
            <button
              onClick={onClose}
              className="w-3.5 h-3.5 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center text-rose-950 font-bold transition-all cursor-pointer shadow-sm group"
              title="Lukk forhåndsvisning"
            >
              <X className="w-1.5 h-1.5 group-hover:scale-110" />
            </button>
            <div className="w-3.5 h-3.5 rounded-full bg-amber-500/80" />
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/80" />
          </div>

          {/* URL Secure Field bar */}
          <div className={currentTheme.urlBar}>
            <span className="opacity-40 select-none mr-1">🔒</span> {url}
          </div>

          {/* Custom controls & external triggers */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenNewTab}
              className={currentTheme.buttonPrimary}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Åpne eksternt</span>
            </button>
            <button
              onClick={onClose}
              className={`p-1.5 rounded-full transition-all text-zinc-400 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer`}
              title="Avslutt"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Warning notification bar regarding Iframe Sandbox Limits */}
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-center justify-between text-amber-500 gap-3 text-xxs sm:text-xs">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span>
              <strong>Sikkerhetsvarsel:</strong> Noen nettlesere og nettsteder blokkerer direkte visning i rammer (iframe). Hvis siden under ikke vises, klikker du her:
            </span>
          </div>
          <button 
            onClick={handleOpenNewTab}
            className="flex-shrink-0 bg-amber-500 text-zinc-950 font-bold px-2 py-0.5 rounded text-xxs hover:bg-amber-400 active:scale-95 transition-all cursor-pointer"
          >
            Åpne direkte ↗
          </button>
        </div>

        {/* Main Content Workspace - Frame */}
        <div className="flex-1 bg-white relative">
          <iframe
            src={url}
            title={title}
            className="w-full h-full border-none"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            loading="lazy"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
