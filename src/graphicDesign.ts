import type { LangCode } from './infographics';

export type GraphicCategory = 'all' | 'branding' | 'posters' | 'education';
export type GraphicModalView = 'mockup' | 'blueprint';

export interface GraphicPaletteSwatch {
  hex: string;
  name: string;
}

export interface GraphicLocaleContent {
  categoryLabel: string;
  location: string;
  title: string;
  description: string;
  formatSpec: string;
  fontSpec: string;
  deliverables: string[];
}

export interface GraphicWorkItem {
  id: string;
  number: string;
  category: Exclude<GraphicCategory, 'all'>;
  accent: 'blue' | 'amber' | 'emerald' | 'indigo' | 'teal' | 'violet';
  palette: GraphicPaletteSwatch[];
  renderArtwork: (showBlueprint: boolean) => string;
  locales: Record<LangCode, GraphicLocaleContent>;
}

export const GRAPHIC_UI: Record<
  LangCode,
  {
    galleryHeading: string;
    gallerySub: string;
    filters: Record<GraphicCategory, string>;
    inspectBtn: string;
    viewMockup: string;
    viewBlueprint: string;
    paletteLabel: string;
    typeFormatLabel: string;
    deliverablesLabel: string;
    countLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  }
> = {
  en: {
    galleryHeading: 'Kurdistan Studio Mockups, Brand Sheets & Vector Craft',
    gallerySub:
      'Authentic print, stationery, packaging, and exhibition systems crafted for Erbil and the Kurdistan Region—featuring vector anchor grids, trim crop marks, and brand style sheets. Click any piece to inspect.',
    filters: {
      all: 'All Works',
      branding: 'Logos & Branding',
      posters: 'Commercial Posters',
      education: 'Education & Events',
    },
    inspectBtn: 'Inspect Mockup & Brand Sheet',
    viewMockup: 'Studio Presentation',
    viewBlueprint: 'Vector Grid & Style Sheet',
    paletteLabel: 'Brand Color Palette',
    typeFormatLabel: 'Typography & Print Spec',
    deliverablesLabel: 'Production Deliverables',
    countLabel: 'of 6',
    closeLabel: 'Close design preview',
    prevLabel: 'Previous design',
    nextLabel: 'Next design',
  },
  ku: {
    galleryHeading: 'پێشاندانی گرافیک دیزاین، براند شیت و هێڵکاری ڤێکتەر بۆ کوردستان',
    gallerySub:
      'بەرهەمی ڕەسەنی چاپ، کارت، پاکێجینگ و پۆستەر بۆ هەولێر و کوردستان—بە گریدی ئەندازیاری ڤێکتەر، نیشانەکانی بڕین و ستایڵ شیتی براند. کلیک لە هەر بەرهەمێک بکە بۆ پشکنینی تەواو.',
    filters: {
      all: 'هەموو کارەکان',
      branding: 'لۆگۆ و براندینگ',
      posters: 'پۆستەری بازرگانی',
      education: 'پەروەردە و بۆنەکان',
    },
    inspectBtn: 'پشکنینی مۆکاپ و براند شیت',
    viewMockup: 'پێشاندانی ستۆدیۆ',
    viewBlueprint: 'گریدی ڤێکتەر و ستایڵ شیت',
    paletteLabel: 'پالێتی ڕەنگەکانی براند',
    typeFormatLabel: 'تایپۆگرافیا و قەبارەی چاپ',
    deliverablesLabel: 'بەرهەمەکانی پڕۆژە',
    countLabel: 'لە ٦',
    closeLabel: 'داخستنی پێشاندانی دیزاین',
    prevLabel: 'دیزاینی پێشوو',
    nextLabel: 'دیزاینی دواتر',
  },
  ar: {
    galleryHeading: 'نماذج التصميم البصري، أوراق الهوية والفيكتور لسوق كردستان',
    gallerySub:
      'أعمال تصميمية احترافية للطباعة والقرطاسية والتغليف والملصقات في أربيل وإقليم كردستان—تتضمن شبكات نقاط الفيكتور وعلامات القص وأوراق الهوية البصرية. اضغط على أي عمل للمعاينة.',
    filters: {
      all: 'جميع الأعمال',
      branding: 'الشعارات والهوية',
      posters: 'الملصقات التجارية',
      education: 'التعليم والفعاليات',
    },
    inspectBtn: 'معاينة النموذج والهوية',
    viewMockup: 'عرض الاستوديو',
    viewBlueprint: 'شبكة الفيكتور والهوية',
    paletteLabel: 'لوحة ألوان العلامة التجارية',
    typeFormatLabel: 'الخطوط ومواصفات الطباعة',
    deliverablesLabel: 'مخرجات التصميم',
    countLabel: 'من ٦',
    closeLabel: 'إغلاق معاينة التصميم',
    prevLabel: 'التصميم السابق',
    nextLabel: 'التصميم التالي',
  },
};

function renderBlueprintOverlay(showBlueprint: boolean, accentStroke = '#38bdf8'): string {
  if (!showBlueprint) return '';
  return `
    <g opacity="0.92">
      <!-- Architectural baseline grid & crop bleed guides -->
      <rect x="24" y="20" width="592" height="440" fill="none" stroke="${accentStroke}" stroke-width="0.9" stroke-dasharray="4 4" />
      <line x1="172" y1="20" x2="172" y2="460" stroke="${accentStroke}" stroke-width="0.55" stroke-dasharray="2 3" opacity="0.65" />
      <line x1="320" y1="20" x2="320" y2="460" stroke="${accentStroke}" stroke-width="0.7" stroke-dasharray="6 3" opacity="0.75" />
      <line x1="468" y1="20" x2="468" y2="460" stroke="${accentStroke}" stroke-width="0.55" stroke-dasharray="2 3" opacity="0.65" />
      <line x1="24" y1="160" x2="616" y2="160" stroke="${accentStroke}" stroke-width="0.55" stroke-dasharray="2 3" opacity="0.65" />
      <line x1="24" y1="310" x2="616" y2="310" stroke="${accentStroke}" stroke-width="0.55" stroke-dasharray="2 3" opacity="0.65" />
      <!-- Crop marks -->
      <path d="M12 20H21 M24 8V17 M619 20H628 M616 8V17 M12 460H21 M24 463V472 M619 460H628 M616 463V472" stroke="${accentStroke}" stroke-width="1.3" />
      <!-- Anchor node markers & construction circle -->
      <circle cx="320" cy="240" r="108" fill="none" stroke="${accentStroke}" stroke-width="0.85" stroke-dasharray="3 3" opacity="0.75" />
      <line x1="230" y1="150" x2="410" y2="150" stroke="${accentStroke}" stroke-width="0.8" opacity="0.8" />
      <circle cx="230" cy="150" r="3" fill="#ffffff" stroke="${accentStroke}" stroke-width="1.3" />
      <circle cx="410" cy="150" r="3" fill="#ffffff" stroke="${accentStroke}" stroke-width="1.3" />
      <rect x="317" y="129" width="6" height="6" fill="#ffffff" stroke="${accentStroke}" stroke-width="1.3" />
      <rect x="317" y="345" width="6" height="6" fill="#ffffff" stroke="${accentStroke}" stroke-width="1.3" />
      <rect x="209" y="237" width="6" height="6" fill="#ffffff" stroke="${accentStroke}" stroke-width="1.3" />
      <rect x="425" y="237" width="6" height="6" fill="#ffffff" stroke="${accentStroke}" stroke-width="1.3" />
      <text x="34" y="36" fill="${accentStroke}" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">GRID 12-COL · 3MM BLEED · CMYK VECTOR</text>
    </g>
  `;
}

export const GRAPHIC_WORKS: GraphicWorkItem[] = [
  {
    id: 'erbil-citadel-tech',
    number: '01',
    category: 'posters',
    accent: 'blue',
    palette: [
      { hex: '#0B1730', name: 'Citadel Navy' },
      { hex: '#D99B26', name: 'Heritage Amber' },
      { hex: '#F8F5EE', name: 'Gallery Stock' },
    ],
    renderArtwork: (showBlueprint) => `
      <svg viewBox="0 0 640 480" class="h-full w-full select-none" role="img" aria-label="Erbil Citadel Tech and AI Framed Poster Mockup">
        <defs>
          <linearGradient id="wallLight1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e9e4db" />
            <stop offset="100%" stop-color="#cfc8bc" />
          </linearGradient>
          <linearGradient id="citadelSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#071124" />
            <stop offset="68%" stop-color="#0f2347" />
            <stop offset="100%" stop-color="#1e3a5f" />
          </linearGradient>
          <filter id="frameShadow1" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="8" dy="16" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.28" />
          </filter>
        </defs>
        <!-- Studio Gallery Wall + Natural Daylight Shadow -->
        <rect width="640" height="480" fill="url(#wallLight1)" />
        <polygon points="0,0 240,0 130,480 0,480" fill="#ffffff" opacity="0.24" />
        <rect x="0" y="420" width="640" height="60" fill="#bdb5a8" />

        <!-- Walnut Framed A1 Poster -->
        <g filter="url(#frameShadow1)">
          <rect x="150" y="34" width="340" height="402" rx="3" fill="#3c2a1e" />
          <rect x="160" y="44" width="320" height="382" fill="#f7f4ec" />
        </g>

        <!-- Inner Poster Sheet -->
        <rect x="174" y="58" width="292" height="354" fill="url(#citadelSky)" />

        <!-- Precision Circular Coordinate Guides -->
        <circle cx="320" cy="182" r="88" fill="none" stroke="#d99b26" stroke-width="0.7" stroke-dasharray="3 4" opacity="0.55" />
        <circle cx="320" cy="182" r="118" fill="none" stroke="#60a5fa" stroke-width="0.6" opacity="0.35" />

        <!-- Vector Erbil Citadel Silhouette + Architectural Wall Arches -->
        <path d="M188 262 L212 224 L428 224 L452 262 Z" fill="#172b4d" stroke="#d99b26" stroke-width="1.2" />
        <path d="M220 224 V196 H244 V206 H262 V192 H292 V204 H310 V184 H330 V204 H348 V192 H378 V206 H396 V196 H420 V224 Z" fill="#0b1730" stroke="#e5b048" stroke-width="1.4" />
        <!-- Citadel Gate Arch -->
        <path d="M308 224 V205 A12 12 0 0 1 332 205 V224 Z" fill="#d99b26" opacity="0.9" />
        <!-- Blueprint Circuit Nodes Under Mound -->
        <g stroke="#60a5fa" stroke-width="1.15" fill="none" opacity="0.88">
          <path d="M250 262 V282 L236 296" />
          <path d="M285 262 V298" />
          <path d="M320 262 V304" />
          <path d="M355 262 V298" />
          <path d="M390 262 V282 L404 296" />
          <circle cx="236" cy="296" r="3" fill="#d99b26" stroke="none" />
          <circle cx="285" cy="298" r="3" fill="#60a5fa" stroke="none" />
          <circle cx="320" cy="304" r="3.5" fill="#d99b26" stroke="none" />
          <circle cx="355" cy="298" r="3" fill="#60a5fa" stroke="none" />
          <circle cx="404" cy="296" r="3" fill="#d99b26" stroke="none" />
        </g>

        <!-- Clean Poster Typography -->
        <text x="320" y="92" text-anchor="middle" fill="#e5b048" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2.2" font-weight="600">36.1911° N · 44.0092° E</text>
        <text x="320" y="120" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" letter-spacing="1.2">ERBIL CITADEL</text>
        <text x="320" y="139" text-anchor="middle" fill="#cbd5e1" font-family="DM Sans, sans-serif" font-size="10.5" letter-spacing="1.6">HERITAGE MEETS ARTIFICIAL INTELLIGENCE</text>

        <!-- Clean Hairline Divider + Kurdi Subtitle + Swatch Bar -->
        <line x1="202" y1="330" x2="438" y2="330" stroke="#334155" stroke-width="1" />
        <text x="320" y="352" text-anchor="middle" fill="#f8fafc" font-family="Noto Sans Arabic, sans-serif" font-size="13" font-weight="600">قەڵای هەولێر · داهێنانی تەکنەلۆژی</text>
        <text x="320" y="376" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.4">KURDISTAN INNOVATION POSTER SERIES · NO. 01</text>

        <!-- Color Chips Footer on Matte Passe-Partout -->
        <rect x="174" y="416" width="12" height="5" fill="#0B1730" />
        <rect x="190" y="416" width="12" height="5" fill="#D99B26" />
        <rect x="206" y="416" width="12" height="5" fill="#60A5FA" />
        <text x="466" y="421" text-anchor="end" fill="#475569" font-family="JetBrains Mono, monospace" font-size="7.5">A1 · 300 DPI CMYK</text>

        ${renderBlueprintOverlay(showBlueprint, '#38bdf8')}
      </svg>
    `,
    locales: {
      en: {
        categoryLabel: 'Commercial Posters',
        location: 'Erbil, Kurdistan Region',
        title: 'Erbil Citadel Tech & AI Poster',
        description:
          'Framed A1 exhibition poster pairing an architectural vector silhouette of Erbil Citadel (36.1911° N) with blueprint circuit nodes, bilingual Sorani Kurdish typography, and CMYK registration specs.',
        formatSpec: 'A1 Print Poster (594 × 841 mm) · 300 DPI CMYK + 3mm Bleed',
        fontSpec: 'Plus Jakarta Sans Display + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'Framed A1 exhibition print & high-DPI vector artwork',
          'Bilingual English & Sorani Kurdish typographic lockup',
          'Full CMYK crop marks, registration guides & color sheet',
        ],
      },
      ku: {
        categoryLabel: 'پۆستەری بازرگانی',
        location: 'هەولێر، هەرێمی کوردستان',
        title: 'پۆستەری تەکنەلۆژیا و AI قەڵای هەولێر',
        description:
          'پۆستەری چاپی A1 کە هێڵکاری تەلارسازی قەڵای هەولێر (36.1911° N) لەگەڵ نەخشەی ئەندازیاری، تایپۆگرافیای دووزمانەی کوردی و ئینگلیزی و پێوانەی چاپ کۆدەکاتەوە.',
        formatSpec: 'پۆستەری چاپی A1 (594 × 841 mm) · 300 DPI CMYK',
        fontSpec: 'Plus Jakarta Sans + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'پۆستەری چاپی A1 بە چوارچێوەی پێشانگا و فایلە ڤێکتەرەکان',
          'تایپۆگرافیای دووزمانەی ئینگلیزی و کوردی سۆرانی',
          'نیشانەی بڕین، گریدی ئەندازیاری و پالێتی ڕەنگەکان',
        ],
      },
      ar: {
        categoryLabel: 'الملصقات التجارية',
        location: 'أربيل، إقليم كردستان',
        title: 'ملصق قلعة أربيل للتقنية والذكاء الاصطناعي',
        description:
          'ملصق معرض بمقاس A1 يدمج الرسم الهندسي المتجه لقلعة أربيل (36.1911° N) مع المسارات التقنية والخط الكردي والإنجليزي ومواصفات الطباعة الدقيقة.',
        formatSpec: 'ملصق طباعي A1 (594 × 841 مم) · 300 DPI CMYK',
        fontSpec: 'Plus Jakarta Sans + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'ملصق معرض بمقاس A1 وملفات فيكتور مفتوحة المصدر',
          'تنسيق ثنائي اللغة بالإنجليزية والكردية السورانية',
          'علامات القص والهوامش ولوحة ألوان الطباعة CMYK',
        ],
      },
    },
  },
  {
    id: 'erbil-luxury-real-estate',
    number: '02',
    category: 'branding',
    accent: 'amber',
    palette: [
      { hex: '#161920', name: 'Charcoal Cotton' },
      { hex: '#C8A25A', name: 'Brushed Gold Foil' },
      { hex: '#ECE6DC', name: 'Travertine Stone' },
    ],
    renderArtwork: (showBlueprint) => `
      <svg viewBox="0 0 640 480" class="h-full w-full select-none" role="img" aria-label="Erbil Luxury Real Estate Stationery Brand Identity Mockup">
        <defs>
          <linearGradient id="travertineBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ede8df" />
            <stop offset="100%" stop-color="#d9d1c5" />
          </linearGradient>
          <linearGradient id="goldFoil" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ebd08f" />
            <stop offset="50%" stop-color="#c8a25a" />
            <stop offset="100%" stop-color="#a67c37" />
          </linearGradient>
          <filter id="cardDrop" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="4" dy="12" stdDeviation="10" flood-color="#0f172a" flood-opacity="0.24" />
          </filter>
        </defs>

        <!-- Natural Travertine Studio Desk Surface -->
        <rect width="640" height="480" fill="url(#travertineBg)" />
        <path d="M0 110 Q220 95 640 128" stroke="#cfc6b8" stroke-width="1" fill="none" opacity="0.6" />
        <path d="M0 320 Q340 335 640 305" stroke="#cfc6b8" stroke-width="1" fill="none" opacity="0.55" />

        <!-- Presentation Folder Left -->
        <g transform="rotate(-12 185 245)" filter="url(#cardDrop)">
          <rect x="44" y="54" width="252" height="350" rx="4" fill="#161920" />
          <rect x="58" y="68" width="224" height="322" fill="none" stroke="#c8a25a" stroke-width="0.7" opacity="0.45" />
          <!-- Architectural Geometric Monogram -->
          <g transform="translate(170, 184)">
            <rect x="-34" y="-34" width="68" height="68" fill="none" stroke="url(#goldFoil)" stroke-width="2.1" />
            <path d="M-20 34 V-12 L0 -26 L20 -12 V34" fill="none" stroke="url(#goldFoil)" stroke-width="2.1" />
            <line x1="0" y1="-26" x2="0" y2="34" stroke="url(#goldFoil)" stroke-width="1.3" />
            <circle cx="0" cy="4" r="9" fill="none" stroke="url(#goldFoil)" stroke-width="1.5" />
          </g>
          <text x="170" y="254" text-anchor="middle" fill="url(#goldFoil)" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" letter-spacing="3.5">QALAT</text>
          <text x="170" y="273" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="2.4">RESIDENCES · ERBIL</text>
          <text x="170" y="354" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="1.6">ARCHITECTURAL DOSSIER</text>
        </g>

        <!-- Top Business Card Front (Right Upper) -->
        <g transform="rotate(8 455 155)" filter="url(#cardDrop)">
          <rect x="330" y="88" width="248" height="136" rx="4" fill="#161920" />
          <rect x="340" y="98" width="228" height="116" fill="none" stroke="#c8a25a" stroke-width="0.6" opacity="0.4" />
          <g transform="translate(454, 140) scale(0.62)">
            <rect x="-34" y="-34" width="68" height="68" fill="none" stroke="url(#goldFoil)" stroke-width="2.4" />
            <path d="M-20 34 V-12 L0 -26 L20 -12 V34" fill="none" stroke="url(#goldFoil)" stroke-width="2.4" />
            <circle cx="0" cy="4" r="9" fill="none" stroke="url(#goldFoil)" stroke-width="1.8" />
          </g>
          <text x="454" y="182" text-anchor="middle" fill="url(#goldFoil)" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" letter-spacing="3">QALAT ERBIL</text>
          <text x="454" y="198" text-anchor="middle" fill="#94a3b8" font-family="Noto Sans Arabic, sans-serif" font-size="9.5">قەڵات بۆ نیشتەجێبوون</text>
        </g>

        <!-- Bottom Business Card Back (Right Lower) -->
        <g transform="rotate(-3 442 325)" filter="url(#cardDrop)">
          <rect x="316" y="256" width="252" height="138" rx="4" fill="#f7f4ee" stroke="#d6cfc3" stroke-width="1" />
          <text x="342" y="294" fill="#161920" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" letter-spacing="0.5">Kasrawan Studio Client</text>
          <text x="342" y="311" fill="#8c6a2b" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.4">PROPERTY IDENTITY SUITE</text>
          <line x1="342" y1="324" x2="540" y2="324" stroke="#e2dcd1" stroke-width="1" />
          <text x="342" y="344" fill="#475569" font-family="JetBrains Mono, monospace" font-size="8.5">Empire World District · Erbil</text>
          <text x="342" y="361" fill="#475569" font-family="JetBrains Mono, monospace" font-size="8.5">+964 750 000 0000 · qalat-erbil.iq</text>
          <rect x="520" y="342" width="20" height="20" fill="none" stroke="#161920" stroke-width="1.2" />
          <rect x="524" y="346" width="5" height="5" fill="#161920" />
          <rect x="531" y="353" width="5" height="5" fill="#c8a25a" />
        </g>

        <!-- Swatch Strip Bottom Left -->
        <g transform="translate(32, 434)">
          <rect x="0" y="0" width="18" height="18" rx="2" fill="#161920" />
          <rect x="24" y="0" width="18" height="18" rx="2" fill="#C8A25A" />
          <rect x="48" y="0" width="18" height="18" rx="2" fill="#F7F4EE" stroke="#94a3b8" stroke-width="0.6" />
          <text x="76" y="13" fill="#475569" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">FOIL STAMP · 450 GSM COTTON</text>
        </g>

        ${renderBlueprintOverlay(showBlueprint, '#f59e0b')}
      </svg>
    `,
    locales: {
      en: {
        categoryLabel: 'Logos & Branding',
        location: 'Erbil Real Estate Market',
        title: 'Erbil Luxury Real Estate Identity',
        description:
          'Geometric architectural monogram and dark cotton stationery suite with brushed gold foil stamping crafted for modern residential developments in Erbil.',
        formatSpec: 'Vector Logo Grid + 450 GSM Cotton Stationery + A4 Dossier',
        fontSpec: 'Plus Jakarta Sans Uppercase + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'Architectural geometric monogram & grid construction sheet',
          'Double-sided cotton business cards & embossed dossier folder',
          'Hot gold-foil & Pantone print production guidelines',
        ],
      },
      ku: {
        categoryLabel: 'لۆگۆ و براندینگ',
        location: 'بازاڕی خانووبەرەی هەولێر',
        title: 'ناسنامەی براندی خانووبەرەی لوکس لە هەولێر',
        description:
          'لۆگۆی ئەندازیاری و سێتی ستەیشنەری لەسەر کاغەزی لۆکەی ڕەش بە چاپی زێڕین بۆ پڕۆژە نیشتەجێبوونە مۆدێرنەکانی هەولێر.',
        formatSpec: 'گریدی لۆگۆی ڤێکتەر + کارتی 450 GSM + فایلی A4',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'مۆنۆگرامی ئەندازیاری لەگەڵ پەڕەی بنەمای دروستکردن',
          'کارتی کاری دوولایەنە و فایلی فەرمی پڕۆژە',
          'ڕێبەری چاپی فۆیلی زێڕین و ڕەنگە پەسەندکراوەکان',
        ],
      },
      ar: {
        categoryLabel: 'الشعارات والهوية',
        location: 'سوق العقارات في أربيل',
        title: 'هوية بصرية لعقارات أربيل الفاخرة',
        description:
          'شعار معماري هندسي ومجموعة مطبوعات على ورق قطني داكن بطباعة ذهبية حرارية لمشاريع السكن الراقية في أربيل.',
        formatSpec: 'شبكة شعار فيكتور + بطاقات قطنية 450 GSM + ملف A4',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'شعار هندسي مخصص مع مخطط الشبكة الإنشائية',
          'بطاقات أعمال مزدوجة الوجه وملف تعريفي فاخر',
          'دليل الطباعة الذهبية ومعايير الألوان المعتمدة',
        ],
      },
    },
  },
  {
    id: 'kurdistan-tourism-rawanduz',
    number: '03',
    category: 'posters',
    accent: 'emerald',
    palette: [
      { hex: '#0F3D3E', name: 'Gorge Pine' },
      { hex: '#E07A38', name: 'Zagros Sunset' },
      { hex: '#F4EFE6', name: 'Warm Chalk' },
    ],
    renderArtwork: (showBlueprint) => `
      <svg viewBox="0 0 640 480" class="h-full w-full select-none" role="img" aria-label="Kurdistan Rawanduz Tourism Campaign Print Mockup">
        <defs>
          <linearGradient id="sunsetSky3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f6ad55" />
            <stop offset="55%" stop-color="#fbd38d" />
            <stop offset="100%" stop-color="#fefcbf" />
          </linearGradient>
          <linearGradient id="canyonRiver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2c7a7b" />
            <stop offset="100%" stop-color="#0f3d3e" />
          </linearGradient>
          <filter id="posterShadow3" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.22" />
          </filter>
        </defs>

        <!-- Studio Oak & Warm Gallery Wall -->
        <rect width="640" height="480" fill="#e6e1d8" />
        <rect x="0" y="0" width="640" height="480" fill="#ffffff" opacity="0.18" />

        <!-- Framed Vertical Poster -->
        <g filter="url(#posterShadow3)">
          <rect x="164" y="28" width="312" height="424" rx="4" fill="#a87948" />
          <rect x="174" y="38" width="292" height="404" fill="#f7f3eb" />
        </g>

        <!-- Editorial Header Typography -->
        <text x="320" y="72" text-anchor="middle" fill="#0f3d3e" font-family="Plus Jakarta Sans, sans-serif" font-size="21" font-weight="700" letter-spacing="2.4">RAWANDUZ</text>
        <text x="320" y="90" text-anchor="middle" fill="#b45309" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2.8" font-weight="600">KURDISTAN · ZAGROS CANYON</text>

        <!-- Graphic Screenprint Mountain & Gorge Illustration -->
        <g>
          <rect x="194" y="104" width="252" height="260" fill="url(#sunsetSky3)" />
          <!-- Sun Disc -->
          <circle cx="320" cy="178" r="36" fill="#fffbeb" opacity="0.88" />
          <!-- Distant Mountain Ridge -->
          <path d="M194 242 L252 178 L302 222 L364 166 L446 238 V364 H194 Z" fill="#9c4221" opacity="0.85" />
          <!-- Foreground Rawanduz Canyon Cliffs -->
          <path d="M194 210 L278 272 L292 364 H194 Z" fill="#1d4044" />
          <path d="M446 202 L352 268 L336 364 H446 Z" fill="#0f2f33" />
          <!-- Bekhal Waterfall Ribbon + Winding River -->
          <path d="M368 242 C360 278, 336 300, 316 364 H296 C312 308, 322 276, 316 250 Z" fill="#81e6d9" opacity="0.85" />
          <path d="M294 364 C298 320, 314 294, 318 264 C326 296, 332 324, 338 364 Z" fill="url(#canyonRiver)" />
          <!-- Contour Topographic Lines -->
          <path d="M198 310 Q236 295 276 322" fill="none" stroke="#4fd1c5" stroke-width="0.9" opacity="0.55" />
          <path d="M364 316 Q404 300 442 326" fill="none" stroke="#4fd1c5" stroke-width="0.9" opacity="0.55" />
        </g>

        <!-- Kurdish & English Bottom Margin Lockup -->
        <text x="320" y="392" text-anchor="middle" fill="#0f3d3e" font-family="Noto Sans Arabic, sans-serif" font-size="13.5" font-weight="700">سروشتی ڕەواندز · گەشتیاری کوردستان</text>
        <line x1="214" y1="406" x2="426" y2="406" stroke="#cbd5e1" stroke-width="1" />
        <text x="320" y="423" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="1.6">TOURISM CAMPAIGN · VISIT-KURDISTAN</text>

        <!-- Clean Swatch Reference -->
        <rect x="34" y="438" width="12" height="12" fill="#0F3D3E" />
        <rect x="52" y="438" width="12" height="12" fill="#E07A38" />
        <rect x="70" y="438" width="12" height="12" fill="#81E6D9" />
        <text x="90" y="447" fill="#475569" font-family="JetBrains Mono, monospace" font-size="8">SILKSCREEN TOURISM SERIES</text>

        ${renderBlueprintOverlay(showBlueprint, '#10b981')}
      </svg>
    `,
    locales: {
      en: {
        categoryLabel: 'Commercial Posters',
        location: 'Rawanduz Gorge, Kurdistan',
        title: 'Kurdistan Nature & Tourism Campaign',
        description:
          'Screenprint-inspired travel campaign poster capturing Rawanduz Canyon and Bekhal waterfalls through crisp geometric cliff planes, Zagros sunset hues, and Kurdish-English editorial lockups.',
        formatSpec: '70 × 100 cm Citylight & Exhibition Poster · Vector Layered SVG',
        fontSpec: 'Plus Jakarta Sans Display + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'Screenprint mountain illustration & campaign key visual',
          'Bilingual Sorani Kurdish & English tourism poster series',
          'City billboard & social media vertical story adaptations',
        ],
      },
      ku: {
        categoryLabel: 'پۆستەری بازرگانی',
        location: 'خەندەقی ڕەواندز، کوردستان',
        title: 'کەمپەینی گەشتیاری و سروشتی کوردستان (ڕەواندز)',
        description:
          'پۆستەری گەشتیاری بە شێوازی سکێرپرینت کە خەندەقی ڕەواندز و تاڤگەی بێخاڵ بە ڕووتەختی ئەندازیاری و ڕەنگی خۆرئاوابوونی زاگرۆس دەردەخات.',
        formatSpec: 'پۆستەری پیشانگا 70 × 100 cm · ڤێکتەری فرە چین',
        fontSpec: 'Plus Jakarta Sans + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'ئیلەسترەیشنی ڤێکتەری شاخەکان و پۆستەری سەرەکی کەمپەین',
          'تێکستی دووزمانەی کوردی و ئینگلیزی بۆ گەشتیاران',
          'وەشانی تابلۆی شەقام (Billboard) و سۆشیاڵ میدیا',
        ],
      },
      ar: {
        categoryLabel: 'الملصقات التجارية',
        location: 'وادي رواندوز، كردستان',
        title: 'حملة السياحة والطبيعة في كردستان (رواندوز)',
        description:
          'ملصق حملة سياحية مستوحى من طباعة الشاشة الحريرية يبرز وادي رواندوز وشلالات بيخال بطبقات جبلية هندسية متجهة ونصوص كردية وإنجليزية.',
        formatSpec: 'ملصق معارض ولوحات طرق 70 × 100 سم · فيكتور متجه',
        fontSpec: 'Plus Jakarta Sans + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'رسم فيكتور متدرج للجبال والشلالات والتصميم الرئيسي',
          'سلسلة ملصقات سياحية باللغتين الكردية والإنجليزية',
          'تعديلات للوحات الطرق ومنصات التواصل الاجتماعي',
        ],
      },
    },
  },
  {
    id: 'kurdistan-school-science',
    number: '04',
    category: 'education',
    accent: 'indigo',
    palette: [
      { hex: '#1E3A8A', name: 'Academic Cobalt' },
      { hex: '#059669', name: 'Optics Emerald' },
      { hex: '#F8FAFC', name: 'Chalk Sheet' },
    ],
    renderArtwork: (showBlueprint) => `
      <svg viewBox="0 0 640 480" class="h-full w-full select-none" role="img" aria-label="Kurdistan Modern School Physics Wall Chart Mockup">
        <defs>
          <linearGradient id="oakDesk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d8c3a5" />
            <stop offset="100%" stop-color="#b89f7d" />
          </linearGradient>
          <linearGradient id="spectrum" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ef4444" />
            <stop offset="25%" stop-color="#f59e0b" />
            <stop offset="50%" stop-color="#10b981" />
            <stop offset="75%" stop-color="#3b82f6" />
            <stop offset="100%" stop-color="#8b5cf6" />
          </linearGradient>
          <filter id="sheetShadow4" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="4" dy="10" stdDeviation="9" flood-color="#0f172a" flood-opacity="0.22" />
          </filter>
        </defs>

        <!-- Studio Desk Backdrop -->
        <rect width="640" height="480" fill="url(#oakDesk)" />
        <!-- Isometric Metal Scale Ruler Accent on Desk -->
        <rect x="26" y="42" width="18" height="396" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.8" />
        <g stroke="#64748b" stroke-width="0.8">
          <line x1="26" y1="80" x2="36" y2="80" /><line x1="26" y1="120" x2="36" y2="120" />
          <line x1="26" y1="160" x2="36" y2="160" /><line x1="26" y1="200" x2="36" y2="200" />
          <line x1="26" y1="240" x2="36" y2="240" /><line x1="26" y1="280" x2="36" y2="280" />
          <line x1="26" y1="320" x2="36" y2="320" /><line x1="26" y1="360" x2="36" y2="360" />
        </g>

        <!-- Crisp White Educational Wall Chart Sheet -->
        <g filter="url(#sheetShadow4)">
          <rect x="64" y="34" width="536" height="412" rx="3" fill="#ffffff" />
        </g>

        <!-- Header Band Inside Poster -->
        <rect x="64" y="34" width="536" height="62" fill="#1e3a8a" />
        <text x="90" y="62" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="700" letter-spacing="0.8">KURDISTAN SCIENCE &amp; PHYSICS WALL CHART</text>
        <text x="90" y="81" fill="#bfdbfe" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.2">GRADES 7–10 ENGLISH CURRICULUM · OPTICS · MECHANICS · ATOM</text>

        <!-- 3 Clean Vector Diagram Columns -->
        <!-- Col 1: Bohr Atomic Orbitals -->
        <rect x="86" y="114" width="152" height="236" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        <text x="162" y="138" text-anchor="middle" fill="#1e3a8a" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">01 · ATOMIC MODEL</text>
        <g transform="translate(162, 224)">
          <ellipse cx="0" cy="0" rx="50" ry="20" transform="rotate(30)" fill="none" stroke="#2563eb" stroke-width="1.4" />
          <ellipse cx="0" cy="0" rx="50" ry="20" transform="rotate(-30)" fill="none" stroke="#059669" stroke-width="1.4" />
          <ellipse cx="0" cy="0" rx="50" ry="20" transform="rotate(90)" fill="none" stroke="#1e3a8a" stroke-width="1.4" />
          <circle cx="0" cy="0" r="8" fill="#1e3a8a" />
          <circle cx="43" cy="24" r="4" fill="#059669" />
          <circle cx="-43" cy="-24" r="4" fill="#2563eb" />
        </g>
        <text x="162" y="324" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">E = hf = hc / λ</text>

        <!-- Col 2: Optical Light Prism Refraction -->
        <rect x="256" y="114" width="152" height="236" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        <text x="332" y="138" text-anchor="middle" fill="#1e3a8a" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">02 · LIGHT PRISM</text>
        <line x1="270" y1="226" x2="314" y2="210" stroke="#0f172a" stroke-width="2.2" />
        <polygon points="332,172 296,256 368,256" fill="#dbeafe" fill-opacity="0.7" stroke="#1e3a8a" stroke-width="1.8" />
        <polygon points="348,208 398,194 398,244 352,226" fill="url(#spectrum)" opacity="0.88" />
        <text x="332" y="324" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">n₁ sin θ₁ = n₂ sin θ₂</text>

        <!-- Col 3: Work, Power & Wave Mechanics -->
        <rect x="426" y="114" width="152" height="236" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        <text x="502" y="138" text-anchor="middle" fill="#1e3a8a" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">03 · WORK &amp; WAVES</text>
        <path d="M442 224 Q457 182 472 224 T502 224 T532 224 T562 224" fill="none" stroke="#059669" stroke-width="2.4" />
        <line x1="440" y1="224" x2="564" y2="224" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3" />
        <text x="502" y="298" text-anchor="middle" fill="#059669" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">W = F × d (J)</text>
        <text x="502" y="324" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">P = W / t (Watts)</text>

        <!-- Footer Legend inside Poster -->
        <line x1="86" y1="370" x2="578" y2="370" stroke="#e2e8f0" stroke-width="1" />
        <text x="86" y="394" fill="#0f172a" font-family="Noto Sans Arabic, sans-serif" font-size="12" font-weight="600">پۆستەری فێرکاری زانست و فیزیا — دیزاینکراو بۆ قوتابخانەکانی کوردستان</text>
        <text x="578" y="418" text-anchor="end" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="8.5">DESIGNED BY KASRAWAN M. ASKANDER · B.SC. PHYSICS</text>

        ${renderBlueprintOverlay(showBlueprint, '#4f46e5')}
      </svg>
    `,
    locales: {
      en: {
        categoryLabel: 'Education & Events',
        location: 'Kurdistan Private Schools',
        title: 'Kurdistan Modern School & Science Poster',
        description:
          'Bilingual STEM classroom chart engineered by a Physics specialist—featuring crisp vector atomic orbitals, Snell’s law prism dispersion, and Work/Power equations on a Swiss baseline grid.',
        formatSpec: 'B1 Classroom Wall Chart (707 × 1000 mm) · High-Contrast Vector',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono Formulas + Noto Sans Arabic',
        deliverables: [
          'Accurate physics diagrams (Bohr atom, optics, mechanics)',
          'Print-ready B1 wall chart for English-curriculum classrooms',
          'Bilingual Kurdish caption & teacher smartboard export',
        ],
      },
      ku: {
        categoryLabel: 'پەروەردە و بۆنەکان',
        location: 'قوتابخانەکانی کوردستان',
        title: 'پۆستەری زانست و فیزیا بۆ قوتابخانە مۆدێرنەکان',
        description:
          'پۆستەری فێرکاری پۆل لە لایەن پسپۆڕی فیزیاوە—مۆدێلی گەردیلە، شکانەوەی ڕووناکی لە مەنشوور و هاوکێشەکانی کار و توانا بە هێڵکاری وردی ڤێکتەر.',
        formatSpec: 'پۆستەری پۆل B1 (707 × 1000 mm) · ڤێکتەری ڕوون',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'هێڵکاری زانستی ورد (گەردیلە، ئۆپتیکس، کار و توانا)',
          'چاپی دیوار بۆ پۆلەکانی پڕۆگرامی ئینگلیزی',
          'تێکستی دووزمانەی کوردی و سلایدی سمارتبۆرد',
        ],
      },
      ar: {
        categoryLabel: 'التعليم والفعاليات',
        location: 'المدارس الخاصة في كردستان',
        title: 'ملصق العلوم والفيزياء للمدارس الحديثة في كردستان',
        description:
          'لوحة تعليمية صفية مصممة من متخصص فيزياء—تضم المدارات الذرية، وانكسار الضوء عبر الموشور، ومعادلات الشغل والقدرة بدقة فيكتور عالية.',
        formatSpec: 'ملصق صفي B1 (707 × 1000 مم) · فيكتور عالي الدقة',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'رسومات فيزيائية دقيقة (الذرة، البصريات، الميكانيكا)',
          'ملصق جداري جاهز للطباعة لفصول المنهج الإنجليزي',
          'شروحات ثنائية اللغة ونسخة للسبورة الذكية',
        ],
      },
    },
  },
  {
    id: 'kurdish-tea-packaging',
    number: '05',
    category: 'branding',
    accent: 'teal',
    palette: [
      { hex: '#163A2B', name: 'Zagros Forest' },
      { hex: '#C26D2D', name: 'Copper Foil' },
      { hex: '#FAF4E8', name: 'Natural Cream' },
    ],
    renderArtwork: (showBlueprint) => `
      <svg viewBox="0 0 640 480" class="h-full w-full select-none" role="img" aria-label="Premium Kurdish Black Tea and Cafe Packaging Design">
        <defs>
          <linearGradient id="bgStudio5" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ebe4d8" />
            <stop offset="100%" stop-color="#d5cab9" />
          </linearGradient>
          <linearGradient id="tinGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#112d21" />
            <stop offset="35%" stop-color="#1c4735" />
            <stop offset="75%" stop-color="#163a2b" />
            <stop offset="100%" stop-color="#0d2219" />
          </linearGradient>
          <filter id="packShadow5" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="6" dy="14" stdDeviation="11" flood-color="#1c1917" flood-opacity="0.24" />
          </filter>
        </defs>

        <!-- Soft Studio Backdrop + Walnut Tabletop -->
        <rect width="640" height="480" fill="url(#bgStudio5)" />
        <rect x="0" y="362" width="640" height="118" fill="#5c3d28" />
        <line x1="0" y1="362" x2="640" y2="362" stroke="#7c5439" stroke-width="2" />

        <!-- Cream Retail Carton Box (Left) -->
        <g filter="url(#packShadow5)">
          <rect x="116" y="106" width="168" height="266" rx="4" fill="#faf4e8" stroke="#dfd5c3" stroke-width="1" />
          <polygon points="284,106 318,124 318,354 284,372" fill="#e6dcc9" />
          <polygon points="116,106 150,88 318,124 284,106" fill="#fffaf0" />
          <!-- Copper Geometric Kurdish Carpet Emblem -->
          <g transform="translate(200, 162)" stroke="#c26d2d" stroke-width="1.5" fill="none">
            <polygon points="0,-22 22,0 0,22 -22,0" />
            <polygon points="0,-13 13,0 0,13 -13,0" fill="#c26d2d" fill-opacity="0.16" />
            <circle cx="0" cy="0" r="3.5" fill="#c26d2d" />
          </g>
          <text x="200" y="216" text-anchor="middle" fill="#163a2b" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" letter-spacing="3.5">ZAGROS</text>
          <text x="200" y="238" text-anchor="middle" fill="#c26d2d" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.8" font-weight="600">SPECIALTY BLACK TEA</text>
          <line x1="146" y1="254" x2="254" y2="254" stroke="#d6ccb8" stroke-width="1" />
          <text x="200" y="278" text-anchor="middle" fill="#163a2b" font-family="Noto Sans Arabic, sans-serif" font-size="13" font-weight="700">چای تایبەتی کوردستان</text>
          <text x="200" y="346" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="8">NET WT 250G · LOOSE LEAF</text>
        </g>

        <!-- Forest-Green Cylindrical Metal Tin (Right) -->
        <g filter="url(#packShadow5)">
          <rect x="352" y="136" width="166" height="236" rx="14" fill="url(#tinGrad)" />
          <rect x="348" y="126" width="174" height="32" rx="10" fill="#1c4735" stroke="#c26d2d" stroke-width="1.4" />
          <rect x="352" y="348" width="166" height="6" fill="#c26d2d" opacity="0.85" />
          <!-- Emblem on Tin -->
          <g transform="translate(435, 204)" stroke="#e59a54" stroke-width="1.6" fill="none">
            <polygon points="0,-20 20,0 0,20 -20,0" />
            <circle cx="0" cy="0" r="10" />
            <circle cx="0" cy="0" r="3" fill="#e59a54" />
          </g>
          <text x="435" y="252" text-anchor="middle" fill="#faf4e8" font-family="Plus Jakarta Sans, sans-serif" font-size="19" font-weight="700" letter-spacing="3.5">ZAGROS</text>
          <text x="435" y="272" text-anchor="middle" fill="#e59a54" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.6">CAFÉ RESERVE BLEND</text>
          <text x="435" y="302" text-anchor="middle" fill="#cbd5e1" font-family="Noto Sans Arabic, sans-serif" font-size="11.5" font-weight="600">تێکەڵەی زاگرۆس · هەولێر</text>
        </g>

        <!-- Packaging Dieline Indicator (Bottom) -->
        <g transform="translate(28, 434)">
          <rect x="0" y="0" width="14" height="14" rx="2" fill="#163A2B" />
          <rect x="19" y="0" width="14" height="14" rx="2" fill="#C26D2D" />
          <rect x="38" y="0" width="14" height="14" rx="2" fill="#FAF4E8" />
          <text x="62" y="11" fill="#f5efe6" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">CARTON DIELINE + METAL TIN WRAP</text>
        </g>

        ${renderBlueprintOverlay(showBlueprint, '#fbbf24')}
      </svg>
    `,
    locales: {
      en: {
        categoryLabel: 'Logos & Branding',
        location: 'Kurdish Retail & Hospitality',
        title: 'Premium Kurdish Tea & Café Packaging',
        description:
          'Custom packaging identity pairing cream matte cartons and forest-green metal tins with geometric Kurdish motif seals, copper foil bands, and clean bilingual shelf hierarchy.',
        formatSpec: 'Print Carton Dieline (105 × 180 mm) + Cylindrical Tin Label',
        fontSpec: 'Plus Jakarta Sans + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'Traditional-inspired geometric vector emblem & copper seal',
          'Die-cut retail carton & cylindrical tea tin print templates',
          'Erbil café shelf branding & bilingual product labels',
        ],
      },
      ku: {
        categoryLabel: 'لۆگۆ و براندینگ',
        location: 'بازاڕی کوردی و کافێکان',
        title: 'پاکێجینگ و براندی چای کوردی و کافێی تایبەت',
        description:
          'ناسنامەی پاکێجینگ کە کارتۆنی کرێم و قوتووی کانزایی سەوزی تۆخ لەگەڵ نەخشی کوردەواری بڕۆنزی و تێکستی دووزمانە کۆدەکاتەوە.',
        formatSpec: 'نەخشەی بڕینی کارتۆن (Dieline) + لێبڵی قوتووی کانزایی',
        fontSpec: 'Plus Jakarta Sans + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'نەخش و لۆگۆی کوردەواری ڤێکتەر بە ڕەنگی مس و بڕۆنز',
          'نەخشەی بڕین و چاپی پاکێجی کارتۆن و قوتوو',
          'براندینگی کافێ و لێبڵی دووزمانە بۆ فرۆشتن',
        ],
      },
      ar: {
        categoryLabel: 'الشعارات والهوية',
        location: 'الأسواق والمقاهي في كردستان',
        title: 'تغليف وهوية الشاي الكردي الفاخر والمقاهي',
        description:
          'تصميم عبوات متكاملة تجمع بين الكرتون الكريمي غير اللامع والعلب المعدنية الخضراء مع زخارف هندسية نحاسية وخطوط عربية وكردية واضحة.',
        formatSpec: 'مخطط قص وتغليف كرتوني + ملصق علبة معدنية أسطوانية',
        fontSpec: 'Plus Jakarta Sans + Noto Sans Arabic + JetBrains Mono',
        deliverables: [
          'شعار زخرفي متجه مستوحى من التراث الكردي',
          'قوالب طباعة وقص دقيقة للكرتون والعلب المعدنية',
          'ملصقات منتجات ثنائية اللغة لعرض المقاهي والتجزئة',
        ],
      },
    },
  },
  {
    id: 'kurdistan-tech-summit',
    number: '06',
    category: 'education',
    accent: 'violet',
    palette: [
      { hex: '#0F172A', name: 'Slate Charcoal' },
      { hex: '#10B981', name: 'Signal Emerald' },
      { hex: '#F1F5F9', name: 'Summit Paper' },
    ],
    renderArtwork: (showBlueprint) => `
      <svg viewBox="0 0 640 480" class="h-full w-full select-none" role="img" aria-label="Kurdistan Tech Summit Exhibition Banner and Swiss Grid Poster">
        <defs>
          <linearGradient id="lobbyWall6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
          <filter id="exShadow6" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="4" dy="12" stdDeviation="10" flood-color="#0f172a" flood-opacity="0.25" />
          </filter>
        </defs>

        <!-- Modern Exhibition Architectural Wall -->
        <rect width="640" height="480" fill="url(#lobbyWall6)" />
        <line x1="360" y1="0" x2="360" y2="480" stroke="#94a3b8" stroke-width="0.8" opacity="0.5" />
        <line x1="0" y1="240" x2="640" y2="240" stroke="#94a3b8" stroke-width="0.8" opacity="0.35" />

        <!-- Roll-Up Exhibition Stand (Left) -->
        <g filter="url(#exShadow6)">
          <!-- Stand Base -->
          <rect x="66" y="424" width="194" height="16" rx="4" fill="#334155" />
          <rect x="78" y="46" width="170" height="378" fill="#0f172a" />
          <!-- Top Band -->
          <text x="94" y="84" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" letter-spacing="1.8">ERBIL · KURDISTAN</text>
          <text x="94" y="109" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700">KURDISTAN</text>
          <text x="94" y="130" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700">TECH SUMMIT</text>
          <!-- Zagros Mountain Ridge Vector Art -->
          <polyline points="86,184 114,158 142,174 172,148 202,168 238,154" fill="none" stroke="#10b981" stroke-width="1.6" />
          <polyline points="86,194 118,170 148,184 178,160 210,178 238,166" fill="none" stroke="#38bdf8" stroke-width="0.9" opacity="0.65" />
          <!-- Structured Schedule Rows -->
          <line x1="94" y1="214" x2="232" y2="214" stroke="#334155" stroke-width="1" />
          <text x="94" y="236" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">01 · KEYNOTES</text>
          <text x="94" y="252" fill="#cbd5e1" font-family="DM Sans, sans-serif" font-size="9">EdTech &amp; AI Systems</text>
          <line x1="94" y1="266" x2="232" y2="266" stroke="#1e293b" stroke-width="1" />
          <text x="94" y="288" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">02 · WORKSHOPS</text>
          <text x="94" y="304" fill="#cbd5e1" font-family="DM Sans, sans-serif" font-size="9">Web Engineering &amp; UI</text>
          <line x1="94" y1="318" x2="232" y2="318" stroke="#1e293b" stroke-width="1" />
          <text x="94" y="340" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">03 · HACKATHON</text>
          <text x="94" y="356" fill="#cbd5e1" font-family="Noto Sans Arabic, sans-serif" font-size="9.5">لوتکەی تەکنەلۆژیای هەولێر</text>
          <rect x="94" y="382" width="138" height="22" rx="3" fill="#10b981" />
          <text x="163" y="396" text-anchor="middle" fill="#06281e" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">KTS · ERBIL EDITION</text>
        </g>

        <!-- Framed Conference Grid Poster (Right) -->
        <g filter="url(#exShadow6)">
          <rect x="304" y="64" width="276" height="352" rx="3" fill="#1e293b" />
          <rect x="314" y="74" width="256" height="332" fill="#f8fafc" />
        </g>

        <!-- Swiss Typographic Grid Inside Conference Poster -->
        <text x="332" y="108" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" letter-spacing="-0.4">KURDISTAN</text>
        <text x="332" y="128" fill="#10b981" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" letter-spacing="-0.4">TECH SUMMIT</text>
        <line x1="332" y1="142" x2="552" y2="142" stroke="#0f172a" stroke-width="1.5" />

        <!-- Vector Elevation Diagram Box -->
        <rect x="332" y="156" width="220" height="84" fill="#0f172a" />
        <polyline points="342,218 378,192 414,208 456,174 494,200 542,182" fill="none" stroke="#10b981" stroke-width="2" />
        <circle cx="456" cy="174" r="3.5" fill="#ffffff" />
        <text x="342" y="232" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="7.5">ZAGROS CONTOUR EMBLEM · VECTOR SPEC</text>

        <!-- Agenda Typography -->
        <text x="332" y="272" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">SPEECH &amp; PANELS</text>
        <line x1="332" y1="282" x2="552" y2="282" stroke="#cbd5e1" stroke-width="1" />
        <text x="332" y="302" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">DESIGN &amp; AI LABS</text>
        <line x1="332" y1="312" x2="552" y2="312" stroke="#cbd5e1" stroke-width="1" />
        <text x="332" y="332" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">STUDENT SHOWCASE</text>
        <line x1="332" y1="342" x2="552" y2="342" stroke="#cbd5e1" stroke-width="1" />
        <text x="332" y="370" fill="#059669" font-family="Noto Sans Arabic, sans-serif" font-size="11.5" font-weight="700">کۆنفرانسی تەکنەلۆژیا و زیرەکی دەستکرد</text>
        <text x="332" y="390" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="8">SWISS GRID 85×200 CM + A2 POSTER</text>

        ${renderBlueprintOverlay(showBlueprint, '#10b981')}
      </svg>
    `,
    locales: {
      en: {
        categoryLabel: 'Education & Events',
        location: 'Erbil, Kurdistan Region',
        title: 'Kurdistan Tech Summit Poster',
        description:
          'Swiss-grid conference poster and 85 × 200 cm roll-up exhibition stand incorporating minimalist Zagros mountain vector contours, bilingual Sorani headers, and slate-emerald brand system.',
        formatSpec: 'Roll-Up Banner (850 × 2000 mm) + Framed A2 Swiss Poster',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'Zagros contour vector emblem & event brand architecture',
          'Print-ready exhibition roll-up banner & multi-track poster',
          'Bilingual event identity guidelines & social header suite',
        ],
      },
      ku: {
        categoryLabel: 'پەروەردە و بۆنەکان',
        location: 'هەولێر، هەرێمی کوردستان',
        title: 'پۆستەر و بانەری لوتکەی تەکنەلۆژیای کوردستان',
        description:
          'پۆستەر و ستاندی ڕۆڵئەپ (85 × 200 cm) بە گریدی سویسری و هێڵکاری ڤێکتەری شاخەکانی زاگرۆس، ڕێزبەندی بەرنامەکان و سیستەمی ڕەنگی سەوز و ڕەش.',
        formatSpec: 'بانەری ڕۆڵئەپ (850 × 2000 mm) + پۆستەری چوارچێوەدار A2',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'لۆگۆی هێڵکاری زاگرۆس و ناسنامەی بینراوی کۆنفرانس',
          'دیزاینی تەواوی ستاندی ڕۆڵئەپ و خشتەی بەرنامەکان',
          'پاکێجی گرافیکی بۆنە بۆ سۆشیاڵ میدیا و چاپ',
        ],
      },
      ar: {
        categoryLabel: 'التعليم والفعاليات',
        location: 'أربيل، إقليم كردستان',
        title: 'ملصق وبانر قمة كردستان للتكنولوجيا',
        description:
          'ملصق مؤتمر وحامل عرض (85 × 200 سم) بتخطيط شبكي سويسري يدمج الخطوط المتجهة لجبال زاغروس وجدول الجلسات وهوية لونية متكاملة.',
        formatSpec: 'بانر عرض (850 × 2000 مم) + ملصق مؤطر A2',
        fontSpec: 'Plus Jakarta Sans + JetBrains Mono + Noto Sans Arabic',
        deliverables: [
          'شعار خطي لجبال زاغروس وهوية بصرية كاملة للمؤتمر',
          'ملفات طباعة جاهزة لحامل العرض والملصق الجداري',
          'قوالب إعلانية ثنائية اللغة للمنصات الرقمية',
        ],
      },
    },
  },
];

const ACCENT_MAP: Record<
  GraphicWorkItem['accent'],
  { label: string; hoverBorder: string }
> = {
  blue: {
    label: 'text-blue-600 dark:text-blue-400',
    hoverBorder: 'hover:border-blue-500/55',
  },
  amber: {
    label: 'text-amber-600 dark:text-amber-400',
    hoverBorder: 'hover:border-amber-500/55',
  },
  emerald: {
    label: 'text-emerald-600 dark:text-emerald-400',
    hoverBorder: 'hover:border-emerald-500/55',
  },
  indigo: {
    label: 'text-indigo-600 dark:text-indigo-400',
    hoverBorder: 'hover:border-indigo-500/55',
  },
  teal: {
    label: 'text-teal-600 dark:text-teal-400',
    hoverBorder: 'hover:border-teal-500/55',
  },
  violet: {
    label: 'text-purple-600 dark:text-purple-400',
    hoverBorder: 'hover:border-purple-500/55',
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function initGraphicDesignModule(): (lang: LangCode) => void {
  let activeLang: LangCode = 'en';
  let activeFilter: GraphicCategory = 'all';
  let activeIndex = 0;
  let activeModalView: GraphicModalView = 'mockup';

  const headingEl = document.getElementById('kurdistan-graphic-heading');
  const subEl = document.getElementById('kurdistan-graphic-sub');
  const filterWrapEl = document.getElementById('graphic-filter-bar');
  const gridEl = document.getElementById('kurdistan-graphic-grid');

  const modalEl = document.getElementById('graphic-modal');
  const modalCloseBtn = document.getElementById('graphic-close-btn');
  const modalPrevBtn = document.getElementById('graphic-prev-btn');
  const modalNextBtn = document.getElementById('graphic-next-btn');
  const modalStageEl = document.getElementById('graphic-modal-stage');
  const modalViewToggleEl = document.getElementById('graphic-modal-view-toggle');
  const modalMetaEl = document.getElementById('graphic-modal-meta');
  const modalTitleEl = document.getElementById('graphic-modal-title');
  const modalDescEl = document.getElementById('graphic-modal-desc');
  const modalPaletteLabelEl = document.getElementById('graphic-modal-palette-label');
  const modalPaletteEl = document.getElementById('graphic-modal-palette');
  const modalFormatLabelEl = document.getElementById('graphic-modal-format-label');
  const modalFormatTextEl = document.getElementById('graphic-modal-format-text');
  const modalSpecLabelEl = document.getElementById('graphic-modal-spec-label');
  const modalSpecsEl = document.getElementById('graphic-modal-specs');

  function getFilteredItems(): GraphicWorkItem[] {
    if (activeFilter === 'all') return GRAPHIC_WORKS;
    return GRAPHIC_WORKS.filter((item) => item.category === activeFilter);
  }

  function renderModal(index: number): void {
    activeIndex = (index + GRAPHIC_WORKS.length) % GRAPHIC_WORKS.length;
    const item = GRAPHIC_WORKS[activeIndex];
    const loc = item.locales[activeLang] || item.locales.en;
    const ui = GRAPHIC_UI[activeLang] || GRAPHIC_UI.en;
    const cls = ACCENT_MAP[item.accent];

    if (modalStageEl) {
      modalStageEl.innerHTML = item.renderArtwork(activeModalView === 'blueprint');
    }

    if (modalViewToggleEl) {
      const views: Array<{ key: GraphicModalView; label: string }> = [
        { key: 'mockup', label: ui.viewMockup },
        { key: 'blueprint', label: ui.viewBlueprint },
      ];
      modalViewToggleEl.innerHTML = views
        .map((v) => {
          const active = activeModalView === v.key;
          return `
            <button
              type="button"
              data-graphic-view="${v.key}"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }"
            >
              ${escapeHtml(v.label)}
            </button>
          `;
        })
        .join('');

      modalViewToggleEl.querySelectorAll<HTMLButtonElement>('[data-graphic-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeModalView = (btn.getAttribute('data-graphic-view') || 'mockup') as GraphicModalView;
          renderModal(activeIndex);
        });
      });
    }

    if (modalMetaEl) {
      modalMetaEl.textContent = `${item.number} · ${loc.categoryLabel} · ${loc.location} · ${activeIndex + 1} ${ui.countLabel}`;
      modalMetaEl.className = `text-xs font-semibold ${cls.label}`;
    }
    if (modalTitleEl) modalTitleEl.textContent = loc.title;
    if (modalDescEl) modalDescEl.textContent = loc.description;
    if (modalPaletteLabelEl) modalPaletteLabelEl.textContent = ui.paletteLabel;
    if (modalFormatLabelEl) modalFormatLabelEl.textContent = ui.typeFormatLabel;
    if (modalSpecLabelEl) modalSpecLabelEl.textContent = ui.deliverablesLabel;
    if (modalCloseBtn) modalCloseBtn.setAttribute('aria-label', ui.closeLabel);
    if (modalPrevBtn) modalPrevBtn.setAttribute('aria-label', ui.prevLabel);
    if (modalNextBtn) modalNextBtn.setAttribute('aria-label', ui.nextLabel);

    if (modalPaletteEl) {
      modalPaletteEl.innerHTML = item.palette
        .map(
          (sw) => `
          <div class="flex items-center gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800/85 bg-white/75 dark:bg-slate-900/65 px-2.5 py-2">
            <span class="h-6 w-6 shrink-0 rounded-md border border-slate-300/60 dark:border-slate-700/60 shadow-inner" style="background-color: ${escapeHtml(sw.hex)}" aria-hidden="true"></span>
            <div class="min-w-0">
              <p class="font-mono-tabular text-[11px] font-semibold text-slate-900 dark:text-slate-100">${escapeHtml(sw.hex)}</p>
              <p class="truncate text-[10px] text-slate-500 dark:text-slate-400">${escapeHtml(sw.name)}</p>
            </div>
          </div>`
        )
        .join('');
    }

    if (modalFormatTextEl) {
      modalFormatTextEl.innerHTML = `
        <p class="text-xs font-medium text-slate-800 dark:text-slate-200">${escapeHtml(loc.formatSpec)}</p>
        <p class="mt-1 font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(loc.fontSpec)}</p>
      `;
    }

    if (modalSpecsEl) {
      modalSpecsEl.innerHTML = loc.deliverables
        .map(
          (line, idx) => `
          <div class="flex items-start gap-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800/85 bg-white/75 dark:bg-slate-900/60 px-3.5 py-2.5">
            <span class="font-mono-tabular mt-0.5 text-xs font-bold ${cls.label}">0${idx + 1}</span>
            <p class="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">${escapeHtml(line)}</p>
          </div>`
        )
        .join('');
    }
  }

  function openModal(index: number): void {
    if (!modalEl) return;
    activeModalView = 'mockup';
    renderModal(index);
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal(): void {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  function renderFilters(): void {
    if (!filterWrapEl) return;
    const ui = GRAPHIC_UI[activeLang] || GRAPHIC_UI.en;
    const keys: GraphicCategory[] = ['all', 'branding', 'posters', 'education'];

    filterWrapEl.innerHTML = keys
      .map((key) => {
        const isActive = activeFilter === key;
        return `
          <button
            type="button"
            data-graphic-filter="${key}"
            class="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
            }"
          >
            ${escapeHtml(ui.filters[key])}
          </button>
        `;
      })
      .join('');

    filterWrapEl.querySelectorAll<HTMLButtonElement>('[data-graphic-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = (btn.getAttribute('data-graphic-filter') || 'all') as GraphicCategory;
        activeFilter = nextFilter;
        renderFilters();
        renderCards();
      });
    });
  }

  function renderCards(): void {
    if (!gridEl) return;
    const ui = GRAPHIC_UI[activeLang] || GRAPHIC_UI.en;
    const items = getFilteredItems();

    gridEl.innerHTML = items
      .map((item) => {
        const globalIdx = GRAPHIC_WORKS.findIndex((w) => w.id === item.id);
        const loc = item.locales[activeLang] || item.locales.en;
        const cls = ACCENT_MAP[item.accent];

        const swatchesHtml = item.palette
          .map(
            (sw) =>
              `<span class="h-3.5 w-3.5 rounded-sm border border-slate-400/40" style="background-color: ${escapeHtml(sw.hex)}" title="${escapeHtml(sw.hex)}"></span>`
          )
          .join('');

        return `
          <article
            data-graphic-index="${globalIdx}"
            role="button"
            tabindex="0"
            aria-label="${escapeHtml(loc.title)} — ${escapeHtml(ui.inspectBtn)}"
            class="graphic-showcase-card group glass-surface interactive-card ${cls.hoverBorder} flex cursor-pointer flex-col overflow-hidden rounded-2xl text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div class="relative aspect-[4/3] w-full overflow-hidden border-b hairline-divider bg-slate-200 dark:bg-slate-900 transition-transform duration-300 group-hover:scale-[1.015]">
              ${item.renderArtwork(false)}
            </div>

            <div class="flex flex-1 flex-col p-5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1.5 text-xs font-medium ${cls.label} min-w-0">
                  <span class="font-mono-tabular">${escapeHtml(item.number)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(loc.categoryLabel)}</span>
                  <span aria-hidden="true">·</span>
                  <span class="truncate text-slate-500 dark:text-slate-400">${escapeHtml(loc.location)}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0" aria-hidden="true">
                  ${swatchesHtml}
                </div>
              </div>

              <h4 class="mt-1.5 font-display text-base sm:text-lg font-semibold leading-snug text-slate-950 dark:text-slate-50">
                ${escapeHtml(loc.title)}
              </h4>

              <p class="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                ${escapeHtml(loc.description)}
              </p>

              <div class="mt-4 flex items-center justify-between border-t hairline-divider pt-3 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>${escapeHtml(ui.inspectBtn)}</span>
                <svg class="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    gridEl.querySelectorAll<HTMLElement>('.graphic-showcase-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-graphic-index') || '0', 10);
        openModal(idx);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = parseInt(card.getAttribute('data-graphic-index') || '0', 10);
          openModal(idx);
        }
      });
    });
  }

  function renderAll(lang: LangCode): void {
    activeLang = lang;
    const ui = GRAPHIC_UI[lang] || GRAPHIC_UI.en;
    if (headingEl) headingEl.textContent = ui.galleryHeading;
    if (subEl) subEl.textContent = ui.gallerySub;

    renderFilters();
    renderCards();

    if (modalEl && !modalEl.classList.contains('hidden')) {
      renderModal(activeIndex);
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => renderModal(activeIndex - 1));
  if (modalNextBtn) modalNextBtn.addEventListener('click', () => renderModal(activeIndex + 1));
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modalEl || modalEl.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      renderModal(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      renderModal(activeIndex + 1);
    }
  });

  renderAll('en');
  return renderAll;
}
