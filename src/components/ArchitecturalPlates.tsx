import type { CategoryId } from '../data/vetroData';

interface ArchitecturalPlateProps {
  categoryId: CategoryId;
  className?: string;
  strokeColor?: string;
}

/**
 * Bespoke architectural furniture elevation drawings for each of Vetro's 8 categories.
 * Drafted with fine European studio linework for category cards, mega-menu thumbnails, and catalogue headers.
 */
export function ArchitecturalElevation({
  categoryId,
  className = 'w-full h-full',
  strokeColor = 'currentColor',
}: ArchitecturalPlateProps) {
  switch (categoryId) {
    case 'fixed-tables':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="20" y1="130" x2="220" y2="130" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.8" />
          {/* Tabletop beveled profile */}
          <rect x="30" y="54" width="180" height="10" rx="5" stroke={strokeColor} strokeWidth="1.5" />
          <line x1="38" y1="64" x2="202" y2="64" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          {/* Twin fluted pedestal legs */}
          <rect x="64" y="64" width="32" height="66" rx="4" stroke={strokeColor} strokeWidth="1.4" />
          <line x1="72" y1="66" x2="72" y2="128" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="80" y1="66" x2="80" y2="128" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="88" y1="66" x2="88" y2="128" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="0.9" />

          <rect x="144" y="64" width="32" height="66" rx="4" stroke={strokeColor} strokeWidth="1.4" />
          <line x1="152" y1="66" x2="152" y2="128" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="160" y1="66" x2="160" y2="128" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="168" y1="66" x2="168" y2="128" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="0.9" />
          {/* Minimalist dimension guide */}
          <line x1="30" y1="36" x2="210" y2="36" stroke={strokeColor} strokeOpacity="0.28" strokeWidth="0.8" strokeDasharray="3 3" />
          <line x1="30" y1="32" x2="30" y2="40" stroke={strokeColor} strokeOpacity="0.35" strokeWidth="0.8" />
          <line x1="210" y1="32" x2="210" y2="40" stroke={strokeColor} strokeOpacity="0.35" strokeWidth="0.8" />
        </svg>
      );

    case 'extension-tables':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="18" y1="130" x2="222" y2="130" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.8" />
          {/* Left & Right sliding top leaves */}
          <rect x="24" y="56" width="68" height="9" rx="2" stroke={strokeColor} strokeWidth="1.5" />
          <rect x="148" y="56" width="68" height="9" rx="2" stroke={strokeColor} strokeWidth="1.5" />
          {/* Center synchronized extension leaf */}
          <rect x="96" y="56" width="48" height="9" rx="1.5" stroke={strokeColor} strokeWidth="1.4" strokeDasharray="4 2.5" />
          {/* Expanding motion arrows */}
          <path d="M84 40 H52 M56 36 L52 40 L56 44" stroke={strokeColor} strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M156 40 H188 M184 36 L188 40 L184 44" stroke={strokeColor} strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
          {/* Architectural angled trestle base */}
          <path d="M62 65 L48 130" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M74 65 L92 130" stroke={strokeColor} strokeWidth="1.3" strokeOpacity="0.65" strokeLinecap="round" />
          <path d="M178 65 L192 130" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M166 65 L148 130" stroke={strokeColor} strokeWidth="1.3" strokeOpacity="0.65" strokeLinecap="round" />
          {/* Sub-frame track */}
          <rect x="60" y="65" width="120" height="6" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
        </svg>
      );

    case 'occasional-furniture':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="20" y1="130" x2="220" y2="130" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.8" />
          {/* Sculptural curved sideboard */}
          <rect x="34" y="64" width="172" height="56" rx="12" stroke={strokeColor} strokeWidth="1.5" />
          {/* Stone top slab line */}
          <line x1="36" y1="73" x2="204" y2="73" stroke={strokeColor} strokeWidth="1.2" />
          {/* Vertical door panels */}
          <line x1="66" y1="73" x2="66" y2="120" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
          <line x1="102" y1="73" x2="102" y2="120" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
          <line x1="138" y1="73" x2="138" y2="120" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
          <line x1="174" y1="73" x2="174" y2="120" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
          {/* Recessed plinth */}
          <rect x="48" y="120" width="144" height="10" stroke={strokeColor} strokeWidth="1.3" />
          {/* Minimalist travertine bowl detail on top */}
          <path d="M150 50 C150 60 176 60 176 50 Z" stroke={strokeColor} strokeOpacity="0.6" strokeWidth="1.2" />
        </svg>
      );

    case 'dining-chairs':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="40" y1="134" x2="200" y2="134" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.8" />
          {/* Curved enveloping backrest */}
          <path d="M84 44 C84 34 156 34 156 44 L154 74 C154 80 86 80 86 74 Z" stroke={strokeColor} strokeWidth="1.5" />
          {/* Cushioned seat */}
          <rect x="78" y="84" width="84" height="12" rx="5" stroke={strokeColor} strokeWidth="1.5" />
          {/* Tapered timber legs */}
          <path d="M88 96 L82 134" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M152 96 L158 134" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M98 96 L96 130" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M142 96 L144 130" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
          {/* Backrest rail */}
          <path d="M88 76 V84 M152 76 V84" stroke={strokeColor} strokeWidth="1.3" />
        </svg>
      );

    case 'occasional-chairs':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="36" y1="132" x2="204" y2="132" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.8" />
          {/* Generous boucle lounge shell */}
          <path d="M68 78 C64 46 176 46 172 78" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M64 78 C60 106 72 114 88 114 H152 C168 114 180 106 176 78" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          {/* Deep seat cushion */}
          <rect x="78" y="86" width="84" height="18" rx="9" stroke={strokeColor} strokeOpacity="0.7" strokeWidth="1.3" />
          {/* Sculptural timber sled legs */}
          <path d="M82 114 L76 132" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M158 114 L164 132" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="78" y1="124" x2="162" y2="124" stroke={strokeColor} strokeOpacity="0.4" strokeWidth="1" />
        </svg>
      );

    case 'bar-stools':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="56" y1="138" x2="184" y2="138" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.8" />
          {/* Low architectural curved backrest */}
          <path d="M90 42 C90 36 150 36 150 42 L148 56 C148 61 92 61 92 56 Z" stroke={strokeColor} strokeWidth="1.5" />
          {/* Seat */}
          <rect x="86" y="64" width="68" height="10" rx="5" stroke={strokeColor} strokeWidth="1.5" />
          {/* Slender splayed counter-height legs */}
          <path d="M96 74 L84 138" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M144 74 L156 138" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M104 74 L98 134" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M136 74 L142 134" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
          {/* Footrest bar */}
          <line x1="88" y1="114" x2="152" y2="114" stroke={strokeColor} strokeWidth="1.5" />
        </svg>
      );

    case 'outdoor-furniture':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="22" y1="132" x2="218" y2="132" stroke={strokeColor} strokeOpacity="0.25" strokeWidth="0.8" />
          {/* Slatted alfresco lounge sofa frame */}
          <rect x="44" y="68" width="152" height="44" rx="8" stroke={strokeColor} strokeWidth="1.5" />
          {/* Architectural vertical rope/slat rhythm */}
          <line x1="60" y1="68" x2="60" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="76" y1="68" x2="76" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="92" y1="68" x2="92" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="108" y1="68" x2="108" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="124" y1="68" x2="124" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="140" y1="68" x2="140" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="156" y1="68" x2="156" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="172" y1="68" x2="172" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="184" y1="68" x2="184" y2="96" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          {/* Plush weather-resistant seat cushion */}
          <rect x="50" y="94" width="140" height="14" rx="6" stroke={strokeColor} strokeWidth="1.4" />
          {/* Low architectural legs */}
          <path d="M56 112 V132 M184 112 V132" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" />
          {/* Sun arc */}
          <path d="M104 42 A18 18 0 0 1 136 42" stroke={strokeColor} strokeOpacity="0.4" strokeWidth="1.1" />
        </svg>
      );

    case 'desks-bedsides':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <line x1="22" y1="132" x2="218" y2="132" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.8" />
          {/* Minimalist architectural writing desk */}
          <rect x="34" y="62" width="116" height="18" rx="3" stroke={strokeColor} strokeWidth="1.5" />
          <line x1="92" y1="62" x2="92" y2="80" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
          <line x1="58" y1="71" x2="68" y2="71" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="116" y1="71" x2="126" y2="71" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M44 80 V132 M140 80 V132" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
          {/* Companion bedside cabinet */}
          <rect x="164" y="84" width="44" height="40" rx="4" stroke={strokeColor} strokeWidth="1.5" />
          <line x1="164" y1="104" x2="208" y2="104" stroke={strokeColor} strokeOpacity="0.55" strokeWidth="1" />
          <line x1="181" y1="94" x2="191" y2="94" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="181" y1="114" x2="191" y2="114" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M170 124 V132 M202 124 V132" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}
