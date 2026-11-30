export type LangCode = 'en' | 'ku' | 'ar';

export interface InfographicLocaleContent {
  category: string;
  title: string;
  subtitle: string;
  metrics: Array<{ value: string; label: string }>;
  points: string[];
  actionLabel?: string;
}

export interface InfographicItem {
  id: string;
  number: string;
  accent: 'indigo' | 'emerald' | 'sky' | 'amber' | 'violet' | 'teal';
  iconSvg: string;
  actionUrl?: string;
  locales: Record<LangCode, InfographicLocaleContent>;
}

export const INFOGRAPHICS_UI: Record<
  LangCode,
  {
    kicker: string;
    heading: string;
    sub: string;
    inspectBtn: string;
    highlightsLabel: string;
    keyPointsLabel: string;
    cardCountLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  }
> = {
  en: {
    kicker: 'Visual Career & Systems Gallery',
    heading: '6 Structured Infographics Across Education, EdTech, AI & Media',
    sub: 'A cohesive visual overview of my teaching path, Grade 9 Hub platform, Renma AI workflows, Zanxwazi media, school web systems, and core toolkit. Click any card to enlarge.',
    inspectBtn: 'Enlarge Infographic',
    highlightsLabel: 'Key Highlights',
    keyPointsLabel: 'Structured Breakdown',
    cardCountLabel: 'of 6',
    closeLabel: 'Close infographic preview',
    prevLabel: 'Previous infographic',
    nextLabel: 'Next infographic',
  },
  ku: {
    kicker: 'گەلەری بینراوی پیشەیی و سیستەمەکان',
    heading: '٦ ئینفۆگرافیکی ڕێکخراو لە پەروەردە، EdTech، زیرەکی دەستکرد و میدیادا',
    sub: 'پوختەیەکی بینراوی گشتگیر لە گەشتی وانەوتنەوە، پلاتفۆرمی Grade 9 Hub، سیستەمەکانی Renma AI، میدیای زانخوازی، ئەپەکانی قوتابخانە و توانا سەرەکییەکان. کلیک لە هەر کارتێک بکە بۆ گەورەکردن.',
    inspectBtn: 'گەورەکردنی ئینفۆگرافیک',
    highlightsLabel: 'ئامار و خاڵە دیارەکان',
    keyPointsLabel: 'پوختەی ڕێکخراو',
    cardCountLabel: 'لە ٦',
    closeLabel: 'داخستنی پێشاندانی ئینفۆگرافیک',
    prevLabel: 'ئینفۆگرافیکی پێشوو',
    nextLabel: 'ئینفۆگرافیکی دواتر',
  },
  ar: {
    kicker: 'معرض الإنفوجرافيك المهني والتقني',
    heading: '٦ بطاقات إنفوجرافيك منظمة في التعليم والتقنية والذكاء الاصطناعي والإعلام',
    sub: 'نظرة بصرية متكاملة لمسيرة تدريس العلوم والفيزياء، ومنصة Grade 9 Hub، وحلول Renma AI، وإعلام زانخوازي، وأنظمة الويب المدرسية، والمهارات الأساسية. اضغط على أي بطاقة للتكبير.',
    inspectBtn: 'تكبير الإنفوجرافيك',
    highlightsLabel: 'أبرز المؤشرات',
    keyPointsLabel: 'التفاصيل المنظمة',
    cardCountLabel: 'من ٦',
    closeLabel: 'إغلاق معاينة الإنفوجرافيك',
    prevLabel: 'الإنفوجرافيك السابق',
    nextLabel: 'الإنفوجرافيك التالي',
  },
};

export const INFOGRAPHICS_DATA: InfographicItem[] = [
  {
    id: 'teaching-journey',
    number: '01',
    accent: 'indigo',
    iconSvg:
      '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" fill="currentColor" fill-opacity="0.12" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" fill="currentColor" fill-opacity="0.12" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" /><circle cx="12" cy="12" r="2.2" fill="currentColor" /></svg>',
    locales: {
      en: {
        category: 'Education & Pedagogy',
        title: 'Science & Physics Teaching Journey',
        subtitle: 'Salahaddin University graduate delivering English-curriculum Science & Physics across primary, middle, and high school.',
        metrics: [
          { value: '2022', label: 'B.Sc. Physics' },
          { value: 'Grades 3–10', label: 'English Curriculum' },
          { value: '90 / 100', label: 'Excellent Eval' },
        ],
        points: [
          'B.Sc. in General Physics (Salahaddin University, 2022).',
          'Teaching English-curriculum Science & Physics across Grades 3, 4, 5, 7, 8, 9, and Grade 10 Physics.',
          'Grade 9 ministerial exam preparation & custom Grade 10 physics textbook summary.',
          'School recognitions/evaluations & organizing a student science and math competition.',
        ],
      },
      ku: {
        category: 'پەروەردە و وانەوتنەوە',
        title: 'گەشتی وانەوتنەوەی زانست و فیزیا',
        subtitle: 'دەرچووی زانکۆی سەلاحەدین بۆ وانەوتنەوەی زانست و فیزیا بە پڕۆگرامی ئینگلیزی لە قۆناغەکانی بنەڕەتی و ئامادەیی.',
        metrics: [
          { value: '٢٠٢٢', label: 'بەکالۆریۆسی فیزیا' },
          { value: 'پۆلی ٣–١٠', label: 'پڕۆگرامی ئینگلیزی' },
          { value: '٩٠ / ١٠٠', label: 'هەڵسەنگاندنی نایاب' },
        ],
        points: [
          'بەکالۆریۆس لە فیزیای گشتی (زانکۆی سەلاحەدین، ٢٠٢٢).',
          'وانەوتنەوەی زانست و فیزیا بە پڕۆگرامی ئینگلیزی لە پۆلەکانی ٣، ٤، ٥، ٧، ٨، ٩ و فیزیای پۆلی ١٠.',
          'ئامادەکاری تاقیکردنەوەی وەزاری پۆلی ٩ و پوختەی تایبەتی کتێبی فیزیای پۆلی ١٠.',
          'بڕوانامە و هەڵسەنگاندنی قوتابخانەکان و ڕێکخستنی پێشبڕکێی زانست و بیرکاری بۆ قوتابیان.',
        ],
      },
      ar: {
        category: 'التعليم وطرق التدريس',
        title: 'مسيرة تدريس العلوم والفيزياء',
        subtitle: 'خريج جامعة صلاح الدين لتدريس العلوم والفيزياء بالمنهج الإنجليزي عبر المراحل الابتدائية والمتوسطة والثانوية.',
        metrics: [
          { value: '٢٠٢٢', label: 'بكالوريوس فيزياء' },
          { value: 'الصفوف ٣–١٠', label: 'المنهج الإنجليزي' },
          { value: '٩٠ / ١٠٠', label: 'تقييم ممتاز' },
        ],
        points: [
          'بكالوريوس في الفيزياء العامة (جامعة صلاح الدين، ٢٠٢٢).',
          'تدريس العلوم والفيزياء بالمنهج الإنجليزي للصفوف ٣، ٤، ٥، ٧، ٨، ٩ وفيزياء الصف ١٠.',
          'التحضير للامتحانات الوزارية للصف التاسع وإعداد ملخص خاص لكتاب فيزياء الصف العاشر.',
          'شهادات وتقييمات مدرسية معتمدة وتنظيم مسابقة علمية ورياضيات للطلبة.',
        ],
      },
    },
  },
  {
    id: 'grade9-hub',
    number: '02',
    accent: 'emerald',
    actionUrl: 'https://grade9hub.vercel.app/',
    iconSvg:
      '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.14" /><path stroke-linecap="round" stroke-linejoin="round" d="M8.5 10L6 12l2.5 2M15.5 10L18 12l-2.5 2M13 8.5l-2 7" /></svg>',
    locales: {
      en: {
        category: 'Live EdTech Platform',
        title: 'Grade 9 Hub & EdTech Innovation',
        subtitle: 'Production learning ecosystem engineered for Grade 9 students with multilingual instruction and AI-assisted study tools.',
        metrics: [
          { value: 'Live App', label: 'Vercel Production' },
          { value: 'KU · EN · AR', label: 'Trilingual UI' },
          { value: 'AI Tutor', label: 'Quizzes & Books' },
        ],
        points: [
          'Live platform Grade 9 Hub (https://grade9hub.vercel.app/) built for Grade 9 students.',
          'Trilingual learning experience (Kurdish, English, Arabic) with interactive quizzes, textbook access, and AI tutor.',
          'Modern web stack (React, Vite, Tailwind CSS, Vercel).',
        ],
        actionLabel: 'Open Grade 9 Hub',
      },
      ku: {
        category: 'پلاتفۆرمی EdTech ڕاستەوخۆ',
        title: 'Grade 9 Hub و داهێنانی تەکنەلۆژیای فێرکاری',
        subtitle: 'پلاتفۆرمێکی کارای فێربوون بۆ قوتابیانی پۆلی ٩ بە سێ زمان و تاقیکردنەوەی کارلێککار و ڕاهێنەری زیرەکی دەستکرد.',
        metrics: [
          { value: 'پلاتفۆرمی کارا', label: 'Vercel Live' },
          { value: 'KU · EN · AR', label: 'سێ زمانە' },
          { value: 'AI Tutor', label: 'تاقیکردنەوە و کتێب' },
        ],
        points: [
          'پلاتفۆرمی ڕاستەوخۆی Grade 9 Hub (https://grade9hub.vercel.app/) تایبەت بە قوتابیانی پۆلی ٩.',
          'ئەزموونی فێربوون بە سێ زمان (کوردی، ئینگلیزی، عەرەبی) لەگەڵ تاقیکردنەوەی کارلێککار، کتێبی خوێندن و مامۆستای AI.',
          'تەکنەلۆژیای وێبی مۆدێرن (React، Vite، Tailwind CSS، Vercel).',
        ],
        actionLabel: 'کردنەوەی Grade 9 Hub',
      },
      ar: {
        category: 'منصة تعليمية مباشرة',
        title: 'منصة Grade 9 Hub والابتكار التعليمي',
        subtitle: 'منظومة تعليمية حية مصممة لطلبة الصف التاسع بتجربة ثلاثية اللغات وأدوات اختبار ومساعد ذكاء اصطناعي.',
        metrics: [
          { value: 'منصة مباشرة', label: 'نشر عبر Vercel' },
          { value: 'KU · EN · AR', label: 'ثلاثي اللغات' },
          { value: 'معلم AI', label: 'اختبارات وكتب' },
        ],
        points: [
          'منصة Grade 9 Hub المباشرة (https://grade9hub.vercel.app/) المصممة لطلبة الصف التاسع.',
          'تجربة تعلم ثلاثية اللغات (الكردية، الإنجليزية، العربية) مع اختبارات تفاعلية، كتب دراسية، ومعلم ذكي بالـ AI.',
          'مبنية بتقنيات الويب الحديثة (React، Vite، Tailwind CSS، Vercel).',
        ],
        actionLabel: 'فتح منصة Grade 9 Hub',
      },
    },
  },
  {
    id: 'renma-ai',
    number: '03',
    accent: 'sky',
    iconSvg:
      '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path fill="currentColor" fill-opacity="0.14" stroke-linecap="round" stroke-linejoin="round" d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19 16v4M17 18h4M5 17v2M4 18h2" /></svg>',
    locales: {
      en: {
        category: 'AI Automation & Media',
        title: 'Renma AI — Practical AI & Media Solutions',
        subtitle: 'Applied AI systems combining Kurdish conversational bots, OCR archiving, data workflows, and creative production.',
        metrics: [
          { value: 'Kurdish AI', label: 'Chatbot Systems' },
          { value: 'OCR & Data', label: 'Smart Archiving' },
          { value: 'Audio & Ads', label: 'Media Studio' },
        ],
        points: [
          'Workflow automation & Kurdish AI chatbot development.',
          'Data analysis & OCR archiving.',
          'Graphic/advertising design & video editing.',
          'Voiceover, AI audio generation, campaign management & CV creation.',
        ],
      },
      ku: {
        category: 'ئۆتۆماتیکی AI و میدیا',
        title: 'Renma AI — چارەسەری پراکتیکی زیرەکی دەستکرد و میدیا',
        subtitle: 'سیستەمە پراکتیکییەکانی AI کە چاتبۆتی کوردی، ئەرشیفکردنی OCR، شیکاری داتا و بەرهەمهێنانی میدیا کۆدەکاتەوە.',
        metrics: [
          { value: 'چاتبۆتی کوردی', label: 'زیرەکی دەستکرد' },
          { value: 'OCR و داتا', label: 'ئەرشیف و شیکاری' },
          { value: 'دەنگ و ڕیکلام', label: 'ستۆدیۆی میدیا' },
        ],
        points: [
          'ئۆتۆماتیکردنی ڕێڕەوی کار و گەشەپێدانی چاتبۆتی زیرەکی دەستکردی کوردی.',
          'شیکاری داتا و ئەرشیفکردنی بەڵگەنامە بە OCR.',
          'دیزاینی گرافیک و ڕیکلام و مۆنتاژی ڤیدیۆ.',
          'دەنگسازی (Voiceover)، بەرهەمهێنانی دەنگی AI، بەڕێوەبردنی کەمپەین و دروستکردنی CV.',
        ],
      },
      ar: {
        category: 'الأتمتة والذكاء الاصطناعي',
        title: 'Renma AI — حلول الذكاء الاصطناعي والإعلام العملية',
        subtitle: 'أنظمة ذكاء اصطناعي تطبيقية تجمع بين روبوتات الدردشة الكردية والأرشفة الذكية وتحليل البيانات والإنتاج الإعلامي.',
        metrics: [
          { value: 'AI كردي', label: 'روبوتات محادثة' },
          { value: 'OCR وبيانات', label: 'أرشفة وتحليل' },
          { value: 'صوت وإعلان', label: 'إنتاج إعلامي' },
        ],
        points: [
          'أتمتة سير العمل وتطوير روبوتات دردشة بالذكاء الاصطناعي باللغة الكردية.',
          'تحليل البيانات والأرشفة الذكية بتقنية OCR.',
          'التصميم الجرافيكي والإعلاني ومونتاج الفيديو.',
          'التعليق الصوتي، توليد الصوت بالذكاء الاصطناعي، إدارة الحملات الإعلانية، وإنشاء السيرة الذاتية.',
        ],
      },
    },
  },
  {
    id: 'zanxwazi-media',
    number: '04',
    accent: 'violet',
    actionUrl: 'https://youtube.com/@curiosity1179?si=LAnG6ADLLPMy7-m1',
    iconSvg:
      '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.75" y="4.5" width="18.5" height="15" rx="3" fill="currentColor" fill-opacity="0.14" /><path fill="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M10.5 9.6l4.5 2.4-4.5 2.4V9.6z" /></svg>',
    locales: {
      en: {
        category: 'Science Storytelling & Design',
        title: 'Zanxwazi & Curiosity — Science Media & Visual Storytelling',
        subtitle: 'Turning complex science into engaging bilingual media, visual maps, animated explainers, and creative cultural works.',
        metrics: [
          { value: '@curiosity1179', label: 'YouTube Channel' },
          { value: 'KU ↔ EN', label: 'Translation' },
          { value: 'Visual + Audio', label: 'Explainers & Songs' },
        ],
        points: [
          'Explaining scientific concepts clearly and engagingly.',
          'Logos, posters, infographics, thinking maps & student certificates.',
          'Animated explainer videos, Kurdish lyrics/poetry, spoken word, songs & school anthems.',
          'Kurdish-English translation, social media & ad campaign management.',
        ],
        actionLabel: 'Visit Curiosity YouTube',
      },
      ku: {
        category: 'میدیای زانستی و گێڕانەوەی بینراو',
        title: 'زانخوازی و Curiosity — میدیای زانستی و دیزاینی بینراو',
        subtitle: 'گۆڕینی زانستە ئاڵۆزەکان بۆ میدیای سەرنجڕاکێشی دووزمانە، نەخشەی هزری، ئەنیمەیشن و بەرهەمی هونەری.',
        metrics: [
          { value: '@curiosity1179', label: 'کەناڵی یوتیوب' },
          { value: 'کوردی ↔ ئینگلیزی', label: 'وەرگێڕان' },
          { value: 'بینراو و دەنگی', label: 'ئەنیمەیشن و سروود' },
        ],
        points: [
          'ڕوونکردنەوەی چەمکە زانستییەکان بە شێوەیەکی ڕوون و سەرنجڕاکێش.',
          'دیزاینی لۆگۆ، پۆستەر، ئینفۆگرافیک، نەخشەی هزری و بڕوانامەی قوتابیان.',
          'ڤیدیۆی ڕوونکردنەوەی ئەنیمەیشن، شیعر و تێکستی کوردی، سپۆکن وۆرد، گۆرانی و سروودی قوتابخانە.',
          'وەرگێڕانی کوردی–ئینگلیزی و بەڕێوەبردنی سۆشیاڵ میدیا و کەمپەینی ڕیکلام.',
        ],
        actionLabel: 'سەردانی کەناڵی Curiosity',
      },
      ar: {
        category: 'الإعلام العلمي والسرد البصري',
        title: 'زانخوازي و Curiosity — الإعلام العلمي والسرد البصري',
        subtitle: 'تبسيط المفاهيم العلمية في قوالب إعلامية جذابة، وخرائط ذهنية، وشروحات متحركة، وأعمال إبداعية وتربوية.',
        metrics: [
          { value: '@curiosity1179', label: 'قناة يوتيوب' },
          { value: 'كردي ↔ إنجليزي', label: 'ترجمة علمية' },
          { value: 'مرئي وصوتي', label: 'رسوم وأناشيد' },
        ],
        points: [
          'شرح المفاهيم العلمية بوضوح وأسلوب شيق وجذاب.',
          'تصميم الشعارات، الملصقات، الإنفوجرافيك، خرائط التفكير، وشهادات الطلبة.',
          'فيديوهات شروحات متحركة، كلمات وشعر كردي، إلقاء صوتي، أغاني وأناشيد مدرسية.',
          'الترجمة بين الكردية والإنجليزية وإدارة التواصل الاجتماعي والحملات الإعلانية.',
        ],
        actionLabel: 'زيارة قناة Curiosity',
      },
    },
  },
  {
    id: 'web-school-systems',
    number: '05',
    accent: 'amber',
    iconSvg:
      '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor" fill-opacity="0.16" /><rect x="13" y="3" width="8" height="5" rx="2" /><rect x="13" y="10" width="8" height="11" rx="2" fill="currentColor" fill-opacity="0.16" /><rect x="3" y="13" width="8" height="8" rx="2" /></svg>',
    locales: {
      en: {
        category: 'Software & Curriculum Systems',
        title: 'Web Apps, Portals & School Systems',
        subtitle: 'Custom interfaces, administrative scheduling portals, mobile system prototypes, and structured AI curriculum authoring.',
        metrics: [
          { value: '100+ Pages', label: 'AI Curriculum' },
          { value: 'Bento UI', label: 'Modal Architecture' },
          { value: 'School Ops', label: 'Duty & Attendance' },
        ],
        points: [
          'Interactive single-screen Bento/tile portfolio with tab/modal views.',
          'Teacher break-supervision and schedule portal with duty notifications.',
          'Mobile packaging & attendance system prototypes.',
          'Authored 100+ page theoretical and practical AI training curriculum.',
        ],
      },
      ku: {
        category: 'ئەپە وێبییەکان و سیستەمی قوتابخانە',
        title: 'وێب ئەپ، پۆرتاڵ و سیستەمەکانی قوتابخانە',
        subtitle: 'ڕووکاری کارلێککار، پۆرتاڵی خشتە و چاودێری، نموونەی ئەپی مۆبایل و نووسینی پڕۆگرامی فێرکاری AI.',
        metrics: [
          { value: '+١٠٠ لاپەڕە', label: 'پڕۆگرامی فێرکاری AI' },
          { value: 'Bento UI', label: 'ڕووکاری تاک شاشە' },
          { value: 'کارگێڕی', label: 'خشتە و ئامادەبوون' },
        ],
        points: [
          'پۆرتفۆلیۆی تاک شاشەی کارلێککار بە سیستەمی تایڵ و مۆداڵ/تاب.',
          'پۆرتاڵی خشتە و چاودێری مامۆستایان لە پشووەکاندا لەگەڵ ئاگادارکردنەوەی ئەرک.',
          'پڕۆتۆتایپی پاکێجکردنی مۆبایل و سیستەمی تۆمارکردنی ئامادەبوون.',
          'نووسینی زیاتر لە ١٠٠ لاپەڕە پڕۆگرامی ڕاهێنانی تیۆری و پراکتیکی لەسەر زیرەکی دەستکرد (AI).',
        ],
      },
      ar: {
        category: 'تطبيقات الويب والأنظمة المدرسية',
        title: 'تطبيقات الويب، البوابات والأنظمة المدرسية',
        subtitle: 'واجهات تفاعلية، بوابات جداول وإشراف مدرسي، نماذج تطبيقات موبايل، وتأليف منهج تدريبي متكامل في الذكاء الاصطناعي.',
        metrics: [
          { value: '+١٠٠ صفحة', label: 'منهج تدريب AI' },
          { value: 'Bento UI', label: 'تصميم شاشة واحدة' },
          { value: 'إدارة مدرسية', label: 'مناوبات وحضور' },
        ],
        points: [
          'موقع أعمال تفاعلي بشاشة واحدة بنظام البطاقات والنوافذ المنبثقة.',
          'بوابة جداول وإشراف المعلمين خلال الاستراحات مع إشعارات المناوبة.',
          'نماذج أولية لتغليف تطبيقات الموبايل وأنظمة تسجيل الحضور.',
          'تأليف منهج تدريبي نظري وعملي متكامل للذكاء الاصطناعي يتجاوز ١٠٠ صفحة.',
        ],
      },
    },
  },
  {
    id: 'capabilities-workflow',
    number: '06',
    accent: 'teal',
    iconSvg:
      '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.12" /><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></svg>',
    locales: {
      en: {
        category: 'Languages, Stack & Discipline',
        title: 'Core Capabilities, Languages & Workflow',
        subtitle: 'Multilingual communication paired with modern web engineering, AI media tools, and round-the-clock operational reliability.',
        metrics: [
          { value: 'KU C2', label: 'EN B1–B2 · AR A1' },
          { value: '11+ Tools', label: 'Web, AI & Media' },
          { value: '3 Shifts', label: 'Morning · Eve · Night' },
        ],
        points: [
          'Languages: Kurdish (Native / C2), English (B1–B2), Arabic (A1).',
          'Toolkit: React, Vite, Tailwind CSS, Google AI Studio, GitHub, Vercel, CapCut, Google Flow, Suno, ElevenLabs, and Microsoft Office 2024.',
          'Operational discipline & multi-shift school schedule experience across morning, evening, and night shifts.',
        ],
      },
      ku: {
        category: 'تواناکان، زمانەکان و ڕێڕەوی کار',
        title: 'توانا سەرەکییەکان، زمانەکان و ستاکی کارکردن',
        subtitle: 'توانای فرەزمانە لەگەڵ ئەندازیاری وێبی مۆدێرن، ئامرازەکانی میدیای AI و پابەندبوونی پیشەیی لە هەموو شەفتەکاندا.',
        metrics: [
          { value: 'کوردی C2', label: 'ئینگلیزی B1–B2 · عەرەبی A1' },
          { value: '+١١ ئامراز', label: 'وێب، AI و میدیا' },
          { value: '٣ شەفت', label: 'بەیانی · ئێوارە · شەو' },
        ],
        points: [
          'زمانەکان: کوردی (زمانی دایک / C2)، ئینگلیزی (B1–B2)، عەرەبی (A1).',
          'ئامرازەکان: React، Vite، Tailwind CSS، Google AI Studio، GitHub، Vercel، CapCut، Google Flow، Suno، ElevenLabs و Microsoft Office 2024.',
          'ڕێکوپێکی کارکردن و ئەزموونی خشتەی فرەشەفتی قوتابخانە لە شەفتەکانی بەیانی، ئێوارە و شەودا.',
        ],
      },
      ar: {
        category: 'المهارات، اللغات ومنهجية العمل',
        title: 'القدرات الأساسية، اللغات ومنظومة الأدوات',
        subtitle: 'تواصل متعدد اللغات مقترن بتطوير الويب الحديث، وأدوات الذكاء الاصطناعي والميديا، والانضباط التشغيلي عبر جميع المناوبات.',
        metrics: [
          { value: 'كردي C2', label: 'إنجليزي B1–B2 · عربي A1' },
          { value: '+١١ أداة', label: 'ويب وAI وميديا' },
          { value: '٣ نوبات', label: 'صباحي · مسائي · ليلي' },
        ],
        points: [
          'اللغات: الكردية (اللغة الأم / C2)، الإنجليزية (B1–B2)، العربية (A1).',
          'الأدوات: React، Vite، Tailwind CSS، Google AI Studio، GitHub، Vercel، CapCut، Google Flow، Suno، ElevenLabs، و Microsoft Office 2024.',
          'الانضباط التشغيلي وخبرة العمل ضمن جداول مدرسية متعددة المناوبات (صباحية، مسائية، وليلية).',
        ],
      },
    },
  },
];

const ACCENT_CLASSES: Record<
  InfographicItem['accent'],
  {
    badge: string;
    iconBox: string;
    metricValue: string;
    bulletDot: string;
    borderHover: string;
  }
> = {
  indigo: {
    badge: 'text-indigo-600 dark:text-indigo-400',
    iconBox:
      'border-indigo-500/30 bg-gradient-to-br from-indigo-500/20 via-blue-500/10 to-indigo-600/20 text-indigo-600 dark:border-indigo-400/30 dark:text-indigo-300',
    metricValue: 'text-indigo-600 dark:text-indigo-300',
    bulletDot: 'bg-indigo-500',
    borderHover: 'hover:border-indigo-500/50',
  },
  emerald: {
    badge: 'text-emerald-600 dark:text-emerald-400',
    iconBox:
      'border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-emerald-600/20 text-emerald-600 dark:border-emerald-400/30 dark:text-emerald-300',
    metricValue: 'text-emerald-600 dark:text-emerald-300',
    bulletDot: 'bg-emerald-500',
    borderHover: 'hover:border-emerald-500/50',
  },
  sky: {
    badge: 'text-sky-600 dark:text-sky-400',
    iconBox:
      'border-sky-500/30 bg-gradient-to-br from-sky-500/20 via-cyan-500/10 to-blue-600/20 text-sky-600 dark:border-sky-400/30 dark:text-sky-300',
    metricValue: 'text-sky-600 dark:text-sky-300',
    bulletDot: 'bg-sky-500',
    borderHover: 'hover:border-sky-500/50',
  },
  violet: {
    badge: 'text-purple-600 dark:text-purple-400',
    iconBox:
      'border-purple-500/30 bg-gradient-to-br from-purple-500/20 via-fuchsia-500/10 to-violet-600/20 text-purple-600 dark:border-purple-400/30 dark:text-purple-300',
    metricValue: 'text-purple-600 dark:text-purple-300',
    bulletDot: 'bg-purple-500',
    borderHover: 'hover:border-purple-500/50',
  },
  amber: {
    badge: 'text-amber-600 dark:text-amber-400',
    iconBox:
      'border-amber-500/30 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-yellow-500/20 text-amber-600 dark:border-amber-400/30 dark:text-amber-300',
    metricValue: 'text-amber-600 dark:text-amber-300',
    bulletDot: 'bg-amber-500',
    borderHover: 'hover:border-amber-500/50',
  },
  teal: {
    badge: 'text-teal-600 dark:text-teal-400',
    iconBox:
      'border-teal-500/30 bg-gradient-to-br from-teal-500/20 via-emerald-500/10 to-cyan-500/20 text-teal-600 dark:border-teal-400/30 dark:text-teal-300',
    metricValue: 'text-teal-600 dark:text-teal-300',
    bulletDot: 'bg-teal-500',
    borderHover: 'hover:border-teal-500/50',
  },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function initInfographicsModule(): (lang: LangCode) => void {
  let activeLang: LangCode = 'en';
  let activeIndex = 0;

  const gridEl = document.getElementById('infographics-grid');
  const kickerEl = document.getElementById('infographics-kicker');
  const headingEl = document.getElementById('infographics-heading');
  const subEl = document.getElementById('infographics-sub');

  const modalEl = document.getElementById('infographic-modal');
  const modalCloseBtn = document.getElementById('infographic-close-btn');
  const modalPrevBtn = document.getElementById('infographic-prev-btn');
  const modalNextBtn = document.getElementById('infographic-next-btn');
  const modalNumberEl = document.getElementById('infographic-modal-number');
  const modalCategoryEl = document.getElementById('infographic-modal-category');
  const modalTitleEl = document.getElementById('infographic-modal-title');
  const modalSubtitleEl = document.getElementById('infographic-modal-subtitle');
  const modalIconWrapEl = document.getElementById('infographic-modal-icon');
  const modalMetricsEl = document.getElementById('infographic-modal-metrics');
  const modalPointsEl = document.getElementById('infographic-modal-points');
  const modalFooterEl = document.getElementById('infographic-modal-footer');
  const modalHighlightsLabel = document.getElementById('infographic-modal-highlights-label');
  const modalPointsLabel = document.getElementById('infographic-modal-points-label');

  function renderModal(index: number): void {
    activeIndex = (index + INFOGRAPHICS_DATA.length) % INFOGRAPHICS_DATA.length;
    const item = INFOGRAPHICS_DATA[activeIndex];
    const loc = item.locales[activeLang] || item.locales.en;
    const ui = INFOGRAPHICS_UI[activeLang] || INFOGRAPHICS_UI.en;
    const cls = ACCENT_CLASSES[item.accent];

    if (modalNumberEl) {
      modalNumberEl.textContent = `${item.number} · ${activeIndex + 1} ${ui.cardCountLabel}`;
    }
    if (modalCategoryEl) {
      modalCategoryEl.textContent = loc.category;
      modalCategoryEl.className = `text-xs font-semibold tracking-wider ${cls.badge}`;
    }
    if (modalTitleEl) modalTitleEl.textContent = loc.title;
    if (modalSubtitleEl) modalSubtitleEl.textContent = loc.subtitle;
    if (modalHighlightsLabel) modalHighlightsLabel.textContent = ui.highlightsLabel;
    if (modalPointsLabel) modalPointsLabel.textContent = ui.keyPointsLabel;
    if (modalCloseBtn) modalCloseBtn.setAttribute('aria-label', ui.closeLabel);
    if (modalPrevBtn) modalPrevBtn.setAttribute('aria-label', ui.prevLabel);
    if (modalNextBtn) modalNextBtn.setAttribute('aria-label', ui.nextLabel);

    if (modalIconWrapEl) {
      modalIconWrapEl.className = `flex h-12 w-12 items-center justify-center rounded-2xl border shadow-inner shrink-0 ${cls.iconBox}`;
      modalIconWrapEl.innerHTML = item.iconSvg;
    }

    if (modalMetricsEl) {
      modalMetricsEl.innerHTML = loc.metrics
        .map(
          (m) => `
          <div class="rounded-xl border border-slate-200/80 dark:border-slate-800/90 bg-white/75 dark:bg-slate-900/65 px-3.5 py-3">
            <p class="font-mono-tabular text-base sm:text-lg font-bold ${cls.metricValue}">${escapeHtml(m.value)}</p>
            <p class="mt-0.5 text-xs text-slate-600 dark:text-slate-400">${escapeHtml(m.label)}</p>
          </div>`
        )
        .join('');
    }

    if (modalPointsEl) {
      modalPointsEl.innerHTML = loc.points
        .map(
          (pt, idx) => `
          <div class="flex items-start gap-3 rounded-xl border border-slate-200/75 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/55 px-4 py-3">
            <span class="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-xs font-bold ${cls.metricValue}">
              0${idx + 1}
            </span>
            <p class="text-sm leading-relaxed text-slate-800 dark:text-slate-200">${escapeHtml(pt)}</p>
          </div>`
        )
        .join('');
    }

    if (modalFooterEl) {
      if (item.actionUrl && loc.actionLabel) {
        modalFooterEl.classList.remove('hidden');
        modalFooterEl.classList.add('flex');
        modalFooterEl.innerHTML = `
          <a href="${escapeHtml(item.actionUrl)}" target="_blank" rel="noopener noreferrer" dir="ltr" class="text-xs font-mono-tabular text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline truncate">
            ${escapeHtml(item.actionUrl)}
          </a>
          <a href="${escapeHtml(item.actionUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0">
            <span>${escapeHtml(loc.actionLabel)}</span>
            <svg class="h-4 w-4 shrink-0 rtl:scale-x-[-1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        `;
      } else {
        modalFooterEl.classList.add('hidden');
        modalFooterEl.classList.remove('flex');
        modalFooterEl.innerHTML = '';
      }
    }
  }

  function openInfographicModal(index: number): void {
    if (!modalEl) return;
    renderModal(index);
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeInfographicModal(): void {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  function renderGrid(lang: LangCode): void {
    activeLang = lang;
    const ui = INFOGRAPHICS_UI[lang] || INFOGRAPHICS_UI.en;

    if (kickerEl) kickerEl.textContent = ui.kicker;
    if (headingEl) headingEl.textContent = ui.heading;
    if (subEl) subEl.textContent = ui.sub;

    if (!gridEl) return;
    gridEl.innerHTML = INFOGRAPHICS_DATA.map((item, idx) => {
      const loc = item.locales[lang] || item.locales.en;
      const cls = ACCENT_CLASSES[item.accent];

      const metricsHtml = loc.metrics
        .map(
          (m) => `
          <div class="rounded-lg border border-slate-200/80 dark:border-slate-800/85 bg-white/65 dark:bg-slate-950/55 px-2.5 py-2 text-center">
            <p class="font-mono-tabular text-xs font-bold ${cls.metricValue} truncate">${escapeHtml(m.value)}</p>
            <p class="mt-0.5 text-[10px] text-slate-600 dark:text-slate-400 truncate">${escapeHtml(m.label)}</p>
          </div>`
        )
        .join('');

      const bulletsHtml = loc.points
        .map(
          (pt) => `
          <li class="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <span class="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${cls.bulletDot}" aria-hidden="true"></span>
            <span>${escapeHtml(pt)}</span>
          </li>`
        )
        .join('');

      return `
        <article
          data-infographic-index="${idx}"
          role="button"
          tabindex="0"
          aria-label="${escapeHtml(loc.title)} — ${escapeHtml(ui.inspectBtn)}"
          class="infographic-card group glass-surface interactive-card ${cls.borderHover} flex cursor-pointer flex-col rounded-2xl p-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-inner transition-transform duration-200 group-hover:scale-105 ${cls.iconBox}">
                ${item.iconSvg}
              </div>
              <div class="min-w-0">
                <p class="text-[11px] font-semibold tracking-wide ${cls.badge} truncate">
                  ${escapeHtml(item.number)} · ${escapeHtml(loc.category)}
                </p>
                <h3 class="mt-0.5 font-display text-base font-bold leading-snug text-slate-950 dark:text-slate-50">
                  ${escapeHtml(loc.title)}
                </h3>
              </div>
            </div>
            <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/70 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" aria-hidden="true">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </span>
          </div>

          <div class="mt-4 grid grid-cols-3 gap-2">
            ${metricsHtml}
          </div>

          <ul class="mt-4 space-y-2 border-t hairline-divider pt-3.5 flex-1">
            ${bulletsHtml}
          </ul>

          <div class="mt-4 flex items-center justify-between gap-2 border-t hairline-divider pt-3 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <span>${escapeHtml(ui.inspectBtn)}</span>
            <svg class="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </article>
      `;
    }).join('');

    gridEl.querySelectorAll<HTMLElement>('.infographic-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-infographic-index') || '0', 10);
        openInfographicModal(idx);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = parseInt(card.getAttribute('data-infographic-index') || '0', 10);
          openInfographicModal(idx);
        }
      });
    });

    if (modalEl && !modalEl.classList.contains('hidden')) {
      renderModal(activeIndex);
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeInfographicModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => renderModal(activeIndex - 1));
  if (modalNextBtn) modalNextBtn.addEventListener('click', () => renderModal(activeIndex + 1));
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeInfographicModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modalEl || modalEl.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      closeInfographicModal();
    } else if (e.key === 'ArrowLeft') {
      renderModal(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      renderModal(activeIndex + 1);
    }
  });

  renderGrid('en');
  return renderGrid;
}
