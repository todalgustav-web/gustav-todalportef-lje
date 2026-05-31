import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Gamepad2, 
  ExternalLink, 
  ArrowLeft, 
  MonitorPlay, 
  Maximize2, 
  Layers, 
  Grid, 
  Compass, 
  Check, 
  Info,
  ChevronRight,
  ShieldCheck,
  Flame,
  Crown
} from 'lucide-react';
import { ViewType, ProjectData, PORTFOLIO_PROJECTS } from './types';
import SigmadleMock from './components/SigmadleMock';
import SlangeMock from './components/SlangeMock';
import IframeSandbox from './components/IframeSandbox';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('cover');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Controls for opening a live preview of the real URL inside our mocked browser iframe sandbox
  const [activeSandbox, setActiveSandbox] = useState<{ url: string; title: string } | null>(null);

  // Helper to switch view with simple smooth scroll resets
  const handleViewChange = (view: ViewType) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSandbox = (url: string, title: string) => {
    setActiveSandbox({ url, title });
  };

  const handleCloseSandbox = () => {
    setActiveSandbox(null);
  };

  return (
    <div className="min-h-screen bg-zinc-150 py-8 px-4 sm:px-6 md:px-8 selection:bg-zinc-800 selection:text-white">
      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* ========================================================================= */}
          {/* ══ COVER VIEW (Forsiden) ══ */}
          {/* ========================================================================= */}
          {activeView === 'cover' && (
            <motion.div
              key="cover"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white text-zinc-950 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between border border-zinc-200/60 font-mono-dm"
            >
              {/* Cover Main Content */}
              <div className="p-6 sm:p-10 md:p-16 flex flex-col gap-12">
                
                {/* Header Tag and Portfolio Num */}
                <div className="flex justify-between items-start">
                  <div className="text-[10px] tracking-[0.25em] text-zinc-400 font-semibold uppercase border border-zinc-200 rounded px-3 py-1.5 bg-neutral-50 flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-zinc-400 animate-spin" style={{ animationDuration: '6s' }} />
                    Utvalgte Bedriftsmaler
                  </div>
                  <span className="text-xs text-zinc-300 font-bold tracking-[0.15em] hidden sm:block">
                    PROSJEKTUTVALG & DESIGNMALER
                  </span>
                </div>

                {/* Main Hero Header */}
                <div className="space-y-4">
                  <h1 className="font-serif-garamond text-6xl sm:text-7xl md:text-8xl font-light leading-none tracking-tight text-zinc-900">
                    Gustav<br />Todal
                  </h1>
                  <p className="font-mono-dm text-xxs sm:text-xs text-zinc-500 uppercase tracking-widest flex items-center gap-2 flex-wrap">
                    <span>Fullstack-utvikling</span>
                    <span className="text-zinc-200 select-none">•</span>
                    <span>Moderne Webdesign</span>
                    <span className="text-zinc-200 select-none">•</span>
                    <span>Skalerbare løsninger</span>
                  </p>
                </div>

                {/* Template Layout Selector (Styles) */}
                <div className="space-y-3">
                  <p className="text-[10px] tracking-widest text-zinc-400 uppercase font-bold">
                    hva jeg kan tilby til deg (klikk på en mal for å se hva slags nettsider jeg kan bygge for din bedrift):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'tpl-1', name: 'Klassisk', desc: 'Elegant og minimalistisk løsning ideell for tradisjonelle bedrifter og tjenester' },
                      { id: 'tpl-2', name: 'Bold', desc: 'Sporty, moderne og høy-kontrast designmal for aktive merkevarer' },
                      { id: 'tpl-3', name: 'Premium Mørk', desc: 'Eksklusiv mørk stil med gullfargede detaljer for premium tids- og livsstilsprodukter' },
                    ].map((tpl) => (
                      <button
                        key={tpl.id}
                        onClick={() => handleViewChange(tpl.id as ViewType)}
                        className="group flex flex-col items-start gap-1 justify-between text-left p-4 rounded-xl border border-zinc-200/50 hover:border-zinc-900 bg-zinc-50/50 hover:bg-white active:bg-zinc-50 transition-all duration-300 cursor-pointer shadow-xs hover:shadow-md"
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="text-xs font-bold uppercase tracking-wider text-zinc-800 group-hover:text-zinc-950">
                            {tpl.name}
                          </span>
                          <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-950 transition-transform group-hover:translate-x-1" />
                        </div>
                        <span className="text-xxs text-zinc-400 group-hover:text-zinc-500 max-w-[200px]">
                          {tpl.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* ========================================================================= */}
                {/* ══ THEME LINK SECTION: SLANGE NEXT TO SIGMADLE ══ */}
                {/* ========================================================================= */}
                <div className="space-y-6 pt-4 border-t border-dashed border-zinc-200">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <h2 className="font-serif-garamond text-2xl font-semibold text-zinc-900 flex items-center gap-2">
                        <Gamepad2 className="w-5 h-5 text-zinc-500" /> Interaktive Prosjekter
                      </h2>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        Alle applikasjoner er deployet som høytytende mikrotjenester på Cloudflare Workers. Test dem direkte i rammen under eller åpne dem i en ny fane.
                      </p>
                    </div>
                  </div>

                  {/* Dual Grid Layout containing custom card mockups */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {PORTFOLIO_PROJECTS.map((proj) => (
                      <div 
                        key={proj.id}
                        className="border border-zinc-200 rounded-xl p-5 bg-zinc-50/40 hover:bg-zinc-50 flex flex-col justify-between gap-6 transition-all duration-300"
                      >
                        {/* Upper card info and metadata */}
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] text-zinc-400 uppercase font-semibold tracking-widest px-2.5 py-1 bg-white border border-zinc-200 rounded">
                              {proj.category}
                            </span>
                            <div className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-900 cursor-pointer" onClick={() => handleOpenSandbox(proj.url, proj.name)}>
                              <span className="text-xxs underline font-bold tracking-tight">test her 🖥️</span>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-serif-garamond text-3xl font-medium tracking-tight text-zinc-900">
                              {proj.name}
                            </h3>
                            <p className="text-[11px] font-semibold text-zinc-500 italic mt-0.5">
                              {proj.tagline}
                            </p>
                          </div>

                          <p className="text-xs leading-relaxed text-zinc-650 font-sans">
                            {proj.description.cover}
                          </p>
                        </div>



                        {/* Tactical CTAs to trigger original worker nodes */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            onClick={() => handleOpenSandbox(proj.url, proj.name)}
                            className="bg-zinc-900 hover:bg-zinc-800 text-white text-xxs tracking-wider uppercase font-bold py-3 text-center cursor-pointer transition-all duration-200 flex items-center justify-center gap-1.5 rounded-lg active:scale-98"
                          >
                            <MonitorPlay className="w-3.5 h-3.5" /> test her
                          </button>
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white hover:bg-zinc-50 text-zinc-950 border border-zinc-300 text-xxs tracking-wider uppercase font-bold py-3 text-center transition-all duration-200 flex items-center justify-center gap-1.5 rounded-lg hover:border-zinc-400 active:scale-98"
                          >
                            <span>åpne i ny fane ↗</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

              {/* Cover Bottom Footer */}
              <div className="bg-zinc-950 p-6 sm:px-10 md:px-16 flex justify-between items-center text-xs text-white/50 border-t border-white/5">
                <span>GUSTAV TODAL</span>
                <span className="hidden sm:inline font-mono">UTVIKLET PÅ CLOUDFLARE WORKERS / REACT / VITE</span>
                <span>© 2026</span>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* ══ STYLES TEMPLATE 1: KLASSISK ══ */}
          {/* ========================================================================= */}
          {activeView === 'tpl-1' && (
            <motion.div
              key="tpl-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4 font-sans-pj text-zinc-800"
            >
              {/* Back Bar Header Nav */}
              <button 
                onClick={() => handleViewChange('cover')}
                className="back-bar self-start flex items-center gap-2 cursor-pointer bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-600 px-4 py-2 rounded-xl transition-all font-mono-dm text-xs uppercase"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                <span>← Tilbake til forsiden</span>
              </button>

              <div className="bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden shadow-sm flex flex-col gap-px bg-stone-200">
                
                {/* Navbar */}
                <nav className="bg-stone-50 border-b border-stone-200 px-6 py-5 flex justify-between items-center">
                  <div className="font-serif-garamond text-2xl font-bold tracking-tight text-stone-900">Maison AS</div>
                  <div className="hidden sm:flex gap-8 text-xs font-semibold uppercase tracking-wider text-stone-500">
                    <span className="hover:text-stone-900 cursor-pointer">Tjenester</span>
                    <span className="hover:text-stone-900 cursor-pointer">Om oss</span>
                    <span className="hover:text-stone-900 cursor-pointer">Kontakt</span>
                  </div>
                  <button className="bg-stone-900 hover:bg-stone-800 text-white text-xxs font-bold tracking-widest uppercase px-4 py-2.5 rounded transition-colors cursor-pointer">
                    Kom i gang
                  </button>
                </nav>

                {/* Hero section */}
                <header className="bg-stone-50 p-6 sm:p-12 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div className="space-y-6">
                    <p className="text-xxs tracking-[0.2em] font-bold text-stone-400 uppercase">
                      Tydelige digitale strukturer
                    </p>
                    <h1 className="font-serif-garamond text-4xl sm:text-5xl leading-tight font-light text-stone-900">
                      Vi bygger <br /><em className="italic font-medium">fremtidens</em><br />virksomhet
                    </h1>
                    <p className="text-sm text-stone-500 leading-relaxed font-sans">
                      En moderne og trygg nettside skreddersydd spesifikt for ditt formål. Tydelig kommunikasjon, presis kode og resultater som synes.
                    </p>
                    <div className="flex gap-3">
                      <button className="bg-stone-950 hover:bg-stone-800 text-white text-xxs uppercase tracking-wider font-bold px-4 py-3 rounded cursor-pointer">
                        Se tjenester
                      </button>
                      <button className="bg-transparent hover:bg-stone-100 text-stone-800 border border-stone-300 text-xxs uppercase tracking-wider font-bold px-4 py-3 rounded cursor-pointer">
                        Ta kontakt
                      </button>
                    </div>
                  </div>

                  {/* Right abstract layout decorations with orbital shape representation */}
                  <div className="aspect-[4/3] bg-stone-100 rounded-xl border border-stone-200 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute w-44 h-44 rounded-full bg-stone-200/50 -top-10 -right-10 animate-pulse" />
                    <div className="absolute w-24 h-24 rounded-full bg-stone-300/40 bottom-10 left-10" />
                    <span className="text-xxs text-stone-400 uppercase tracking-widest font-mono-dm">Moderne Kunstnerisk Illustrasjon</span>
                  </div>
                </header>

                {/* Stats row list */}
                <div className="bg-stone-50 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 border-t border-b border-stone-200">
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <span className="font-serif-garamond text-4xl font-light text-stone-900">120+</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mt-1">Fornøyde kunder</span>
                  </div>
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <span className="font-serif-garamond text-4xl font-light text-stone-900">8 år</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mt-1">Erfaring</span>
                  </div>
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <span className="font-serif-garamond text-4xl font-light text-stone-900">98%</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mt-1">Tilfredshet</span>
                  </div>
                </div>

                {/* Services Section */}
                <section className="bg-stone-50 p-6 sm:p-12 md:p-16 space-y-10">
                  <div className="flex justify-between items-end border-b border-stone-200 pb-5">
                    <h2 className="font-serif-garamond text-3xl font-light text-stone-900">Våre Tjenester</h2>
                    <span className="text-xxs uppercase font-bold tracking-wider text-stone-400 cursor-pointer hover:text-stone-800">Se alle tjenester →</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      { num: '01', title: 'Strategi', desc: 'Vi analyserer, posisjonerer og legger til rette for solid digital vekst.' },
                      { num: '02', title: 'Design', desc: 'Merkevarebygging, design-komposisjoner og visualiseringer med identitet.' },
                      { num: '03', title: 'Utvikling', desc: 'Nøyaktige kodeløsninger som sikrer overlegen ytelse på alle skjermer.' },
                    ].map((serv, sIdx) => (
                      <div key={sIdx} className="bg-white border border-stone-200 rounded-lg p-6 space-y-3 relative overflow-hidden group hover:shadow-md transition-all duration-300">
                        <span className="text-xxs font-mono-dm text-stone-300 block">{serv.num}</span>
                        <h3 className="font-serif-garamond text-xl font-medium text-stone-900">{serv.title}</h3>
                        <p className="text-xs text-stone-550 leading-relaxed font-sans">{serv.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Footer */}
                <footer className="bg-stone-950 p-8 sm:px-12 md:px-16 flex flex-col sm:flex-row justify-between items-center gap-6 text-xs text-stone-400">
                  <div className="font-serif-garamond text-xl font-bold tracking-wider text-white">Maison AS</div>
                  <div className="flex gap-6 uppercase tracking-wider font-semibold text-stone-500 text-xxs">
                    <span className="hover:text-white cursor-pointer">Personvern</span>
                    <span className="hover:text-white cursor-pointer">Vilkår</span>
                    <span className="hover:text-white cursor-pointer">Informasjonskapsler</span>
                  </div>
                  <div className="text-stone-600 font-mono text-center sm:text-right">
                    © 2026 Maison AS. Utviklet av Gustav Todal.
                  </div>
                </footer>

              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* ══ STYLES TEMPLATE 2: BOLD ══ */}
          {/* ========================================================================= */}
          {activeView === 'tpl-2' && (
            <motion.div
              key="tpl-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4 font-sans-pj text-white selection:bg-[#ff3c00] selection:text-white"
            >
              {/* Back Bar Header Nav */}
              <button 
                onClick={() => handleViewChange('cover')}
                className="back-bar self-start flex items-center gap-2 cursor-pointer bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white px-4 py-2 rounded-xl transition-all font-sans-bebas tracking-wider text-sm uppercase"
              >
                <ArrowLeft className="w-4 h-4 text-[#ff3c00]" />
                <span>← TILBAKE TIL FORSIDEN</span>
              </button>

              <div className="bg-[#0b0b0d] border-2 border-[#ff3c00]/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col gap-px bg-zinc-900/40">
                
                {/* Navbar */}
                <nav className="bg-[#0d0d0f] border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                  <div className="font-sans-bebas text-3xl tracking-widest text-[#ff3c00]">BEDRIFT</div>
                  <div className="hidden sm:flex gap-8 text-sm font-black uppercase tracking-wider text-zinc-400">
                    <span className="hover:text-white cursor-pointer">TILBUD</span>
                    <span className="hover:text-white cursor-pointer">OSS</span>
                    <span className="hover:text-white cursor-pointer">KONTAKT</span>
                  </div>
                  <button className="bg-[#ff3c00] hover:bg-[#cc3000] text-white text-xs font-black tracking-widest uppercase px-5 py-2.5 rounded-none transition-transform active:scale-95 cursor-pointer">
                    KOM I GANG →
                  </button>
                </nav>

                {/* Hero Section */}
                <header className="relative bg-[#0d0d10] p-6 sm:p-12 md:p-16 overflow-hidden flex flex-col md:flex-row gap-10 items-center justify-between">
                  <div className="absolute inset-0 bg-radial-gradient(ellipse at 80% 50%, #ff3c000c 0%, transparent 70%) pointer-events-none" />
                  
                  <div className="space-y-6 max-w-lg z-10">
                    <p className="text-xs tracking-[0.25em] font-black text-[#ff3c00] uppercase">
                      NESTE GENERASJONS KRAFT
                    </p>
                    <h1 className="font-sans-bebas text-6xl sm:text-7xl leading-none text-white tracking-wide uppercase">
                      VI GJØR <br />DIN <br /><span className="text-[#ff3c00]">BEDRIFT</span> <br />STØRRE
                    </h1>
                    <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                      Resultatdrevet design og nådeløs systemutvikling som sprenger grensene for tradisjonell webløsning. Vi tar ingen snarveier.
                    </p>
                    <div className="flex gap-3">
                      <button className="bg-[#ff3c00] hover:bg-[#cc3000] text-white text-xs uppercase tracking-widest font-black px-6 py-3.5 transition-colors cursor-pointer">
                        SE ALT ARBEID
                      </button>
                      <button className="bg-transparent hover:bg-zinc-800 text-white border border-zinc-700 text-xs uppercase tracking-widest font-black px-6 py-3.5 transition-colors cursor-pointer">
                        KONTAKT OSS NÅ
                      </button>
                    </div>
                  </div>

                  {/* High-Contrast Orbital shape display */}
                  <div className="aspect-square w-64 md:w-80 bg-black/60 rounded-none border border-zinc-800 relative overflow-hidden flex items-center justify-center z-10 p-4">
                    <div className="absolute w-56 h-56 rounded-full border border-[#ff3c00]/15 animate-spin" style={{ animationDuration: '15s' }} />
                    <div className="absolute w-36 h-36 rounded-full border border-zinc-800 animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
                    <span className="font-sans-bebas text-lg text-zinc-500 tracking-widest">KRAFTIG DESIGN</span>
                  </div>
                </header>

                {/* Energy Stats Slider bar */}
                <div className="bg-[#ff3c00] text-white grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ff5c26] uppercase">
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <span className="font-sans-bebas text-5xl font-black">200+</span>
                    <span className="text-[10px] font-bold tracking-widest text-orange-200 mt-1">Prosjekter levert</span>
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <span className="font-sans-bebas text-5xl font-black">10 år</span>
                    <span className="text-[10px] font-bold tracking-widest text-orange-200 mt-1">Sertifisert erfaring</span>
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <span className="font-sans-bebas text-5xl font-black">40M+</span>
                    <span className="text-[10px] font-bold tracking-widest text-orange-200 mt-1">Generert omsetning</span>
                  </div>
                </div>

                {/* What We Do section */}
                <section className="bg-[#0c0c0e] p-6 sm:p-12 md:p-16 space-y-10 border-t border-zinc-800">
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-5">
                    <h2 className="font-sans-bebas text-4xl tracking-wider uppercase text-white">HVA VI GJØR</h2>
                    <span className="text-[#ff3c00] text-xs font-black tracking-widest cursor-pointer hover:underline">SE ALT HVA VI GJØR →</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      { icon: '🚀', title: 'STRATEGI', desc: 'Vi knuser konkurrentene dine ved å optimalisere din merkevare og markedsandel.' },
                      { icon: '🔥', title: 'DESIGN', desc: 'Brukergrensesnitt og rå visuell råhet i verdensklasse som skaper oppmerksomhet.' },
                      { icon: '⚡', title: 'UTVIKLING', desc: 'Raske, lynhurtige webtjenester bygget på moderne arkitektur uten unødvendig bloat.' },
                    ].map((serv, sIdx) => (
                      <div key={sIdx} className="bg-[#121215] border border-zinc-800 rounded-none p-6 space-y-4 hover:border-[#ff3c00]/50 transition-all duration-200">
                        <div className="text-3xl">{serv.icon}</div>
                        <h3 className="font-sans-bebas text-2xl tracking-wide text-white">{serv.title}</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed font-sans">{serv.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>



                {/* Footer Footer */}
                <footer className="bg-black p-8 sm:px-12 md:px-16 flex flex-col sm:flex-row justify-between items-center gap-6 text-xs text-zinc-500 border-t border-zinc-900 font-sans-bebas tracking-widest">
                  <div className="text-2xl text-white">BEDRIFT</div>
                  <div className="flex gap-6 font-bold text-zinc-600 text-sm">
                    <span className="hover:text-white cursor-pointer">REGLER</span>
                    <span className="hover:text-white cursor-pointer">BETINGELSER</span>
                  </div>
                  <div className="text-zinc-700 text-center text-sm">
                    © 2026 GUSTAV TODAL. NO RIGHTS RESERVED. BOLD IN STYLE.
                  </div>
                </footer>

              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* ══ STYLES TEMPLATE 3: PREMIUM MØRK ══ */}
          {/* ========================================================================= */}
          {activeView === 'tpl-3' && (
            <motion.div
              key="tpl-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4 font-sans-pj text-[#f0ede8] selection:bg-[#c9a96e] selection:text-[#0c0c0e]"
            >
              {/* Back Bar Header Nav */}
              <button 
                onClick={() => handleViewChange('cover')}
                className="back-bar self-start flex items-center gap-2 cursor-pointer bg-[#141418] border border-[#c9a96e]/15 text-[#c9a96e] hover:text-white px-4 py-2 rounded-xl transition-all font-serif-garamond text-xs italic tracking-wider uppercase"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#c9a96e]" />
                <span>← Gå tilbake til forsiden</span>
              </button>

              <div className="bg-[#0c0c0e] border border-[#c9a96e]/20 rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col gap-px bg-zinc-950">
                
                {/* Navbar */}
                <nav className="bg-[#0c0c0e] border-b border-[#c9a96e]/10 px-6 py-6 flex justify-between items-center">
                  <div className="font-serif-garamond text-3xl font-bold tracking-widest text-[#f0ede8]">Maison AS</div>
                  <div className="hidden sm:flex gap-8 text-xxs font-bold uppercase tracking-[0.2em] text-[#888]">
                    <span className="hover:text-white cursor-pointer transition-colors">Tjenester</span>
                    <span className="hover:text-white cursor-pointer transition-colors">Om oss</span>
                    <span className="hover:text-white cursor-pointer transition-colors">Prosjekter</span>
                    <span className="hover:text-white cursor-pointer transition-colors">Kontakt</span>
                  </div>
                  <button className="bg-transparent border border-[#c9a96e]/40 hover:bg-[#c9a96e]/10 text-[#c9a96e] text-xxs font-bold tracking-[0.15em] uppercase px-4 py-2.5 transition-all cursor-pointer">
                    Ta kontakt
                  </button>
                </nav>

                {/* Hero section */}
                <header className="relative bg-[#0c0c0e] p-6 sm:p-12 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center border-b border-[#c9a96e]/10">
                  <div className="absolute inset-0 bg-radial-gradient(ellipse at 100% 0%, #c9a96e0a 0%, transparent 60%) pointer-events-none" />
                  
                  <div className="space-y-6 z-10">
                    <p className="text-[9px] tracking-[0.3em] font-bold text-[#c9a96e] uppercase">
                      Eksklusivt digitalt håndverk
                    </p>
                    <h1 className="font-serif-garamond text-5xl sm:text-6xl leading-tight font-light text-white">
                      Presisjon i<br />hvert<br /><em className="italic text-[#c9a96e] font-semibold">detalj</em>
                    </h1>
                    <p className="text-xs text-[#888] leading-relaxed font-sans">
                      Vi smir minimalistiske opplevelser for visjonære aktører som ikke går på kompromiss med kvalitet. Skreddersydd i alle ledd fra sanselige valg til urokkelig ytelse.
                    </p>
                    <div className="flex gap-3">
                      <button className="bg-[#c9a96e] hover:bg-[#e0c080] text-[#0c0c0e] text-xxs uppercase tracking-[0.1em] font-semibold px-5 py-3.5 transition-all cursor-pointer">
                        Se vårt arbeid
                      </button>
                      <button className="bg-transparent hover:bg-white/5 border border-zinc-800 text-white text-xxs uppercase tracking-[0.15em] font-semibold px-5 py-3.5 transition-all cursor-pointer">
                        Ta kontakt
                      </button>
                    </div>
                  </div>

                  {/* Elegant gold radial visual */}
                  <div className="aspect-[4/3] bg-[#121216] border border-[#c9a96e]/10 rounded-lg relative overflow-hidden flex items-center justify-center">
                    <div className="absolute w-44 h-44 rounded-full bg-radial-gradient(#c9a96e0e 0%, transparent 70%) animate-pulse" />
                    <div className="absolute w-32 h-32 rounded-full border border-[#c9a96e]/5 bottom-5 right-5 animate-spin" style={{ animationDuration: '30s' }} />
                    <span className="text-[10px] text-[#c9a96e] uppercase tracking-[0.2em] font-serif-garamond italic">ESTETISK HARMONI</span>
                  </div>
                </header>

                {/* Gilded premium metrics */}
                <div className="bg-[#09090b] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#c9a96e]/10 border-b border-[#c9a96e]/10">
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <span className="font-serif-garamond text-4xl font-light text-[#c9a96e]">85+</span>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#555] mt-1">Eksklusive klienter</span>
                  </div>
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <span className="font-serif-garamond text-4xl font-light text-[#c9a96e]">12 år</span>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#555] mt-1">Erfaring i bransjen</span>
                  </div>
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <span className="font-serif-garamond text-4xl font-light text-[#c9a96e]">100%</span>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#555] mt-1">Skreddersydd løsning</span>
                  </div>
                </div>

                {/* Premium services section */}
                <section className="bg-[#0c0c0e] p-6 sm:p-12 md:p-16 space-y-10 border-b border-[#c9a96e]/10">
                  <div className="flex justify-between items-end border-b border-[#c9a96e]/10 pb-5">
                    <h2 className="font-serif-garamond text-3xl font-light text-white">Våre Tjenester</h2>
                    <span className="text-xxs uppercase font-semibold tracking-widest text-[#c9a96e] cursor-pointer hover:text-white transition-colors">SE ALLE →</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-sans">
                    {[
                      { num: 'I', title: 'Merkevare', desc: 'Vi former den visuelle og sanselige identiteten som formidler dyp sjel og ubestridelig verdi.' },
                      { num: 'II', title: 'Nettside', desc: 'Tidløst design og plettfrie overganger skapt for krevende og kresne målgrupper.' },
                      { num: 'III', title: 'Innhold', desc: 'Eksklusiv fotografering, formfulle tekster og filmatisk innhold tilpasset dine flater.' },
                    ].map((serv, sIdx) => (
                      <div key={sIdx} className="bg-[#111114] border border-[#c9a96e]/5 rounded p-6 space-y-4 hover:border-[#c9a96e]/30 transition-colors duration-300">
                        <span className="text-xxs font-serif-garamond text-[#c9a96e] block italic font-semibold">{serv.num}</span>
                        <h3 className="font-serif-garamond text-lg font-medium text-white tracking-wide">{serv.title}</h3>
                        <p className="text-xs text-[#888] leading-relaxed font-sans">{serv.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Footer Footer */}
                <footer className="bg-[#050507] p-8 sm:px-12 md:px-16 flex flex-col sm:flex-row justify-between items-center gap-6 text-xxs text-[#444] border-t border-[#c9a96e]/5 font-serif-garamond italic tracking-widest">
                  <div className="text-xl text-white font-normal not-italic tracking-[0.15em]">Maison AS</div>
                  <div className="flex gap-6 uppercase tracking-[0.2em] font-semibold text-zinc-600 not-italic">
                    <span className="hover:text-[#c9a96e] cursor-pointer transition-colors">Personvern</span>
                    <span className="hover:text-[#c9a96e] cursor-pointer transition-colors">Vilkår</span>
                    <span className="hover:text-[#c9a96e] cursor-pointer transition-colors">Kapsler</span>
                  </div>
                  <div className="not-italic text-center text-stone-700 font-sans">
                    © 2026 MAISON AS. ALL RIGHTS SECURED. DESIGNED BY GUSTAV TODAL.
                  </div>
                </footer>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ========================================================================= */}
      {/* ══ MOCK SAFARI/CHROME PORTABLE SANDBOX BROWSER MODAL iframe ══ */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeSandbox && (
          <IframeSandbox
            url={activeSandbox.url}
            title={activeSandbox.title}
            theme={activeView}
            onClose={handleCloseSandbox}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
