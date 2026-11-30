import type { LangCode } from './infographics';

export type MotionCategory = 'all' | 'edtech' | 'commercial' | 'audio';
export type MotionModalView = 'preview' | 'storyboard';

export interface MotionStoryboardBeat {
  timecode: string;
  label: string;
  visualNote: string;
  motionSpec: string;
  audioCue: string;
}

export interface MotionLocaleContent {
  styleTag: string;
  audience: string;
  title: string;
  summary: string;
  hook: string;
  scenes: string;
  outcome: string;
  toolsSpec: string;
  deliverableSpec: string;
  beats: [MotionStoryboardBeat, MotionStoryboardBeat, MotionStoryboardBeat];
}

export interface MotionReelItem {
  id: string;
  number: string;
  duration: string;
  aspect: string;
  fps: string;
  category: Exclude<MotionCategory, 'all'>;
  accent: 'blue' | 'emerald' | 'cyan' | 'amber' | 'violet';
  renderStage: (beatIndex: number, showTimelineBar?: boolean) => string;
  locales: Record<LangCode, MotionLocaleContent>;
}

export const MOTION_UI: Record<
  LangCode,
  {
    showcaseHeading: string;
    showcaseSub: string;
    filters: Record<MotionCategory, string>;
    hookLabel: string;
    scenesLabel: string;
    outcomeLabel: string;
    previewBtn: string;
    viewLivePreview: string;
    viewStoryboard: string;
    playLabel: string;
    pauseLabel: string;
    beatPrefix: string;
    breakdownTitle: string;
    specsTitle: string;
    durationFormatLabel: string;
    toolsLabel: string;
    audienceLabel: string;
    deliverableLabel: string;
    motionNoteLabel: string;
    audioCueLabel: string;
    requestBtn: string;
    countLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  }
> = {
  en: {
    showcaseHeading: 'Motion Design, Storyboards & Video Editing Showcase',
    showcaseSub:
      'Interactive motion reels engineered for schools, tech startups, and Kurdistan commercial brands—featuring structured hooks, visual scene pacing, and synchronized audio storytelling. Click any reel to preview live motion & storyboards.',
    filters: {
      all: 'All Reels',
      edtech: 'EdTech & Science',
      commercial: 'AI & Commercial',
      audio: 'Audio & Lyric',
    },
    hookLabel: 'Hook',
    scenesLabel: 'Visual Scenes',
    outcomeLabel: 'Outcome',
    previewBtn: 'Preview Motion & Storyboard',
    viewLivePreview: 'Live Motion Preview',
    viewStoryboard: 'Storyboard & Keyframes',
    playLabel: 'Play Motion',
    pauseLabel: 'Pause Motion',
    beatPrefix: 'Scene',
    breakdownTitle: 'Motion Storytelling Breakdown',
    specsTitle: 'Production Specifications',
    durationFormatLabel: 'Runtime & Format',
    toolsLabel: 'Motion & Audio Stack',
    audienceLabel: 'Ideal Audience',
    deliverableLabel: 'Deliverables',
    motionNoteLabel: 'Easing & Camera',
    audioCueLabel: 'Audio & VO',
    requestBtn: 'Request Similar Motion Project',
    countLabel: 'of 5',
    closeLabel: 'Close motion preview',
    prevLabel: 'Previous reel',
    nextLabel: 'Next reel',
  },
  ku: {
    showcaseHeading: 'پێشاندانی مۆشن گرافیک، ستۆری بۆرد و مۆنتاژی ڤیدیۆ',
    showcaseSub:
      'نموونەی مۆشن گرافیکی کارلێکەر بۆ قوتابخانەکان، کۆمپانیا تەکنەلۆژییەکان و براندەکانی کوردستان—بە هۆکی سەرنجڕاکێش، گێڕانەوەی دیمەنەکان و هاوسەنگی دەنگ و وێنە. کلیک لە هەر بەرهەمێک بکە بۆ بینینی جوڵە و ستۆری بۆرد.',
    filters: {
      all: 'هەموو بەرهەمەکان',
      edtech: 'فێرکاری و زانست',
      commercial: 'AI و بازرگانی',
      audio: 'دەنگ و تێکست',
    },
    hookLabel: 'دەستپێک (Hook)',
    scenesLabel: 'دیمەنەکان',
    outcomeLabel: 'ئەنجام',
    previewBtn: 'بینینی جوڵە و ستۆری بۆرد',
    viewLivePreview: 'پێشاندانی جوڵەی ڕاستەوخۆ',
    viewStoryboard: 'ستۆری بۆرد و کیفریم',
    playLabel: 'کارپێکردن',
    pauseLabel: 'وەستان',
    beatPrefix: 'دیمەن',
    breakdownTitle: 'شیکاری گێڕانەوەی مۆشن',
    specsTitle: 'تایبەتمەندییەکانی بەرهەمهێنان',
    durationFormatLabel: 'ماوە و قەبارە',
    toolsLabel: 'ئامرازەکانی مۆشن و دەنگ',
    audienceLabel: 'ئامانجی گونجاو',
    deliverableLabel: 'بەرهەمە تەواوکراوەکان',
    motionNoteLabel: 'جوڵە و کامێرا',
    audioCueLabel: 'دەنگ و میوزیک',
    requestBtn: 'داواکردنی پڕۆژەی هاوشێوە',
    countLabel: 'لە ٥',
    closeLabel: 'داخستنی پێشاندان',
    prevLabel: 'بەرهەمی پێشوو',
    nextLabel: 'بەرهەمی دواتر',
  },
  ar: {
    showcaseHeading: 'معرض الموشن جرافيك، لوحات القصة ومونتاج الفيديو',
    showcaseSub:
      'نماذج موشن جرافيك تفاعلية مصممة للمدارس والشركات التقنية والعلامات التجارية في كردستان—تجمع بين الخطاف البصري، تسلسل المشاهد، وتزامن الصوت والموسيقى. اضغط على أي عمل لمعاينة الحركة ولوحة القصة.',
    filters: {
      all: 'جميع الأعمال',
      edtech: 'التعليم والعلوم',
      commercial: 'AI والإعلانات',
      audio: 'الصوت والشعر',
    },
    hookLabel: 'الخطاف البصري',
    scenesLabel: 'تسلسل المشاهد',
    outcomeLabel: 'النتيجة',
    previewBtn: 'معاينة الحركة ولوحة القصة',
    viewLivePreview: 'معاينة الحركة المباشرة',
    viewStoryboard: 'لوحة القصة والإطارات',
    playLabel: 'تشغيل الحركة',
    pauseLabel: 'إيقاف مؤقت',
    beatPrefix: 'المشهد',
    breakdownTitle: 'تحليل السرد الحركي',
    specsTitle: 'مواصفات الإنتاج',
    durationFormatLabel: 'المدة والصيغة',
    toolsLabel: 'أدوات التحريك والصوت',
    audienceLabel: 'الفئة المستهدفة',
    deliverableLabel: 'المخرجات',
    motionNoteLabel: 'الحركة والكاميرا',
    audioCueLabel: 'الصوت والتعليق',
    requestBtn: 'اطلب مشروع موشن مشابه',
    countLabel: 'من ٥',
    closeLabel: 'إغلاق معاينة الموشن',
    prevLabel: 'العمل السابق',
    nextLabel: 'العمل التالي',
  },
};

function renderPlayheadOverlay(showTimelineBar: boolean, duration: string, accentHex: string): string {
  if (!showTimelineBar) return '';
  return `
    <g transform="translate(20, 326)">
      <rect x="0" y="0" width="600" height="22" rx="6" fill="#020617" fill-opacity="0.82" stroke="#334155" stroke-width="0.9" />
      <text x="12" y="14.5" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">00:00</text>
      <rect x="52" y="8" width="486" height="6" rx="3" fill="#1e293b" />
      <rect x="52" y="8" width="215" height="6" rx="3" fill="${accentHex}" opacity="0.88" />
      <g class="mg-playhead">
        <rect x="52" y="4" width="2.5" height="14" rx="1" fill="#ffffff" />
      </g>
      <text x="588" y="14.5" text-anchor="end" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">${duration}</text>
    </g>
  `;
}

export const MOTION_REELS: MotionReelItem[] = [
  {
    id: 'grade9-hub-explainer',
    number: '01',
    duration: '0:35',
    aspect: '16:9 Widescreen',
    fps: '60 fps',
    category: 'edtech',
    accent: 'blue',
    renderStage: (beatIndex, showTimelineBar = false) => {
      const activeBeat = beatIndex % 3;
      return `
        <svg viewBox="0 0 640 360" class="h-full w-full select-none" role="img" aria-label="Grade 9 Hub Explainer Motion Stage">
          <defs>
            <linearGradient id="mgG9Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#050b1d" />
              <stop offset="55%" stop-color="#0d1b3e" />
              <stop offset="100%" stop-color="#09213a" />
            </linearGradient>
            <linearGradient id="mgG9Glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.34" />
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.16" />
            </linearGradient>
          </defs>

          <rect width="640" height="360" fill="url(#mgG9Bg)" />
          <circle cx="515" cy="78" r="140" fill="url(#mgG9Glow)" />
          <circle cx="120" cy="295" r="115" fill="#1d4ed8" fill-opacity="0.16" />

          <!-- Subtle UI Grid -->
          <g stroke="#334155" stroke-width="0.5" opacity="0.35">
            <line x1="0" y1="90" x2="640" y2="90" />
            <line x1="0" y1="180" x2="640" y2="180" />
            <line x1="0" y1="270" x2="640" y2="270" />
            <line x1="160" y1="0" x2="160" y2="360" />
            <line x1="320" y1="0" x2="320" y2="360" />
            <line x1="480" y1="0" x2="480" y2="360" />
          </g>

          <!-- Top Scene Indicator -->
          <text x="26" y="28" fill="#60a5fa" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" letter-spacing="1.4">GRADE 9 HUB · EDTECH UI MOTION</text>
          <text x="614" y="28" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">BEAT 0${activeBeat + 1} / 03</text>

          <!-- Main Glass App Frame -->
          <g class="mg-float-slow">
            <rect x="86" y="54" width="356" height="236" rx="18" fill="#0f172a" fill-opacity="0.88" stroke="#60a5fa" stroke-opacity="0.52" stroke-width="1.4" />
            <rect x="86" y="54" width="356" height="34" rx="18" fill="#1e293b" fill-opacity="0.72" />
            <circle cx="108" cy="71" r="4" fill="#ef4444" />
            <circle cx="122" cy="71" r="4" fill="#f59e0b" />
            <circle cx="136" cy="71" r="4" fill="#10b981" />
            <rect x="172" y="63" width="180" height="16" rx="5" fill="#0f172a" stroke="#334155" stroke-width="0.8" />
            <text x="262" y="74" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="8.5">grade9hub.vercel.app</text>

            <!-- Language Switcher Pills Inside App -->
            <rect x="108" y="102" width="124" height="24" rx="7" fill="#1e293b" stroke="#475569" stroke-width="0.9" />
            <rect x="${activeBeat === 0 ? 111 : activeBeat === 1 ? 151 : 191}" y="105" width="38" height="18" rx="5" fill="#2563eb" />
            <text x="130" y="117" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">EN</text>
            <text x="170" y="117" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">KU</text>
            <text x="210" y="117" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">AR</text>

            <!-- Interactive Quiz & Textbook Cards -->
            <rect x="108" y="138" width="150" height="62" rx="10" fill="#172554" fill-opacity="0.72" stroke="#3b82f6" stroke-opacity="0.45" />
            <text x="120" y="158" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">CHAPTER QUIZ</text>
            <text x="120" y="176" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">Ohm's Law Lab</text>
            <rect x="120" y="185" width="96" height="5" rx="2.5" fill="#1e3a8a" />
            <rect x="120" y="185" width="74" height="5" rx="2.5" fill="#34d399" />

            <rect x="270" y="138" width="150" height="62" rx="10" fill="#064e3b" fill-opacity="0.52" stroke="#10b981" stroke-opacity="0.45" />
            <text x="282" y="158" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">TEXTBOOK PDF</text>
            <text x="282" y="176" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">Grade 9 Physics</text>
            <text x="282" y="191" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="8.5">MINISTERIAL READY</text>

            <!-- Bottom Progress & Metric Strip -->
            <rect x="108" y="214" width="312" height="56" rx="10" fill="#020617" fill-opacity="0.65" stroke="#334155" stroke-width="0.9" />
            <text x="122" y="234" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600">Interactive Progress &amp; Smart Tutor</text>
            <rect x="122" y="246" width="210" height="7" rx="3.5" fill="#1e293b" />
            <rect x="122" y="246" width="${activeBeat === 0 ? 90 : activeBeat === 1 ? 155 : 210}" height="7" rx="3.5" fill="#3b82f6" />
            <text x="404" y="253" text-anchor="end" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${activeBeat === 0 ? '42%' : activeBeat === 1 ? '78%' : '100%'}</text>
          </g>

          <!-- Floating AI Study Tutor Glass Card -->
          <g class="mg-float-delayed">
            <rect x="402" y="96" width="204" height="156" rx="16" fill="#0b1530" fill-opacity="0.94" stroke="#34d399" stroke-opacity="0.65" stroke-width="1.4" />
            <circle cx="426" cy="122" r="11" fill="#10b981" fill-opacity="0.22" stroke="#34d399" stroke-width="1.2" />
            <text x="426" y="126" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">AI</text>
            <text x="444" y="121" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">AI Study Tutor</text>
            <text x="444" y="133" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="8">TRILINGUAL STEP GUIDE</text>

            <rect x="418" y="148" width="172" height="34" rx="8" fill="#1e293b" fill-opacity="0.85" />
            <text x="428" y="163" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="9">V = I × R = 2.5A × 8Ω</text>
            <text x="428" y="176" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9">Result: 20.0 Volts</text>

            <rect x="418" y="192" width="172" height="44" rx="8" fill="#064e3b" fill-opacity="0.55" stroke="#10b981" stroke-opacity="0.4" />
            <text x="428" y="210" fill="#a7f3d0" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600">Exam Prep · Quiz Mode</text>
            <text x="428" y="225" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="9">KU · EN · AR Instant Sync</text>
          </g>

          <!-- Kinetic Connector Path -->
          <path d="M 380 172 C 392 172, 394 172, 402 172" stroke="#38bdf8" stroke-width="2" fill="none" class="mg-dash-flow" />

          ${renderPlayheadOverlay(showTimelineBar, '0:35', '#3b82f6')}
        </svg>
      `;
    },
    locales: {
      en: {
        styleTag: 'EdTech & UI Motion',
        audience: 'Schools · Grade 9 Students · EdTech Teams',
        title: 'Grade 9 Hub Explainer Motion',
        summary:
          'A crisp 35-second product showcase demonstrating trilingual learning flows, interactive quizzes, textbook access, and an AI study tutor wrapped in smooth glass UI transitions.',
        hook: '0–6s: Opens with chaotic paper notes morphing into a clean glassmorphic Grade 9 Hub card switching live across EN · KU · AR.',
        scenes:
          '6–26s: Smooth parallax UI zooms glide through interactive chapter quizzes, ministerial textbook access, and real-time AI tutor step-by-step physics hints.',
        outcome:
          '26–35s: Clear progress mastery counter hits 100% with an instant QR/URL callout to grade9hub.vercel.app for students and schools.',
        toolsSpec: 'UI Screen Motion · Keyframe Parallax · CapCut · Custom Glass Overlays',
        deliverableSpec: '16:9 Website Explainer + 9:16 Student Reel Cutdown + Bilingual Captions',
        beats: [
          {
            timecode: '0:00 – 0:06',
            label: 'Hook · Trilingual Launch',
            visualNote: 'Glassmorphic Grade 9 Hub window pops into frame while language tabs snap seamlessly across EN, Kurdish, and Arabic.',
            motionSpec: 'Scale 0.92 → 1.0 · Cubic-Bezier (0.16, 1, 0.3, 1) · Soft depth blur',
            audioCue: 'Crisp UI chime + energetic synth pulse',
          },
          {
            timecode: '0:06 – 0:25',
            label: 'Visual Scenes · Quizzes, Textbooks & AI Tutor',
            visualNote: 'Camera glides across interactive chapter quiz cards, ministerial textbook search, and the floating AI Study Tutor solving Ohm’s Law.',
            motionSpec: '3D card tilt + tracked cursor highlight + smooth mask wipes',
            audioCue: 'Clear bilingual voiceover + subtle whoosh transitions',
          },
          {
            timecode: '0:25 – 0:35',
            label: 'Outcome · Exam Readiness CTA',
            visualNote: 'Progress ring fills to 100% mastery before locking onto the live grade9hub.vercel.app badge.',
            motionSpec: 'Stroke-dashoffset progress sweep + crisp end-card lockup',
            audioCue: 'Uplifting chord resolve + final CTA chime',
          },
        ],
      },
      ku: {
        styleTag: 'مۆشنی فێرکاری و UI',
        audience: 'قوتابخانەکان · قوتابیانی پۆلی ٩ · تیمەکانی EdTech',
        title: 'مۆشنی ناساندنی سەکۆی پۆلی ٩ (Grade 9 Hub)',
        summary:
          'ڤیدیۆیەکی ٣٥ چرکەیی مۆدێرن بۆ پیشاندانی گەشتی فێربوون بە سێ زمان، تاقیکردنەوەی کارلێکەر، کتێبی وانە و مامۆستای زیرەکی AI بە جوڵەی نەرمی ڕووکاری شوشەیی.',
        hook: '٠–٦ چرکە: لە تێبینییە پەرشوبڵاوەکانی کاغەزەوە دەست پێدەکات و دەگۆڕێت بۆ کارتی سەکۆی پۆلی ٩ کە بە خێرایی نێوان کوردی، ئینگلیزی و عەرەبی دەگۆڕێت.',
        scenes:
          '٦–٢٦ چرکە: زووم و جوڵەی نەرمی ڕووکار لە نێوان کویزەکان، کتێبی خوێندن و وەڵامدەرەوەی زیرەکی AI بۆ شیکارکردنی هەنگاو بە هەنگاوی فیزیا.',
        outcome:
          '٢٦–٣٥ چرکە: گەیشتنی ڕێژەی ئامادەکاری بۆ ١٠٠٪ لەگەڵ پیشاندانی ناونیشانی ڕاستەوخۆی grade9hub.vercel.app بۆ قوتابیان و قوتابخانەکان.',
        toolsSpec: 'جوڵەی UI · پارالاکسی کیفریم · CapCut · ڕووکاری شوشەیی',
        deliverableSpec: 'ڤیدیۆی سەرەکی 16:9 + کورتەڤیدیۆی سۆشیاڵ 9:16 + ژێرنووسی دووزمانە',
        beats: [
          {
            timecode: '0:00 – 0:06',
            label: 'دەستپێک · کارکردن بە سێ زمان',
            visualNote: 'پەنجەرەی سەکۆی پۆلی ٩ بە ڕووکاری شوشەیی دەردەکەوێت و بە نەرمی نێوان ئینگلیزی، کوردی و عەرەبی دەگۆڕێت.',
            motionSpec: 'گەورەبوونی نەرم 0.92 → 1.0 · ئێزینگ بە Cubic-Bezier',
            audioCue: 'دەنگی کلیک و ڕیتمی سەرەتایی',
          },
          {
            timecode: '0:06 – 0:25',
            label: 'دیمەنەکان · کویز، کتێب و مامۆستای AI',
            visualNote: 'جوڵەی کامێرا بەسەر کارتەکانی تاقیکردنەوە، گەڕانی کتێب و شیکارکردنی پرسیار لە ڕێگەی مامۆستای AI.',
            motionSpec: 'جولەی 3D کارتەکان + نیشاندەری ماوس + گواستنەوەی نەرم',
            audioCue: 'دەنگبێژی ڕوون و کاریگەری دەنگی سووک',
          },
          {
            timecode: '0:25 – 0:35',
            label: 'ئەنجام · بانگەشەی سەکۆ',
            visualNote: 'تەواوبوونی ڕێژەی پێشکەوتن بۆ ١٠٠٪ و دەرکەوتنی ناونیشانی grade9hub.vercel.app.',
            motionSpec: 'پڕبوونی هێڵی پێشکەوتن + لۆگۆی کۆتایی',
            audioCue: 'کۆتاییەکی ئەرێنی و دەنگی بانگەشە',
          },
        ],
      },
      ar: {
        styleTag: 'موشن تعليمي وواجهات UI',
        audience: 'المدارس · طلبة الصف التاسع · فرق التقنية التعليمية',
        title: 'موشن تعريفي لمنصة Grade 9 Hub',
        summary:
          'عرض حركي مدته 35 ثانية يبرز تجربة التعلم بثلاث لغات، الاختبارات التفاعلية، الوصول إلى الكتب، والمعلم الذكي بانتقالات واجهات زجاجية سلسة.',
        hook: '0–6 ث: يبدأ من أوراق الملاحظات المبعثرة التي تتحول بسلاسة إلى واجهة Grade 9 Hub مع تبديل حي بين العربية والكردية والإنجليزية.',
        scenes:
          '6–26 ث: تنقل بصري سلس بين الاختبارات التفاعلية، مكتبة الكتب المدرسية، وشروحات المعلم الذكي خطوة بخطوة لمسائل الفيزياء.',
        outcome:
          '26–35 ث: اكتمال مؤشر الإتقان إلى 100% مع ظهور رابط المنصة grade9hub.vercel.app للطلبة والمدارس.',
        toolsSpec: 'تحريك الواجهات · إطارات Parallax · CapCut · طبقات زجاجية',
        deliverableSpec: 'فيديو عرض 16:9 + نسخة عمودية 9:16 + ترجمة ثنائية اللغة',
        beats: [
          {
            timecode: '0:00 – 0:06',
            label: 'الخطاف · انطلاقة بثلاث لغات',
            visualNote: 'تظهر نافذة Grade 9 Hub الزجاجية مع تبديل سلس بين الإنجليزية والكردية والعربية.',
            motionSpec: 'تكبير سلس 0.92 → 1.0 مع تسارع Cubic-Bezier',
            audioCue: 'نغمة واجهة نقية مع إيقاع حديث',
          },
          {
            timecode: '0:06 – 0:25',
            label: 'المشاهد · اختبارات، كتب ومعلم ذكي',
            visualNote: 'حركة كاميرا بانورامية تستعرض اختبارات الفصول، عرض الكتاب، ومساعد AI لحل قانون أوم.',
            motionSpec: 'إمالة ثلاثية الأبعاد للبطاقات وتتبع مؤشر ذكي',
            audioCue: 'تعليق صوتي واضح وانتقالات سلسة',
          },
          {
            timecode: '0:25 – 0:35',
            label: 'النتيجة · جاهزية الامتحان والرابط',
            visualNote: 'امتلاء شريط الإنجاز إلى 100% مع تثبيت بطاقة رابط grade9hub.vercel.app.',
            motionSpec: 'تعبئة خط التقدم وختام متزن للشعار',
            audioCue: 'خاتمة موسيقية مبهجة',
          },
        ],
      },
    },
  },
  {
    id: 'renma-ai-automation',
    number: '02',
    duration: '0:30',
    aspect: '16:9 Widescreen',
    fps: '60 fps',
    category: 'commercial',
    accent: 'emerald',
    renderStage: (beatIndex, showTimelineBar = false) => {
      const activeBeat = beatIndex % 3;
      return `
        <svg viewBox="0 0 640 360" class="h-full w-full select-none" role="img" aria-label="Renma AI Automation and Workflow Motion Stage">
          <defs>
            <linearGradient id="mgRenmaBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#031312" />
              <stop offset="55%" stop-color="#062825" />
              <stop offset="100%" stop-color="#091a2d" />
            </linearGradient>
          </defs>

          <rect width="640" height="360" fill="url(#mgRenmaBg)" />
          <circle cx="320" cy="180" r="145" fill="#10b981" fill-opacity="0.12" />

          <!-- Header Meta -->
          <text x="26" y="28" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" letter-spacing="1.4">RENMA AI · WORKFLOW AUTOMATION MOTION</text>
          <text x="614" y="28" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">BEAT 0${activeBeat + 1} / 03</text>

          <!-- Left Input Nodes (Manual Paper / Messages / Media) -->
          <g class="mg-float-slow">
            <rect x="38" y="76" width="144" height="54" rx="11" fill="#0f172a" fill-opacity="0.9" stroke="#475569" />
            <text x="54" y="99" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">INPUT 01</text>
            <text x="54" y="116" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Paper &amp; PDF OCR</text>

            <rect x="38" y="148" width="144" height="54" rx="11" fill="#0f172a" fill-opacity="0.9" stroke="#475569" />
            <text x="54" y="171" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">INPUT 02</text>
            <text x="54" y="188" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Kurdish Chat Queries</text>

            <rect x="38" y="220" width="144" height="54" rx="11" fill="#0f172a" fill-opacity="0.9" stroke="#475569" />
            <text x="54" y="243" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">INPUT 03</text>
            <text x="54" y="260" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Voice &amp; Ad Briefs</text>
          </g>

          <!-- Animated Data Flow Wires -->
          <path d="M 182 103 C 228 103, 224 175, 266 175" stroke="#34d399" stroke-width="2" fill="none" class="mg-dash-flow" />
          <path d="M 182 175 L 266 175" stroke="#38bdf8" stroke-width="2.2" fill="none" class="mg-dash-flow" />
          <path d="M 182 247 C 228 247, 224 175, 266 175" stroke="#34d399" stroke-width="2" fill="none" class="mg-dash-flow" />

          <path d="M 374 175 C 414 175, 418 112, 456 112" stroke="#34d399" stroke-width="2" fill="none" class="mg-dash-flow" />
          <path d="M 374 175 L 456 175" stroke="#38bdf8" stroke-width="2.2" fill="none" class="mg-dash-flow" />
          <path d="M 374 175 C 414 175, 418 238, 456 238" stroke="#34d399" stroke-width="2" fill="none" class="mg-dash-flow" />

          <!-- Central Renma AI Engine Hub -->
          <g>
            <circle cx="320" cy="175" r="56" fill="#064e3b" fill-opacity="0.72" stroke="#10b981" stroke-width="2" />
            <circle cx="320" cy="175" r="68" fill="none" stroke="#34d399" stroke-width="1" stroke-dasharray="6 5" class="mg-orbit" />
            <text x="320" y="168" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">RENMA</text>
            <text x="320" y="186" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800">AI CORE</text>
          </g>

          <!-- Right Output Automated Results -->
          <g class="mg-float-delayed">
            <rect x="456" y="84" width="146" height="54" rx="11" fill="#064e3b" fill-opacity="0.78" stroke="#34d399" />
            <text x="470" y="106" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="8.5">ARCHIVED · 0.4s</text>
            <text x="470" y="123" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Indexed Database</text>

            <rect x="456" y="148" width="146" height="54" rx="11" fill="#0c4a6e" fill-opacity="0.82" stroke="#38bdf8" />
            <text x="470" y="170" fill="#bae6fd" font-family="JetBrains Mono, monospace" font-size="8.5">24/7 KURDISH BOT</text>
            <text x="470" y="187" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Instant Auto-Reply</text>

            <rect x="456" y="212" width="146" height="54" rx="11" fill="#064e3b" fill-opacity="0.78" stroke="#34d399" />
            <text x="470" y="234" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="8.5">AI MEDIA READY</text>
            <text x="470" y="251" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Audio &amp; Campaign</text>
          </g>

          ${renderPlayheadOverlay(showTimelineBar, '0:30', '#10b981')}
        </svg>
      `;
    },
    locales: {
      en: {
        styleTag: 'Tech & AI Motion',
        audience: 'Companies · Institutions · Operations Teams',
        title: 'Renma AI Automation & Workflow Motion',
        summary:
          'A fast-paced 30-second tech explainer visualizing how Renma AI transforms repetitive manual bottlenecks into automated Kurdish chatbots, OCR archives, and AI media pipelines.',
        hook: '0–5s: Split-screen comparison turns overloaded spreadsheets and paper files into a glowing three-node Renma AI pipeline.',
        scenes:
          '5–22s: Animated vector data wires pulse through the Renma core—showing Kurdish AI customer replies, instant OCR document indexing, and AI voice/media generation.',
        outcome:
          '22–30s: Displays measurable time-saved counters and clean Renma AI brand lockup ready for business pitches.',
        toolsSpec: 'Node Pipeline Animation · Motion Typography · ElevenLabs · CapCut',
        deliverableSpec: '16:9 Pitch Deck Video + LinkedIn/Instagram 1:1 Cut + Kurdish/English VO',
        beats: [
          {
            timecode: '0:00 – 0:05',
            label: 'Hook · Manual Chaos to Clean System',
            visualNote: 'Paper folders and repetitive manual rows compress rapidly into three clean input nodes.',
            motionSpec: 'Snappy ease-out compression + grid snap transition',
            audioCue: 'Mechanical click stack resolving into clean synth sweep',
          },
          {
            timecode: '0:05 – 0:22',
            label: 'Visual Scenes · Kurdish Chatbot, OCR & AI Media',
            visualNote: 'Glowing emerald data packets travel through the central Renma AI core, lighting up OCR archiving, 24/7 Kurdish chat, and media generation.',
            motionSpec: 'Animated Bezier dash flow + rotating core orbital ring',
            audioCue: 'Rhythmic data pulses synced to tight voiceover bullets',
          },
          {
            timecode: '0:22 – 0:30',
            label: 'Outcome · Operational Speed',
            visualNote: 'KPI cards count up speed gains before locking onto Renma AI identity and contact callout.',
            motionSpec: 'Tabular counter roll + clean center zoom lockup',
            audioCue: 'Crisp tech riser + final chime',
          },
        ],
      },
      ku: {
        styleTag: 'مۆشنی تەکنەلۆژیا و AI',
        audience: 'کۆمپانیاکان · دامەزراوەکان · تیمەکانی کارگێڕی',
        title: 'مۆشنی ئۆتۆماتیکردن و سیستەمی ڕێنما (Renma AI)',
        summary:
          'ڤیدیۆیەکی خێرای ٣٠ چرکەیی کە پیشانی دەدات چۆن ڕێنما AI کارە دەستییە دووبارەبووەکان دەگۆڕێت بۆ ئۆتۆماتیکی خێرا، چاتبۆتی کوردی، ئەرشیفکردنی OCR و میدیای زیرەک.',
        hook: '٠–٥ چرکە: بەراوردکردنی شاشە لە نێوان قەرەباڵغی فایلە کاغەزییەکان و سیستەمە سێ هێڵییەکەی ڕێنما AI.',
        scenes:
          '٥–٢٢ چرکە: جوڵەی هێڵەکانی داتا بەرەو ناوەندی ڕێنما—پیشاندانی وەڵامدانەوەی خودکاری چاتبۆتی کوردی، خوێندنەوەی OCR و بەرهەمهێنانی میدیا و دەنگی AI.',
        outcome:
          '٢٢–٣٠ چرکە: دەرکەوتنی ئاماری پاشەکەوتکردنی کات و لۆگۆی فەرمی ڕێنما AI بۆ پێشکەشکردن بە کۆمپانیاکان.',
        toolsSpec: 'ئەنیمەیشنی هێڵی داتا · تایپۆگرافیای جوڵاو · ElevenLabs · CapCut',
        deliverableSpec: 'ڤیدیۆی پرێزنتەیشن 16:9 + کۆپی سۆشیاڵ 1:1 + دەنگبێژی کوردی/ئینگلیزی',
        beats: [
          {
            timecode: '0:00 – 0:05',
            label: 'دەستپێک · لە ئاڵۆزییەوە بۆ سیستەم',
            visualNote: 'فایلە کاغەزییەکان بە خێرایی کۆدەبنەوە و دەبن بە سێ خاڵی داخڵبوونی پاک.',
            motionSpec: 'جولەی خێرای snap + گواستنەوەی گرید',
            audioCue: 'دەنگی تەکنەلۆژی و ڕیتمی خێرا',
          },
          {
            timecode: '0:05 – 0:22',
            label: 'دیمەنەکان · چاتبۆتی کوردی، OCR و میدیای AI',
            visualNote: 'پاکێجەکانی داتا بە ناوەندی ڕێنمادا تێدەپەڕن و ئەرشیفی OCR و وەڵامدەرەوەی کوردی چالاک دەکەن.',
            motionSpec: 'ڕۆیشتنی هێڵی Bezier + خولانەوەی بازنەی ناوەندی',
            audioCue: 'پەڵسی داتا لەگەڵ ڕوونکردنەوەی کورت',
          },
          {
            timecode: '0:22 – 0:30',
            label: 'ئەنجام · خێرایی کارکردن',
            visualNote: 'ژماردنی پاشەکەوتی کات و لۆگۆی کۆتایی ڕێنما AI.',
            motionSpec: 'ژماردنی خێرای ئامارەکان + قوفڵی کۆتایی',
            audioCue: 'تۆنی کۆتایی پرۆفیشناڵ',
          },
        ],
      },
      ar: {
        styleTag: 'موشن التقنية والذكاء الاصطناعي',
        audience: 'الشركات · المؤسسات · فرق العمليات',
        title: 'موشن أتمتة الأعمال والنظام الذكي — Renma AI',
        summary:
          'فيديو تقني سريع مدته 30 ثانية يوضح كيف تحوّل منصة Renma AI المهام اليدوية المتكررة إلى مسارات مؤتمتة، روبوتات محادثة كردية، أرشفة OCR، وإنتاج وسائط بالذكاء الاصطناعي.',
        hook: '0–5 ث: مقارنة بصرية سريعة تضغط الملفات الورقية المتراكمة إلى ثلاثة مسارات ذكية متصلة بنواة Renma AI.',
        scenes:
          '5–22 ث: تدفق نبضات البيانات عبر نواة Renma—إبراز الرد الآلي باللغة الكردية، الفهرسة الفورية عبر OCR، وتوليد الوسائط الصوتية.',
        outcome:
          '22–30 ث: استعراض مؤشرات توفير الوقت مع شعار Renma AI الجاهز للعروض المؤسسية.',
        toolsSpec: 'تحريك مسارات العقد · تايبوغرافي تقني · ElevenLabs · CapCut',
        deliverableSpec: 'فيديو عرض 16:9 + نسخة مربعة للشبكات الاجتماعية + تعليق ثنائي اللغة',
        beats: [
          {
            timecode: '0:00 – 0:05',
            label: 'الخطاف · من الفوضى اليدوية إلى الأتمتة',
            visualNote: 'انضغاط الملفات والجداول اليدوية إلى ثلاث عقد إدخال نظيفة.',
            motionSpec: 'انتقال سريع ومحاذاة شبكية دقيقة',
            audioCue: 'إيقاع تقني متصاعد',
          },
          {
            timecode: '0:05 – 0:22',
            label: 'المشاهد · بوت كردي، OCR، ووسائط AI',
            visualNote: 'تمر حزم البيانات المضيئة عبر النواة لتفعيل الأرشفة والرد الفوري وتوليد المحتوى.',
            motionSpec: 'تدفق خطوط Bezier ودوران الحلقة المركزية',
            audioCue: 'نبضات رقمية متزامنة مع النقاط الرئيسية',
          },
          {
            timecode: '0:22 – 0:30',
            label: 'النتيجة · كفاءة التشغيل',
            visualNote: 'عدادات الأداء الزمني مع تثبيت هوية Renma AI.',
            motionSpec: 'عدّاد أرقام سريع وختام مركزي متزن',
            audioCue: 'نغمة ختامية احترافية',
          },
        ],
      },
    },
  },
  {
    id: 'zanxwazi-science-explainer',
    number: '03',
    duration: '0:50',
    aspect: '16:9 Widescreen',
    fps: '60 fps',
    category: 'edtech',
    accent: 'cyan',
    renderStage: (beatIndex, showTimelineBar = false) => {
      const activeBeat = beatIndex % 3;
      return `
        <svg viewBox="0 0 640 360" class="h-full w-full select-none" role="img" aria-label="Zanxwazi Curiosity Science Explainer Motion Stage">
          <defs>
            <linearGradient id="mgSciBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#040d1e" />
              <stop offset="55%" stop-color="#0a1f3d" />
              <stop offset="100%" stop-color="#072c3d" />
            </linearGradient>
          </defs>

          <rect width="640" height="360" fill="url(#mgSciBg)" />
          <circle cx="195" cy="182" r="128" fill="#06b6d4" fill-opacity="0.14" />
          <circle cx="470" cy="175" r="115" fill="#6366f1" fill-opacity="0.14" />

          <!-- Header Meta -->
          <text x="26" y="28" fill="#22d3ee" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" letter-spacing="1.4">ZANXWAZI · CURIOSITY SCIENCE MOTION</text>
          <text x="614" y="28" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">BEAT 0${activeBeat + 1} / 03</text>

          <!-- Left Animated Bohr Atomic Diagram -->
          <g transform="translate(182, 180)">
            <circle cx="0" cy="0" r="12" fill="#22d3ee" />
            <circle cx="0" cy="0" r="22" fill="#22d3ee" fill-opacity="0.22" />
            <g class="mg-orbit">
              <ellipse cx="0" cy="0" rx="84" ry="30" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.78" />
              <circle cx="84" cy="0" r="5" fill="#fde047" />
              <circle cx="-84" cy="0" r="4" fill="#38bdf8" />
            </g>
            <g class="mg-orbit-reverse">
              <ellipse cx="0" cy="0" rx="84" ry="30" transform="rotate(60)" fill="none" stroke="#818cf8" stroke-width="1.5" stroke-opacity="0.78" />
              <ellipse cx="0" cy="0" rx="84" ry="30" transform="rotate(-60)" fill="none" stroke="#34d399" stroke-width="1.5" stroke-opacity="0.78" />
              <circle cx="42" cy="72" r="5" fill="#34d399" />
            </g>
            <text x="0" y="108" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">ENERGY LEVELS · ΔE = hf</text>
          </g>

          <!-- Right Optical Prism & Spectrum Dispersion -->
          <g transform="translate(362, 74)">
            <rect x="0" y="0" width="236" height="214" rx="14" fill="#0f172a" fill-opacity="0.78" stroke="#334155" />
            <text x="16" y="24" fill="#22d3ee" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">OPTICAL DISPERSION MODEL</text>

            <!-- Incoming Light Beam -->
            <line x1="16" y1="118" x2="98" y2="106" stroke="#ffffff" stroke-width="3" class="mg-dash-flow" />

            <!-- Glass Prism -->
            <polygon points="118,58 76,144 160,144" fill="#38bdf8" fill-opacity="0.22" stroke="#7dd3fc" stroke-width="1.8" />

            <!-- Dispersed Spectrum Rays -->
            <line x1="138" y1="102" x2="218" y2="86" stroke="#ef4444" stroke-width="2.2" />
            <line x1="141" y1="108" x2="218" y2="106" stroke="#f59e0b" stroke-width="2.2" />
            <line x1="144" y1="114" x2="218" y2="126" stroke="#10b981" stroke-width="2.2" />
            <line x1="147" y1="120" x2="218" y2="146" stroke="#3b82f6" stroke-width="2.2" />

            <rect x="16" y="164" width="204" height="34" rx="8" fill="#020617" fill-opacity="0.72" stroke="#1e293b" />
            <text x="26" y="179" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="8.5">n₁ sin θ₁ = n₂ sin θ₂</text>
            <text x="26" y="192" fill="#34d399" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="600">Zanxwazi Bilingual Visual Pacing</text>
          </g>

          ${renderPlayheadOverlay(showTimelineBar, '0:50', '#06b6d4')}
        </svg>
      `;
    },
    locales: {
      en: {
        styleTag: 'Educational Motion',
        audience: 'YouTube Science Learners · Classrooms · Smartboards',
        title: 'Zanxwazi / Curiosity Science Explainer',
        summary:
          'A structured 50-second bilingual science & physics explainer breaking down abstract atomic orbitals and light refraction into crystal-clear animated diagrams and calm visual pacing.',
        hook: '0–8s: Asks a curiosity-sparking physics question (“Why do rainbows split inside glass?”) while a single white beam strikes a glowing prism.',
        scenes:
          '8–38s: Clean vector Bohr orbitals, refraction vectors, and animated equation callouts step smoothly in sync with bilingual Kurdish/English narration.',
        outcome:
          '38–50s: Summarizes the core physics takeaway in one memorable visual card driving viewers to @curiosity1179 lessons.',
        toolsSpec: 'Vector Physics Diagrams · Animated Icons · CapCut · Bilingual Subtitles',
        deliverableSpec: 'YouTube 16:9 Explainer + Classroom Smartboard Clip + Study Diagram Pack',
        beats: [
          {
            timecode: '0:00 – 0:08',
            label: 'Hook · Curiosity Question',
            visualNote: 'A dark studio frame illuminates as an incoming light beam hits a crystal prism, posing the episode’s central physics mystery.',
            motionSpec: 'Soft radial light bloom + slow push-in zoom',
            audioCue: 'Ambient science pad + engaging narrative hook',
          },
          {
            timecode: '0:08 – 0:38',
            label: 'Visual Scenes · Diagrams & Pacing',
            visualNote: 'Electron shells orbit cleanly beside Snell’s law refraction angles while formulas fade in step-by-step without crowding.',
            motionSpec: 'Synchronized orbital rotation + equation reveal masks',
            audioCue: 'Measured Kurdish narration with English terminology highlights',
          },
          {
            timecode: '0:38 – 0:50',
            label: 'Outcome · Concept Mastery & Channel CTA',
            visualNote: 'All diagrams unify into one takeaway summary frame linking to Zanxwazi / Curiosity (@curiosity1179).',
            motionSpec: 'Clean split-card dock + end-screen callout',
            audioCue: 'Warm harmonic sign-off',
          },
        ],
      },
      ku: {
        styleTag: 'مۆشنی زانستی و فێرکاری',
        audience: 'قوتابیان · بینەرانی یوتیوب · سمارتبۆردی پۆل',
        title: 'ڕوونکردنەوەی زانستی زانخوازی (Curiosity)',
        summary:
          'ڤیدیۆیەکی ٥٠ چرکەیی فێرکاری کە چەمکە ئاڵۆزەکانی فیزیا وەک خولگەی گەردیلە و شکانەوەی ڕووناکی دەگۆڕێت بۆ هێڵکاری جوڵاوی ڕوون و ئارام.',
        hook: '٠–٨ چرکە: بە پرسیارێکی سەرنجڕاکێشی زانستی دەست پێدەکات لە کاتێکدا تیشکێکی ڕووناکی بەر مەنشوورێکی کریستاڵ دەکەوێت.',
        scenes:
          '٨–٣٨ چرکە: جوڵەی خولگەکانی گەردیلە، ئاڕاستەکانی شکانەوەی ڕووناکی و هاوکێشە زانستییەکان بە ڕێکی لەگەڵ دەنگبێژی کوردی و زاراوەی ئینگلیزی.',
        outcome:
          '٣٨–٥٠ چرکە: پوختەی بیرۆکەی زانستی لە یەک کارتی یادگاریدا بۆ قوتابیان و بەستنەوەی بە کەناڵی @curiosity1179.',
        toolsSpec: 'هێڵکاری ڤێکتەری فیزیا · ئایکۆنی جوڵاو · CapCut · ژێرنووسی دووزمانە',
        deliverableSpec: 'ڤیدیۆی یوتیوب 16:9 + کورتەوانەی پۆل + پاکێجی هێڵکاری',
        beats: [
          {
            timecode: '0:00 – 0:08',
            label: 'دەستپێک · پرسیاری زانستی',
            visualNote: 'تیشکی سپی دەچێتە ناو مەنشوور و پرسیاری سەرەکی بابەتەکە دەردەکەوێت.',
            motionSpec: 'ڕووناکبوونەوەی نەرم + زوومی هێواش',
            audioCue: 'میوزیکی زانستی ئارام + پرسیاری سەرەکی',
          },
          {
            timecode: '0:08 – 0:38',
            label: 'دیمەنەکان · هێڵکاری و هاوکێشەکان',
            visualNote: 'خولانەوەی ئەلیکترۆنەکان و شکانەوەی تیشکەکان هەنگاو بە هەنگاو لەگەڵ ڕوونکردنەوە.',
            motionSpec: 'خولانەوەی خولگەکان + دەرکەوتنی قۆناغ بە قۆناغی هاوکێشە',
            audioCue: 'گێڕانەوەی ئارام بە کوردی لەگەڵ زاراوەی ئینگلیزی',
          },
          {
            timecode: '0:38 – 0:50',
            label: 'ئەنجام · پوختەی وانەکە',
            visualNote: 'پوختەکردنی یاساکە و بانگەشەی بینینی وانەکانی زانخوازی (@curiosity1179).',
            motionSpec: 'کۆبوونەوەی هێڵکارییەکان لە یەک چوارچێوەدا',
            audioCue: 'کۆتاییەکی گەرم و لەبیرنەکراو',
          },
        ],
      },
      ar: {
        styleTag: 'موشن تعليمي وعلمي',
        audience: 'طلبة العلوم · متابعو يوتيوب · السبورات الذكية',
        title: 'الشرح العلمي المتحرك — منصة زانخوازي (Curiosity)',
        summary:
          'فيديو تعليمي مدته 50 ثانية يبسط مفاهيم الفيزياء والعلوم مثل مدارات الذرة وانكسار الضوء عبر رسوم متجهة واضحة وإيقاع بصري متزن.',
        hook: '0–8 ث: سؤال علمي يثير الفضول بالتزامن مع سقوط شعاع ضوئي أبيض على منشور زجاجي.',
        scenes:
          '8–38 ث: حركة مدارات الذرة، زوايا انكسار الضوء، وظهور المعادلات الفيزيائية بتناغم تام مع السرد الثنائي اللغة.',
        outcome:
          '38–50 ث: خلاصة المفهوم العلمي في بطاقة بصرية مركزة تدعو لمتابعة دروس @curiosity1179.',
        toolsSpec: 'رسوم فيزيائية متجهة · أيقونات متحركة · CapCut · ترجمة ثنائية',
        deliverableSpec: 'فيديو يوتيوب 16:9 + مقتطف تعليمي للفصول + حزمة رسوم توضيحية',
        beats: [
          {
            timecode: '0:00 – 0:08',
            label: 'الخطاف · سؤال الفضول العلمي',
            visualNote: 'يضيء المشهد مع اختراق الشعاع الضوئي للمنشور وطرح التساؤل العلمي.',
            motionSpec: 'توهج ضوئي ناعم مع تقريب تدريجي بطيء',
            audioCue: 'خلفية علمية هادئة مع مقدمة سردية',
          },
          {
            timecode: '0:08 – 0:38',
            label: 'المشاهد · الرسوم والتدرج البصري',
            visualNote: 'دوران الإلكترونات بالتوازي مع تحليل الأطياف الضوئية والمعادلات.',
            motionSpec: 'دوران متزامن للمدارات وإظهار متدرج للمعادلات',
            audioCue: 'سرد واضح مع إبراز المصطلحات العلمية',
          },
          {
            timecode: '0:38 – 0:50',
            label: 'النتيجة · الخلاصة والربط بالقناة',
            visualNote: 'توحيد الفكرة في بطاقة تلخيصية مع دعوة لزيارة @curiosity1179.',
            motionSpec: 'انتقال منقسم أنيق وختام تعريفي',
            audioCue: 'نغمة ختامية دافئة',
          },
        ],
      },
    },
  },
  {
    id: 'kurdistan-social-ad-reel',
    number: '04',
    duration: '0:20',
    aspect: '9:16 Vertical Reel',
    fps: '60 fps',
    category: 'commercial',
    accent: 'amber',
    renderStage: (beatIndex, showTimelineBar = false) => {
      const activeBeat = beatIndex % 3;
      return `
        <svg viewBox="0 0 640 360" class="h-full w-full select-none" role="img" aria-label="Kurdistan Commercial and Social Ad Reel Motion Stage">
          <defs>
            <linearGradient id="mgReelBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#170f04" />
              <stop offset="55%" stop-color="#291807" />
              <stop offset="100%" stop-color="#0f172a" />
            </linearGradient>
            <linearGradient id="mgPhoneScreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1e293b" />
              <stop offset="100%" stop-color="#020617" />
            </linearGradient>
          </defs>

          <rect width="640" height="360" fill="url(#mgReelBg)" />
          <circle cx="320" cy="175" r="145" fill="#f59e0b" fill-opacity="0.14" />

          <!-- Header Meta -->
          <text x="26" y="28" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" letter-spacing="1.4">KURDISTAN SOCIAL AD REEL · 9:16 VERTICAL</text>
          <text x="614" y="28" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">BEAT 0${activeBeat + 1} / 03</text>

          <!-- Flanking Kinetic Promo Cards -->
          <g class="mg-float-delayed" opacity="0.88">
            <rect x="44" y="96" width="152" height="148" rx="14" fill="#0f172a" fill-opacity="0.86" stroke="#f59e0b" stroke-opacity="0.45" />
            <text x="60" y="122" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">HOOK METRIC</text>
            <text x="60" y="152" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800">0–2s</text>
            <text x="60" y="174" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5">Kinetic Headline Snap</text>
            <rect x="60" y="192" width="118" height="32" rx="8" fill="#451a03" stroke="#f59e0b" stroke-opacity="0.5" />
            <text x="119" y="212" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">ERBIL · KURDISTAN</text>
          </g>

          <g class="mg-float-delayed" opacity="0.88">
            <rect x="444" y="96" width="152" height="148" rx="14" fill="#0f172a" fill-opacity="0.86" stroke="#10b981" stroke-opacity="0.45" />
            <text x="460" y="122" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">DIRECT CTA</text>
            <text x="460" y="152" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800">TAP NOW</text>
            <text x="460" y="174" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5">WhatsApp &amp; Map Pin</text>
            <rect x="460" y="192" width="118" height="32" rx="8" fill="#064e3b" stroke="#10b981" stroke-opacity="0.55" />
            <text x="519" y="212" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">+964 750 · ORDER</text>
          </g>

          <!-- Center 9:16 Vertical Smartphone Reel Frame -->
          <g class="mg-float-slow">
            <rect x="234" y="42" width="172" height="272" rx="22" fill="#020617" stroke="#fbbf24" stroke-width="2" />
            <rect x="242" y="50" width="156" height="256" rx="16" fill="url(#mgPhoneScreen)" />
            <rect x="296" y="57" width="48" height="6" rx="3" fill="#334155" />

            <!-- Kinetic Vertical Poster Content -->
            <rect x="256" y="76" width="128" height="36" rx="8" fill="#f59e0b" />
            <text x="320" y="99" text-anchor="middle" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">NEW LAUNCH</text>

            <rect x="256" y="122" width="128" height="82" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-opacity="0.45" />
            <circle cx="320" cy="154" r="20" fill="#f59e0b" fill-opacity="0.2" stroke="#fbbf24" stroke-width="1.5" />
            <polygon points="315,146 315,162 329,154" fill="#fbbf24" />
            <text x="320" y="191" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">KURDISH · ENGLISH · AR</text>

            <text x="320" y="226" text-anchor="middle" fill="#fde68a" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Erbil Business &amp; Event</text>
            <text x="320" y="242" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">HIGH-RETENTION CUT</text>

            <rect x="264" y="258" width="112" height="32" rx="16" fill="#10b981" />
            <text x="320" y="278" text-anchor="middle" fill="#022c22" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800">BOOK / VISIT</text>
          </g>

          ${renderPlayheadOverlay(showTimelineBar, '0:20', '#f59e0b')}
        </svg>
      `;
    },
    locales: {
      en: {
        styleTag: 'Short-Form Promo Motion',
        audience: 'Kurdistan Brands · Events · Retail & E-Commerce',
        title: 'Kurdistan Commercial & Social Ad Reel',
        summary:
          'A punchy 20-second vertical 9:16 social campaign reel engineered for Instagram Reels, TikTok, and Meta Ads in Kurdistan—combining 2-second kinetic hooks with conversion CTAs.',
        hook: '0–3s: Oversized kinetic headline snaps into vertical frame with beat-synced zoom to stop social feed scrolling instantly.',
        scenes:
          '3–14s: Rapid-fire product highlights, bilingual Kurdish/Arabic price badges, and motion callouts paced cleanly to energetic transitions.',
        outcome:
          '14–20s: Bold WhatsApp, location pin, and booking CTA end-card tailored for immediate customer inquiries and event signups.',
        toolsSpec: '9:16 Safe-Zone Framing · Beat-Synced Cuts · CapCut · Social Ad Copy',
        deliverableSpec: '9:16 Vertical Reel (IG/TikTok/Shorts) + 4:5 Feed Ad + Thumbnail Frame',
        beats: [
          {
            timecode: '0:00 – 0:03',
            label: 'Hook · Scroll-Stopper Headline',
            visualNote: 'High-contrast amber kinetic banner slams into center frame over subtle depth blur.',
            motionSpec: 'Fast overshoot scale (1.18 → 1.0) on beat 1',
            audioCue: 'Bass impact drop + crisp swoosh',
          },
          {
            timecode: '0:03 – 0:14',
            label: 'Visual Scenes · Offer & Value Stack',
            visualNote: 'Three rapid 3-second highlight cards showcase product benefits, pricing, and Erbil local trust markers.',
            motionSpec: 'Whip-pan slide cuts + kinetic badge pops',
            audioCue: 'Upbeat commercial percussion + punchy VO',
          },
          {
            timecode: '0:14 – 0:20',
            label: 'Outcome · Direct Conversion CTA',
            visualNote: 'Clear pill-free WhatsApp & location badge slides up inside TikTok/IG UI safe zones.',
            motionSpec: 'Slide-up lock + pulsing arrow highlight',
            audioCue: 'Clean final beat + call-to-action sting',
          },
        ],
      },
      ku: {
        styleTag: 'مۆشنی ڕیکلام و سۆشیاڵ',
        audience: 'براندەکانی کوردستان · بۆنەکان · بازرگانی و ئیکۆمێرس',
        title: 'ڕیلز و ڤیدیۆی ڕیکلامی بازرگانی بۆ کوردستان',
        summary:
          'ڕیلزێکی خێرای ٢٠ چرکەیی 9:16 بۆ ئینستاگرام، تیک تۆک و ڕیکلامە سپۆنسەرکراوەکانی کوردستان—بە سەرەتای خێرا و بانگەشەی ڕاستەوخۆی کڕین و سەردان.',
        hook: '٠–٣ چرکە: ناونیشانی گەورەی جوڵاو لەگەڵ زوومی خێرا کە لە یەکەم دوو چرکەدا سەرنجی بینەر ڕادەگرێت.',
        scenes:
          '٣–١٤ چرکە: پیشاندانی خێرای بەرهەم، نرخ و خزمەتگوزاری بە کوردی و عەرەبی لەگەڵ گواستنەوەی هاوڕێتم لەگەڵ میوزیک.',
        outcome:
          '١٤–٢٠ چرکە: دەرکەوتنی ڕوونی واتساپ، ناونیشان و دوگمەی پەیوەندی لە ناوچەی سەلامەتی مۆبایل بۆ زیادکردنی کڕیار.',
        toolsSpec: 'قەبارەی ستوونی 9:16 · بڕینی هاوڕێتم · CapCut · کۆپی ڕیکلام',
        deliverableSpec: 'ڕیلزی ستوونی 9:16 + فۆرماتی 4:5 بۆ پۆست + کەڤەری ڕیکلام',
        beats: [
          {
            timecode: '0:00 – 0:03',
            label: 'دەستپێک · وەستاندنی سکرۆڵ',
            visualNote: 'ناونیشانی زەردی گەش بە خێرایی دەچێتە ناوەڕاستی شاشەی مۆبایل.',
            motionSpec: 'جوڵەی خێرا (1.18 → 1.0) لەگەڵ یەکەم ڕیتم',
            audioCue: 'لێدانی بەیس + دەنگی جوڵەی خێرا',
          },
          {
            timecode: '0:03 – 0:14',
            label: 'دیمەنەکان · پێشکەشکردنی بەرهەم',
            visualNote: 'سێ دیمەنی خێرا بۆ پیشاندانی تایبەتمەندی و ئۆفەرەکان بە زمانی سادە.',
            motionSpec: 'بڕینی خێرا + دەرکەوتنی نیشانەی نرخ',
            audioCue: 'میوزیکی بازرگانی چالاک + دەنگبێژی کورت',
          },
          {
            timecode: '0:14 – 0:20',
            label: 'ئەنجام · بانگەشەی پەیوەندی',
            visualNote: 'دوگمەی واتساپ و ناونیشان لە شوێنی دروستی شاشەی ڕیلز دەردەکەوێت.',
            motionSpec: 'سەرکەوتنی نەرم + ئاماژەی کلیککردن',
            audioCue: 'ڕیتمی کۆتایی سەرنجڕاکێش',
          },
        ],
      },
      ar: {
        styleTag: 'موشن إعلاني سريع',
        audience: 'العلامات التجارية في كردستان · الفعاليات · التجارة الإلكترونية',
        title: 'مقطع إعلاني ترويجي للشبكات الاجتماعية في كردستان',
        summary:
          'مقطع ريلز عمودي سريع مدته 20 ثانية (9:16) مصمم لحملات إنستغرام وتيك توك في كردستان—يجمع بين خطاف بصري خلال أول ثانيتين ودعوة واضحة للتواصل.',
        hook: '0–3 ث: عنوان حركي جريء يقتحم الشاشة العمودية بتناغم إيقاعي يوقف التصفح فوراً.',
        scenes:
          '3–14 ث: استعراض سريع لمزايا المنتج والأسعار وبطاقات الثقة المحلية بإيقاع حيوي ثنائي اللغة.',
        outcome:
          '14–20 ث: بطاقة ختامية واضحة لرقم واتساب والموقع الجغرافي داخل المنطقة الآمنة للشاشات العمودية.',
        toolsSpec: 'تأطير عمودي 9:16 · مونتاج إيقاعي · CapCut · صياغة إعلانية',
        deliverableSpec: 'ريلز عمودي 9:16 + إعلان 4:5 + صورة غلاف مصغرة',
        beats: [
          {
            timecode: '0:00 – 0:03',
            label: 'الخطاف · إيقاف التمرير',
            visualNote: 'شريط عنوان كهرماني بارز يقفز إلى منتصف شاشة الهاتف.',
            motionSpec: 'تكبير ارتدادي سريع متزامن مع الإيقاع',
            audioCue: 'ضربة باس قوية مع مؤثر حركة',
          },
          {
            timecode: '0:03 – 0:14',
            label: 'المشاهد · العرض والمزايا',
            visualNote: 'بطاقات سريعة تستعرض القيمة والعرض بأسلوب مختصر وواضح.',
            motionSpec: 'انتقالات سريعة وظهور متتالي للنصوص',
            audioCue: 'موسيقى إعلانية حيوية مع تعليق موجز',
          },
          {
            timecode: '0:14 – 0:20',
            label: 'النتيجة · دعوة مباشرة للتواصل',
            visualNote: 'ظهور بيانات واتساب والحجز في منطقة العرض الآمنة.',
            motionSpec: 'انزلاق للأعلى مع إبراز زر الإجراء',
            audioCue: 'ختام إيقاعي حاسم',
          },
        ],
      },
    },
  },
  {
    id: 'kurdish-lyric-anthem-visual',
    number: '05',
    duration: '0:45',
    aspect: '16:9 Cinema',
    fps: '30 fps',
    category: 'audio',
    accent: 'violet',
    renderStage: (beatIndex, showTimelineBar = false) => {
      const activeBeat = beatIndex % 3;
      const bars = [
        0.38, 0.72, 0.54, 0.92, 0.68, 0.45, 0.85, 0.98, 0.62, 0.48, 0.78, 0.94, 0.58, 0.42,
        0.74, 0.88, 0.52, 0.66, 0.9, 0.48, 0.7, 0.4,
      ];
      const barRects = bars
        .map((heightRatio, idx) => {
          const x = 92 + idx * 21;
          const h = Math.round(heightRatio * 84);
          const y = 248 - h;
          const delay = (idx * 0.11).toFixed(2);
          const fill = idx % 3 === 0 ? '#c084fc' : idx % 3 === 1 ? '#38bdf8' : '#a78bfa';
          return `<rect x="${x}" y="${y}" width="10" height="${h}" rx="5" fill="${fill}" class="mg-wave-bar" style="--wave-delay: ${delay}s; --wave-dur: 1.25s; --wave-min: 0.34; --wave-max: 1.05;" />`;
        })
        .join('');

      return `
        <svg viewBox="0 0 640 360" class="h-full w-full select-none" role="img" aria-label="Kurdish Spoken Word Song and School Anthem Audio-Reactive Motion Stage">
          <defs>
            <linearGradient id="mgAudioBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0b071e" />
              <stop offset="55%" stop-color="#1c1142" />
              <stop offset="100%" stop-color="#0a1632" />
            </linearGradient>
          </defs>

          <rect width="640" height="360" fill="url(#mgAudioBg)" />
          <circle cx="320" cy="145" r="150" fill="#a855f7" fill-opacity="0.16" />

          <!-- Header Meta -->
          <text x="26" y="28" fill="#c084fc" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" letter-spacing="1.4">KURDISH LYRIC &amp; ANTHEM · AUDIO-REACTIVE MOTION</text>
          <text x="614" y="28" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">BEAT 0${activeBeat + 1} / 03</text>

          <!-- Synchronized Kinetic Lyric Plate -->
          <g class="mg-slide-fade">
            <rect x="74" y="64" width="492" height="92" rx="16" fill="#0f172a" fill-opacity="0.72" stroke="#a855f7" stroke-opacity="0.45" />
            <text x="320" y="96" text-anchor="middle" fill="#e9d5ff" font-family="Noto Sans Arabic, Plus Jakarta Sans, sans-serif" font-size="19" font-weight="700">
              ${
                activeBeat === 0
                  ? 'زانست و هیوا · ڕووناکی سبەینێ'
                  : activeBeat === 1
                    ? 'دەنگ و وشەی ڕەسەن لە هەر هەنگاوێکدا'
                    : 'سروودی قوتابخانە و گەشتی زانیاری'
              }
            </text>
            <text x="320" y="128" text-anchor="middle" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="500">
              ${
                activeBeat === 0
                  ? 'Knowledge &amp; Hope · Light of Tomorrow (Synced Kinetic Lyric)'
                  : activeBeat === 1
                    ? 'Original Kurdish Poetry &amp; Spoken Word Beat-Locked Typography'
                    : 'School Anthem &amp; Emotional Storytelling Visual Finale'
              }
            </text>
          </g>

          <!-- Audio-Reactive Waveform Spectrum -->
          <g>
            ${barRects}
          </g>

          <!-- Subtle Horizon Glow Under Waveform -->
          <line x1="84" y1="254" x2="556" y2="254" stroke="#a855f7" stroke-opacity="0.45" stroke-width="1.2" />
          <text x="320" y="276" text-anchor="middle" fill="#a78bfa" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">SUNO · ELEVENLABS · CUSTOM KURDISH LYRICS · 48kHz MASTER</text>

          ${renderPlayheadOverlay(showTimelineBar, '0:45', '#a855f7')}
        </svg>
      `;
    },
    locales: {
      en: {
        styleTag: 'Audio-Reactive & Lyric Motion',
        audience: 'Schools · Cultural Ceremonies · Original Kurdish Media',
        title: 'Kurdish Spoken Word, Song & School Anthem Visual',
        summary:
          'An atmospheric 45-second lyric and spoken-word visual pairing original Kurdish poetry and custom school anthems with synchronized kinetic typography and gentle audio-reactive waveforms.',
        hook: '0–8s: Soft atmospheric glow rises behind the opening Kurdish poetic stanza as waveform bars awaken gently with the first vocal breath.',
        scenes:
          '8–34s: Line-by-line synchronized Noto Sans Arabic & English subtitles glide smoothly over subtle parallax imagery and rhythmic spectrum bars.',
        outcome:
          '34–45s: Swells into an uplifting chorus & school crest finale ideal for graduation ceremonies, morning assemblies, and social storytelling.',
        toolsSpec: 'Original Kurdish Lyrics · Suno / AI Audio · Audio Spectrum · CapCut',
        deliverableSpec: '16:9 Stage Screen Video + Synced SRT Lyrics + Audio Master Track',
        beats: [
          {
            timecode: '0:00 – 0:08',
            label: 'Hook · Poetic Opening',
            visualNote: 'Warm violet ambient wash reveals the opening Kurdish stanza floating calmly above subtle spectrum bars.',
            motionSpec: 'Gentle opacity fade-up + slow letter-spacing breathe',
            audioCue: 'Soft acoustic intro + spoken-word breath',
          },
          {
            timecode: '0:08 – 0:34',
            label: 'Visual Scenes · Synced Lyrics & Waveform',
            visualNote: 'Each vocal phrase locks cleanly to rhythmic waveform peaks with balanced Kurdish and English lyric phrasing.',
            motionSpec: 'Audio-reactive bar scale + smooth line-by-line slide',
            audioCue: 'Vocal melody / Kurdish poetic recitation',
          },
          {
            timecode: '0:34 – 0:45',
            label: 'Outcome · Anthem Chorus Finale',
            visualNote: 'Full spectrum chorus swells beneath the school or cultural emblem for ceremony projection.',
            motionSpec: 'Luminous halo swell + gentle fade to emblem',
            audioCue: 'Full anthem chorus resolve',
          },
        ],
      },
      ku: {
        styleTag: 'مۆشنی تێکست و دەنگی هەستدار',
        audience: 'قوتابخانەکان · بۆنە فەرهەنگییەکان · میدیای کوردی',
        title: 'ڤیدیۆی تێکستی گۆرانی، شیعر و سروودی قوتابخانە',
        summary:
          'بەرهەمێکی هونەری ٤٥ چرکەیی بۆ شیعر، گۆرانی و سروودی قوتابخانە بە تێکستی کوردی هاوڕێتم لەگەڵ شەپۆلی دەنگ و گێڕانەوەی بینراوی پڕ لە هەست.',
        hook: '٠–٨ چرکە: ڕووناکییەکی هێمن لە پشت یەکەم دێڕی شیعری کوردییەوە هەڵدێت لەگەڵ جوڵەی نەرمی شەپۆلەکانی دەنگ.',
        scenes:
          '٨–٣٤ چرکە: هاوسەنگبوونی وردی دێڕ بە دێڕی تێکستی کوردی و ئینگلیزی لەگەڵ ئاواز و سپێکترەمی دەنگ.',
        outcome:
          '٣٤–٤٥ چرکە: بەرزبوونەوەی کۆرس و دەرکەوتنی لۆگۆی قوتابخانە یان بۆنەکە بۆ شاشەی مەراسیمەکان.',
        toolsSpec: 'تێکستی ڕەسەنی کوردی · Suno / دەنگسازی · شەپۆلی دەنگ · CapCut',
        deliverableSpec: 'ڤیدیۆی شاشەی مەراسیم 16:9 + فایلی ژێرنووس + ماستەری دەنگ',
        beats: [
          {
            timecode: '0:00 – 0:08',
            label: 'دەستپێک · کرانەوەی شیعری',
            visualNote: 'دەرکەوتنی هێمنانەی یەکەم کۆپلەی شیعری لە سەر شەپۆلی دەنگی نەرم.',
            motionSpec: 'دەرکەوتنی نەرم + هەناسەدانی پیتەکان',
            audioCue: 'پێشەکی ئارام + دەنگی خوێندنەوە',
          },
          {
            timecode: '0:08 – 0:34',
            label: 'دیمەنەکان · هاوسەنگی تێکست و شەپۆل',
            visualNote: 'هەر دێڕێک بە وردی لەگەڵ لێدانەکانی شەپۆلی دەنگدا دەجوڵێتەوە.',
            motionSpec: 'جوڵەی شەپۆلی هاودەنگ + گواستنەوەی دێڕەکان',
            audioCue: 'گۆرانی یان خوێندنەوەی شیعری کوردی',
          },
          {
            timecode: '0:34 – 0:45',
            label: 'ئەنجام · سروودی کۆتایی',
            visualNote: 'دەرکەوتنی ئاڕمی قوتابخانە و کۆرسی کۆتایی بۆ ئاهەنگی دەرچوون.',
            motionSpec: 'درەوشانەوەی هێڵی ڕووناکی + نەرمبوونەوە',
            audioCue: 'کۆرسی گەورەی سروود',
          },
        ],
      },
      ar: {
        styleTag: 'موشن صوتي وشعري متزامن',
        audience: 'المدارس · حفلات التخرج · المحتوى الثقافي الكردي',
        title: 'مرئيات الإلقاء الشعري، الأغنية والنشيد المدرسي الكردي',
        summary:
          'عمل بصري شعري مدته 45 ثانية يمزج الشعر الكردي والأناشيد المدرسية المخصصة مع تايبوغرافي متزامن وحركة موجات صوتية هادئة ومعبرة.',
        hook: '0–8 ث: إضاءة محيطية ناعمة تبرز المقطع الشعري الأول بالتزامن مع نبض الموجات الصوتية الهادئة.',
        scenes:
          '8–34 ث: تزامن دقيق سطراً بسطر للنصوص الكردية والإنجليزية فوق طيف صوتي متفاعل وإيقاع هادئ.',
        outcome:
          '34–45 ث: تصاعد بصري مع الكورس الختامي وشعار المدرسة ليلائم حفلات التخرج والفعاليات.',
        toolsSpec: 'كلمات كردية أصلية · Suno / هندسة صوتية · طيف صوتي · CapCut',
        deliverableSpec: 'فيديو شاشة عرض 16:9 + ترجمة متزامنة + مسار صوتي متقن',
        beats: [
          {
            timecode: '0:00 – 0:08',
            label: 'الخطاف · افتتاحية شعرية',
            visualNote: 'توهج بنفسجي دافئ يكشف البيت الشعري الأول فوق أعمدة الطيف الصوتي.',
            motionSpec: 'ظهور تدريجي ناعم وحركة نصية هادئة',
            audioCue: 'مقدمة موسيقية هادئة وبداية الإلقاء',
          },
          {
            timecode: '0:08 – 0:34',
            label: 'المشاهد · تزامن الكلمات والموجات',
            visualNote: 'تتطابق كل عبارة صوتية بدقة مع ذروات الموجة الصوتية.',
            motionSpec: 'تفاعل الموجات مع الصوت وانزلاق الأسطر',
            audioCue: 'أداء غنائي أو إلقاء شعري كردي',
          },
          {
            timecode: '0:34 – 0:45',
            label: 'النتيجة · ختام النشيد المدرسي',
            visualNote: 'تألق الطيف الكامل مع شعار المدرسة أو المناسبة.',
            motionSpec: 'اتساع الهالة الضوئية وختام هادئ',
            audioCue: 'كورس النشيد الكامل',
          },
        ],
      },
    },
  },
];

const ACCENT_MAP: Record<
  MotionReelItem['accent'],
  {
    label: string;
    badge: string;
    hoverBorder: string;
  }
> = {
  blue: {
    label: 'text-blue-600 dark:text-blue-400',
    badge: 'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/25',
    hoverBorder: 'hover:border-blue-500/45',
  },
  emerald: {
    label: 'text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    hoverBorder: 'hover:border-emerald-500/45',
  },
  cyan: {
    label: 'text-cyan-600 dark:text-cyan-400',
    badge: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
    hoverBorder: 'hover:border-cyan-500/45',
  },
  amber: {
    label: 'text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
    hoverBorder: 'hover:border-amber-500/45',
  },
  violet: {
    label: 'text-violet-600 dark:text-violet-400',
    badge: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
    hoverBorder: 'hover:border-violet-500/45',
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

export function initMotionGraphicsModule(): (lang: LangCode) => void {
  const headingEl = document.getElementById('motion-showcase-heading');
  const subEl = document.getElementById('motion-showcase-sub');
  const filterWrapEl = document.getElementById('motion-filter-bar');
  const gridEl = document.getElementById('motion-showcase-grid');

  const modalEl = document.getElementById('motion-modal');
  const modalMetaEl = document.getElementById('motion-modal-meta');
  const modalTitleEl = document.getElementById('motion-modal-title');
  const modalSummaryEl = document.getElementById('motion-modal-summary');
  const modalViewToggleEl = document.getElementById('motion-modal-view-toggle');
  const modalPlayBtn = document.getElementById('motion-modal-play-btn');
  const modalStageWrapEl = document.getElementById('motion-modal-stage-wrap');
  const modalStageEl = document.getElementById('motion-modal-stage');
  const modalBeatBarEl = document.getElementById('motion-modal-beat-bar');
  const modalStoryboardEl = document.getElementById('motion-modal-storyboard');
  const modalBreakdownTitleEl = document.getElementById('motion-modal-breakdown-title');
  const modalBreakdownEl = document.getElementById('motion-modal-breakdown');
  const modalSpecsTitleEl = document.getElementById('motion-modal-specs-title');
  const modalSpecsEl = document.getElementById('motion-modal-specs');
  const modalCtaBtn = document.getElementById('motion-modal-cta');
  const modalCloseBtn = document.getElementById('motion-close-btn');
  const modalPrevBtn = document.getElementById('motion-prev-btn');
  const modalNextBtn = document.getElementById('motion-next-btn');

  let activeLang: LangCode = 'en';
  let activeFilter: MotionCategory = 'all';
  let activeIndex = 0;
  let activeModalView: MotionModalView = 'preview';
  let activeBeatIndex = 0;
  let isPlaying = true;

  function getFilteredItems(): MotionReelItem[] {
    if (activeFilter === 'all') return MOTION_REELS;
    return MOTION_REELS.filter((item) => item.category === activeFilter);
  }

  function syncPlayState(): void {
    const ui = MOTION_UI[activeLang] || MOTION_UI.en;
    if (modalStageEl) {
      modalStageEl.classList.toggle('is-paused', !isPlaying);
    }
    if (modalPlayBtn) {
      modalPlayBtn.innerHTML = isPlaying
        ? `
          <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
          <span>${escapeHtml(ui.pauseLabel)}</span>
        `
        : `
          <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6,4 20,12 6,20" />
          </svg>
          <span>${escapeHtml(ui.playLabel)}</span>
        `;
    }
  }

  function renderModal(index: number): void {
    const total = MOTION_REELS.length;
    activeIndex = ((index % total) + total) % total;
    const item = MOTION_REELS[activeIndex];
    const loc = item.locales[activeLang] || item.locales.en;
    const ui = MOTION_UI[activeLang] || MOTION_UI.en;
    const cls = ACCENT_MAP[item.accent];

    if (modalCloseBtn) modalCloseBtn.setAttribute('aria-label', ui.closeLabel);
    if (modalPrevBtn) modalPrevBtn.setAttribute('aria-label', ui.prevLabel);
    if (modalNextBtn) modalNextBtn.setAttribute('aria-label', ui.nextLabel);

    if (modalMetaEl) {
      modalMetaEl.className = `font-mono-tabular text-xs font-semibold ${cls.label}`;
      modalMetaEl.textContent = `${item.number} ${ui.countLabel} · ${item.duration} · ${loc.styleTag}`;
    }
    if (modalTitleEl) modalTitleEl.textContent = loc.title;
    if (modalSummaryEl) modalSummaryEl.textContent = loc.summary;
    if (modalBreakdownTitleEl) modalBreakdownTitleEl.textContent = ui.breakdownTitle;
    if (modalSpecsTitleEl) modalSpecsTitleEl.textContent = ui.specsTitle;
    if (modalCtaBtn) modalCtaBtn.textContent = ui.requestBtn;

    if (modalViewToggleEl) {
      const views: Array<{ key: MotionModalView; label: string }> = [
        { key: 'preview', label: ui.viewLivePreview },
        { key: 'storyboard', label: ui.viewStoryboard },
      ];
      modalViewToggleEl.innerHTML = views
        .map((v) => {
          const isActive = activeModalView === v.key;
          return `
            <button
              type="button"
              data-motion-view="${v.key}"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
              }"
            >
              ${escapeHtml(v.label)}
            </button>
          `;
        })
        .join('');

      modalViewToggleEl.querySelectorAll<HTMLButtonElement>('[data-motion-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextView = (btn.getAttribute('data-motion-view') || 'preview') as MotionModalView;
          activeModalView = nextView;
          renderModal(activeIndex);
        });
      });
    }

    const isPreviewMode = activeModalView === 'preview';
    if (modalStageWrapEl) modalStageWrapEl.classList.toggle('hidden', !isPreviewMode);
    if (modalStoryboardEl) modalStoryboardEl.classList.toggle('hidden', isPreviewMode);
    if (modalPlayBtn) modalPlayBtn.classList.toggle('hidden', !isPreviewMode);

    if (modalStageEl && isPreviewMode) {
      modalStageEl.innerHTML = item.renderStage(activeBeatIndex, true);
      syncPlayState();
    }

    if (modalBeatBarEl && isPreviewMode) {
      modalBeatBarEl.innerHTML = loc.beats
        .map((beat, idx) => {
          const active = activeBeatIndex === idx;
          return `
            <button
              type="button"
              data-motion-beat="${idx}"
              class="flex flex-col rounded-xl border px-3 py-2 text-start transition-colors ${
                active
                  ? 'border-blue-500 bg-blue-500/12 text-slate-950 dark:text-slate-50'
                  : 'border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/55 text-slate-700 dark:text-slate-300 hover:border-blue-400'
              }"
            >
              <span class="font-mono-tabular text-[11px] font-semibold ${active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}">
                ${escapeHtml(beat.timecode)}
              </span>
              <span class="mt-0.5 text-xs font-semibold line-clamp-1">${escapeHtml(beat.label)}</span>
            </button>
          `;
        })
        .join('');

      modalBeatBarEl.querySelectorAll<HTMLButtonElement>('[data-motion-beat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeBeatIndex = parseInt(btn.getAttribute('data-motion-beat') || '0', 10);
          renderModal(activeIndex);
        });
      });
    }

    if (modalStoryboardEl && !isPreviewMode) {
      modalStoryboardEl.innerHTML = loc.beats
        .map(
          (beat, idx) => `
          <div class="overflow-hidden rounded-xl border border-slate-200/85 dark:border-slate-800 bg-white/75 dark:bg-slate-900/65 flex flex-col">
            <div class="relative aspect-video w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800 bg-slate-950">
              <div class="motion-stage is-paused h-full w-full">${item.renderStage(idx, false)}</div>
              <span dir="ltr" class="absolute bottom-2 end-2 rounded bg-slate-950/85 px-1.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-white">
                ${escapeHtml(beat.timecode)}
              </span>
            </div>
            <div class="flex-1 p-3.5 space-y-2">
              <p class="font-display text-xs sm:text-sm font-bold text-slate-950 dark:text-slate-50">
                ${escapeHtml(ui.beatPrefix)} 0${idx + 1} · ${escapeHtml(beat.label)}
              </p>
              <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                ${escapeHtml(beat.visualNote)}
              </p>
              <div class="border-t hairline-divider pt-2 space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                <p><strong class="text-slate-800 dark:text-slate-200">${escapeHtml(ui.motionNoteLabel)}:</strong> ${escapeHtml(beat.motionSpec)}</p>
                <p><strong class="text-slate-800 dark:text-slate-200">${escapeHtml(ui.audioCueLabel)}:</strong> ${escapeHtml(beat.audioCue)}</p>
              </div>
            </div>
          </div>
        `
        )
        .join('');
    }

    if (modalBreakdownEl) {
      const steps = [
        { num: '01', label: ui.hookLabel, body: loc.hook },
        { num: '02', label: ui.scenesLabel, body: loc.scenes },
        { num: '03', label: ui.outcomeLabel, body: loc.outcome },
      ];
      modalBreakdownEl.innerHTML = steps
        .map(
          (step) => `
          <div class="rounded-xl border border-slate-200/80 dark:border-slate-800/85 bg-white/75 dark:bg-slate-900/60 px-3.5 py-2.5">
            <div class="flex items-center gap-2">
              <span class="font-mono-tabular text-xs font-bold ${cls.label}">${step.num}</span>
              <span class="text-xs font-semibold text-slate-950 dark:text-slate-50">${escapeHtml(step.label)}</span>
            </div>
            <p class="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">${escapeHtml(step.body)}</p>
          </div>
        `
        )
        .join('');
    }

    if (modalSpecsEl) {
      const specs = [
        { k: ui.durationFormatLabel, v: `${item.duration} · ${item.aspect} · ${item.fps}` },
        { k: ui.audienceLabel, v: loc.audience },
        { k: ui.toolsLabel, v: loc.toolsSpec },
        { k: ui.deliverableLabel, v: loc.deliverableSpec },
      ];
      modalSpecsEl.innerHTML = specs
        .map(
          (row) => `
          <div class="rounded-xl border border-slate-200/80 dark:border-slate-800/85 bg-white/75 dark:bg-slate-900/60 px-3.5 py-2">
            <p class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">${escapeHtml(row.k)}</p>
            <p class="mt-0.5 text-xs font-medium text-slate-900 dark:text-slate-100">${escapeHtml(row.v)}</p>
          </div>
        `
        )
        .join('');
    }
  }

  function openModal(index: number): void {
    if (!modalEl) return;
    activeModalView = 'preview';
    activeBeatIndex = 0;
    isPlaying = true;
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
    const ui = MOTION_UI[activeLang] || MOTION_UI.en;
    const keys: MotionCategory[] = ['all', 'edtech', 'commercial', 'audio'];

    filterWrapEl.innerHTML = keys
      .map((key) => {
        const isActive = activeFilter === key;
        return `
          <button
            type="button"
            data-motion-filter="${key}"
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

    filterWrapEl.querySelectorAll<HTMLButtonElement>('[data-motion-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = (btn.getAttribute('data-motion-filter') || 'all') as MotionCategory;
        activeFilter = nextFilter;
        renderFilters();
        renderCards();
      });
    });
  }

  function renderCards(): void {
    if (!gridEl) return;
    const ui = MOTION_UI[activeLang] || MOTION_UI.en;
    const items = getFilteredItems();

    gridEl.innerHTML = items
      .map((item) => {
        const globalIdx = MOTION_REELS.findIndex((r) => r.id === item.id);
        const loc = item.locales[activeLang] || item.locales.en;
        const cls = ACCENT_MAP[item.accent];

        return `
          <article
            data-motion-index="${globalIdx}"
            role="button"
            tabindex="0"
            aria-label="${escapeHtml(loc.title)} — ${escapeHtml(ui.previewBtn)}"
            class="motion-showcase-card group glass-surface interactive-card ${cls.hoverBorder} flex cursor-pointer flex-col overflow-hidden rounded-2xl text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div class="motion-stage relative aspect-video w-full overflow-hidden border-b hairline-divider bg-slate-950">
              ${item.renderStage(0, false)}
              <div dir="ltr" class="pointer-events-none absolute bottom-2.5 end-2.5 flex items-center gap-1.5 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono-tabular text-[11px] font-semibold text-white backdrop-blur-sm">
                <span class="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                <span>${escapeHtml(item.duration)}</span>
              </div>
            </div>

            <div class="flex flex-1 flex-col p-5">
              <div class="flex items-center justify-between gap-2 text-xs font-medium ${cls.label}">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="font-mono-tabular">${escapeHtml(item.number)}</span>
                  <span aria-hidden="true">·</span>
                  <span class="font-mono-tabular">${escapeHtml(item.duration)}</span>
                  <span aria-hidden="true">·</span>
                  <span class="truncate">${escapeHtml(loc.styleTag)}</span>
                </div>
              </div>

              <h4 class="mt-1.5 font-display text-base sm:text-lg font-semibold leading-snug text-slate-950 dark:text-slate-50">
                ${escapeHtml(loc.title)}
              </h4>

              <div class="mt-3 flex-1 space-y-2 border-t hairline-divider pt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <p><strong class="text-slate-950 dark:text-slate-100">${escapeHtml(ui.hookLabel)}:</strong> ${escapeHtml(loc.hook)}</p>
                <p><strong class="text-slate-950 dark:text-slate-100">${escapeHtml(ui.scenesLabel)}:</strong> ${escapeHtml(loc.scenes)}</p>
                <p><strong class="text-slate-950 dark:text-slate-100">${escapeHtml(ui.outcomeLabel)}:</strong> ${escapeHtml(loc.outcome)}</p>
              </div>

              <div class="mt-4 flex items-center justify-between border-t hairline-divider pt-3 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>${escapeHtml(ui.previewBtn)}</span>
                <svg class="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    gridEl.querySelectorAll<HTMLElement>('.motion-showcase-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-motion-index') || '0', 10);
        openModal(idx);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = parseInt(card.getAttribute('data-motion-index') || '0', 10);
          openModal(idx);
        }
      });
    });
  }

  function renderAll(lang: LangCode): void {
    activeLang = lang;
    const ui = MOTION_UI[lang] || MOTION_UI.en;
    if (headingEl) headingEl.textContent = ui.showcaseHeading;
    if (subEl) subEl.textContent = ui.showcaseSub;

    renderFilters();
    renderCards();

    if (modalEl && !modalEl.classList.contains('hidden')) {
      renderModal(activeIndex);
    }
  }

  if (modalPlayBtn) {
    modalPlayBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      syncPlayState();
    });
  }
  if (modalCtaBtn) {
    modalCtaBtn.addEventListener('click', () => {
      closeModal();
    });
  }
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => {
      activeBeatIndex = 0;
      renderModal(activeIndex - 1);
    });
  }
  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      activeBeatIndex = 0;
      renderModal(activeIndex + 1);
    });
  }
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
      activeBeatIndex = 0;
      renderModal(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      activeBeatIndex = 0;
      renderModal(activeIndex + 1);
    }
  });

  renderAll('en');
  return renderAll;
}
