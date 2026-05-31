export type ViewType = 'cover' | 'tpl-1' | 'tpl-2' | 'tpl-3';

export interface ProjectData {
  id: 'sigmadle' | 'slange';
  name: string;
  url: string;
  category: string;
  tagline: string;
  emoji: string;
  glyph: string;
  description: {
    cover: string;
    klassisk: string;
    bold: string;
    premium: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
  colors: {
    klassiskGrad: string;
    boldAccent: string;
    premiumAccent: string;
  };
}

export const PORTFOLIO_PROJECTS: ProjectData[] = [
  {
    id: 'sigmadle',
    name: 'Sigmadle',
    url: 'https://sigmadle.gustav-todal.workers.dev/',
    category: 'Ordspill & Trend',
    tagline: 'Klassisk Wordle-mekanikk med moderne internett-kultur',
    emoji: '🧩',
    glyph: 'I',
    description: {
      cover: 'Sigmadle er et engasjerende ordspill bygget i klassisk Wordle-stil, gjenfortalt med tidsriktige internett-uttrykk og humor. Prosjektet demonstrerer hvordan man kan fange oppmerksomhet og skape viral språklek gjennom responsive og skalerbare interaktive webgrensesnitt.',
      klassisk: 'Et engasjerende og teknisk robust ordspill med klassisk Wordle-arkitektur. Utviklet med fokus på smidige UI-overganger og tidsriktig innhold.',
      bold: 'En frisk og direkte spill-demo. Wordle-regler kombinert med rask spillmekanikk, perfekt optimalisert for direkte oppstart.',
      premium: 'Et finslipet konseptuelt ordspill der minimalistisk design møter moderne trender, presentert i et eksklusivt og rolig grensesnitt.'
    },
    metrics: [
      { label: 'Unike Spillere', value: '1,500+' },
      { label: 'Gjennomsnittlig tid', value: '4m 12s' },
      { label: 'Suksess-rate', value: '92%' }
    ],
    colors: {
      klassiskGrad: 'from-zinc-100 to-zinc-200 text-zinc-900 border-zinc-300',
      boldAccent: 'bg-orange-600 border-orange-500 text-white hover:bg-orange-700',
      premiumAccent: 'border-[#c9a96e]/30 text-[#c9a96e] hover:bg-[#c9a96e]/10'
    }
  },
  {
    id: 'slange',
    name: 'Slange',
    url: 'https://slange.gustav-todal.workers.dev/',
    category: 'Retrospill & Mobil',
    tagline: 'Det kjente og kjære spillet Snake på norsk',
    emoji: '🐍',
    glyph: 'II',
    description: {
      cover: 'Slange er en optimalisert og fullstendig norskspråklig versjon av det tradisjonelle arkadespillet Snake. Spillet demonstrerer flytende berøringsstyring for smarttelefoner, presis logisk kollisjonshåndtering og sømløs ytelse på tvers av enheter som PC, nettbrett og mobil.',
      klassisk: 'En klassisk arkadeimplementasjon med nøyaktig rutenettstyring, optimalisert for både mobile berøringsskjermer og tastatur.',
      bold: 'Lynrask spillrespons og ren spillglede. Et teknisk solid og minimalistisk slangespill bygget for maksimal ytelse.',
      premium: 'En elegant tolkning av den velkjente klassikeren, designet med fokus på myk fysikk, subtile skyggeeffekter og tidløs retro-sjarm.'
    },
    metrics: [
      { label: 'Toppscore', value: '248 Pts' },
      { label: 'Spillrunder', value: '5,200+' },
      { label: 'Stabilitet', value: '60 FPS' }
    ],
    colors: {
      klassiskGrad: 'from-zinc-50 to-zinc-150 text-zinc-900 border-zinc-200',
      boldAccent: 'bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800',
      premiumAccent: 'border-[#c9a96e]/30 text-white hover:bg-[#c9a96e]/15'
    }
  }
];
