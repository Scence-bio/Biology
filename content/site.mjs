// The texts of the site in its three languages: ku, ar, en, in this order.
// The slides are in slides.json, in English.

const t = (ku, ar, en) => ({ ku, ar, en })

export const SITE = 'https://bioguide.biio.dev'

export const LANGS = {
  ku: { tag: 'ckb', search: 'ku', share: 'cb_IQ', dir: 'rtl', name: 'کوردی', short: 'کو', base: '/' },
  ar: { tag: 'ar', search: 'ar', share: 'ar_AR', dir: 'rtl', name: 'العربية', short: 'ع', base: '/ar/' },
  en: { tag: 'en', search: 'en', share: 'en_US', dir: 'ltr', name: 'English', short: 'EN', base: '/en/' },
}

export const UI = {
  name: t('ڕێبەری بایۆلۆجی', 'دليل علم الأحياء', 'A guide to biology'),
  skip: t('بڕۆ بۆ ناوەڕۆک', 'انتقل إلى المحتوى', 'Skip to content'),
  menu: t('پێڕستی سەرەکی', 'القائمة الرئيسية', 'Main menu'),
  chapters: t('بەشەکان', 'الفصول', 'Chapters'),
  about: t('دەربارە', 'حول الموقع', 'About'),
  language: t('زمان', 'اللغة', 'Language'),
  light: t('دۆخی ڕووناک', 'الوضع الفاتح', 'Light mode'),
  dark: t('دۆخی تاریک', 'الوضع الداكن', 'Dark mode'),

  homeTitle: t(
    'BioGuide | ڕێبەری بایۆلۆجی: ٢٠٠ سلایدی تاقیگە',
    'BioGuide | دليل علم الأحياء: ٢٠٠ شريحة مختبرية',
    'BioGuide | 200 laboratory slides in biology',
  ),
  homeText: t(
    'ڕێبەری بایۆلۆجی: ٢٠٠ سلایدی تاقیگە لە دە بەشی بایۆلۆجی و پزیشکیدا، لە شانەزانی و خوێنزانییەوە تا مشەخۆرزانی و بەرگریزانی، بە وێنە و ڕوونکردنەوەوە.',
    'دليل علم الأحياء: ٢٠٠ شريحة مختبرية في عشرة فصول من علم الأحياء والطب، من علم الأنسجة وعلم الدم إلى علم الطفيليات وعلم المناعة، بالصور والشرح.',
    'BioGuide: 200 laboratory slides in ten chapters of biology and medical science, from histology and hematology to parasitology and immunology, with pictures and explanations.',
  ),
  headline: t('٢٠٠ سلایدی تاقیگە لە دە بەشدا', '٢٠٠ شريحة مختبرية في عشرة فصول', '200 laboratory slides in ten chapters'),
  lead: t(
    'جا تۆ خوێندکار بیت، توێژەر بیت، یان مامۆستا بیت، ڕێبەری بایۆلۆجی ڕێنمایی دەکات بە هەموو وردەکارییەکاندا بە وێنەی ڕوون، ڕوونکردنەوەی سادە و سەرچاوەی متمانەپێکراو.',
    'سواء كنت طالبًا أو باحثًا أو مدرّسًا، يرشدك BioGuide في كل التفاصيل بصور واضحة وشرح مبسّط ومراجع موثوقة.',
    'Whether you are a student, researcher, or teacher, BioGuide guides you through every detail with vivid photos, clear explanations and reliable references.',
  ),
  search: t('گەڕان لە سلایدەکاندا', 'البحث في الشرائح', 'Search the slides'),
  searchHint: t('ناوی سلایدێک یان وشەیەک، وەک Platelets', 'اسم شريحة أو كلمة، مثل Platelets', 'A slide or a word, such as Platelets'),
  found: t('{n} سلاید', '{n} شريحة', '{n} slides'),
  notFound: t(
    'هیچ سلایدێک نەدۆزرایەوە. ناوی سلایدەکان بە ئینگلیزین.',
    'لم يُعثر على شريحة. أسماء الشرائح بالإنجليزية.',
    'No slide found.',
  ),
  clear: t('سڕینەوە', 'مسح', 'Clear'),

  slides: t('{n} سلاید', '{n} شريحة', '{n} slides'),
  slide: t('سلایدی {n}', 'الشريحة {n}', 'Slide {n}'),
  all: t('هەموو', 'الكل', 'All'),
  filter: t('جۆری سلاید', 'نوع الشريحة', 'Kind of slide'),
  list: t('سلایدەکانی ئەم بەشە', 'شرائح هذا الفصل', 'Slides of this chapter'),
  print: t('چاپکردن', 'طباعة', 'Print'),
  previousChapter: t('بەشی پێشوو', 'الفصل السابق', 'Previous chapter'),
  nextChapter: t('بەشی دواتر', 'الفصل التالي', 'Next chapter'),

  enlarge: t('گەورەکردنی وێنەکە', 'تكبير الصورة', 'Enlarge the picture'),
  zoom: t('نزیکتر', 'أقرب', 'Closer'),
  fit: t('هەموو وێنەکە', 'الصورة كاملة', 'Whole picture'),
  previous: t('پێشوو', 'السابق', 'Previous'),
  next: t('دواتر', 'التالي', 'Next'),
  close: t('داخستن', 'إغلاق', 'Close'),

  quiz: t('خۆت تاقی بکەرەوە', 'اختبر نفسك', 'Test yourself'),
  question: t('ئەم سلایدە چییە؟', 'ما هذه الشريحة؟', 'Which slide is this?'),
  of: t('{a} لە {b}', '{a} من {b}', '{a} of {b}'),
  right: t('ڕاستە', 'صحيح', 'Correct'),
  timeUp: t('کات تەواو بوو', 'انتهى الوقت', 'Time is up'),
  score: t('{n} ڕاست', '{n} صحيحة', '{n} right'),
  wrong: t('هەڵەیە', 'خطأ', 'Wrong'),
  result: t('وەڵامی ڕاست', 'إجابات صحيحة', 'right answers'),
  review: t('ئەمانە دووبارە ببینەوە', 'راجع هذه الشرائح', 'Look at these again'),
  again: t('دووبارە', 'مرة أخرى', 'Again'),

  notHere: t('ئەم لاپەڕەیە نییە', 'هذه الصفحة غير موجودة', 'This page does not exist'),
  goHome: t('بڕۆ بۆ بەشەکان', 'إلى الفصول', 'Go to the chapters'),
  visits: t('ژمارەی سەردانەکان', 'عدد الزيارات', 'Visits'),
}

// The headings inside the slides.
export const HEADINGS = {
  Components: ['پێکهاتەکان', 'المكوّنات'],
  Location: ['شوێن', 'الموقع'],
  Functions: ['فرمانەکان', 'الوظائف'],
  Structures: ['پێکهاتەکان', 'التراكيب'],
  Regions: ['ناوچەکان', 'المناطق'],
  Features: ['تایبەتمەندییەکان', 'السمات'],
  Appearance: ['ڕواڵەت', 'المظهر'],
  'Clinical Significance': ['گرنگیی پزیشکی', 'الأهمية السريرية'],
  'Process & Functions': ['پرۆسە و فرمانەکان', 'العملية والوظائف'],
  'Effects & Complications': ['کاریگەری و ئاڵۆزییەکان', 'التأثيرات والمضاعفات'],
  'Effects & Treatment': ['کاریگەری و چارەسەر', 'التأثيرات والعلاج'],
  'Process & Complications': ['پرۆسە و ئاڵۆزییەکان', 'العملية والمضاعفات'],
  'Identification & Characteristics': ['ناسینەوە و تایبەتمەندییەکان', 'التعرّف والخصائص'],
  'Virulence & Pathogenicity': ['توانای نەخۆشخستن', 'الضراوة والإمراضية'],
  'Clinical Importance': ['گرنگیی پزیشکی', 'الأهمية السريرية'],
  'Key Features': ['تایبەتمەندییە سەرەکییەکان', 'السمات الرئيسية'],
  Importance: ['گرنگی', 'الأهمية'],
  Description: ['ڕوونکردنەوە', 'الوصف'],
  'Role and Uses': ['ڕۆڵ و بەکارهێنان', 'الدور والاستخدامات'],
  Characteristics: ['تایبەتمەندییەکان', 'الخصائص'],
  'Found in': ['لە کوێ هەیە', 'أماكن وجوده'],
  'Medical & Agricultural Importance': ['گرنگیی پزیشکی و کشتوکاڵی', 'الأهمية الطبية والزراعية'],
  'Medical Importance': ['گرنگیی پزیشکی', 'الأهمية الطبية'],
  Causes: ['هۆکارەکان', 'الأسباب'],
  Symptoms: ['نیشانەکان', 'الأعراض'],
  'Common name': ['ناوی باو', 'الاسم الشائع'],
  'Slide type': ['جۆری سلاید', 'نوع الشريحة'],
}

// `cover` is the slide whose picture stands for the chapter.
export const CHAPTERS = [
  {
    id: 'histology',
    name: t('شانەزانی', 'علم الأنسجة', 'Histology'),
    text: t(
      'لێکۆڵینەوە دەکات دەربارەی پێکهاتە و شوێن و فرمانەکانی خانە و شانە و ئەندامەکانی جەستە',
      'يدرس تركيب الخلايا والأنسجة والأعضاء ومواقعها ووظائفها',
      'It studies the structure, location, and function of cells, tissues, and organs',
    ),
    cover: 9,
    kinds: {
      connective: t('شانەی بەستەر', 'النسيج الضام', 'Connective'),
      epithelial: t('شانەی ڕووپۆش', 'النسيج الطلائي', 'Epithelial'),
      glandular: t('شانەی ڕژێنی', 'النسيج الغدي', 'Glandular'),
    },
  },
  {
    id: 'embryology',
    name: t('کۆرپەلەزانی', 'علم الأجنة', 'Embryology'),
    text: t(
      'لێکۆڵینەوە دەکات دەربارەی چۆنیەتی گەشەکردنی کۆرپەلە لە پیتێنەوە تا لە دایکبوون',
      'يدرس كيف يتطور الجنين من الإخصاب إلى الولادة',
      'Studies how the fetus develops from fertilization to birth',
    ),
    cover: 7,
    kinds: {
      reproductive: t('پێکهاتەکانی زاوزێ', 'تراكيب التكاثر', 'Reproductive Structures'),
      development: t('قۆناغەکانی گەشەکردن', 'مراحل النمو', 'Developmental Stages'),
      parasitic: t('شێوەی مشەخۆر', 'الأشكال الطفيلية', 'Parasitic Forms'),
    },
  },
  {
    id: 'plant-anatomy',
    name: t('توێکاری ڕووەک', 'تشريح النبات', 'Plant Anatomy'),
    text: t(
      'لێکۆڵینەوە دەکات دەربارەی پێکهاتە و فرمانەکانی بەشە جیاوازەکانی ناوەوەی ڕووەک',
      'يدرس تركيب أجزاء النبات المختلفة ووظائفها',
      'Studies the structure and functions of different plant parts',
    ),
    cover: 7,
    kinds: {
      root: t('ڕەگ', 'الجذر', 'Root Structures'),
      stem: t('قەد', 'الساق', 'Stem Tissues'),
      leaf: t('گەڵا', 'الورقة', 'Leaf Anatomy'),
      flower: t('گوڵ و زاوزێ', 'الزهرة والتكاثر', 'Flower & Reproduction'),
      tissue: t('شانەکانی ڕووەک', 'أنسجة النبات', 'Plant Tissues'),
    },
  },
  {
    id: 'parasitology',
    name: t('مشەخۆرزانی', 'علم الطفيليات', 'Parasitology'),
    text: t(
      'لێکۆڵینەوە لە مشەخۆرەکان، سووڕی ژیانیان، پەیوەندی خانەخوێ و مشەخۆرەکان',
      'دراسة الطفيليات ودورات حياتها والعلاقة بين العائل والطفيلي',
      'Study of parasites, life cycles, host-parasite relationships',
    ),
    cover: 12,
    kinds: {
      protozoa: t('پرۆتۆزوا', 'الأوليات', 'Protozoa'),
      helminths: t('کرمە مشەخۆرەکان', 'الديدان الطفيلية', 'Helminths'),
      nematodes: t('کرمە خڕەکان', 'الديدان الأسطوانية', 'Nematodes'),
    },
  },
  {
    id: 'hematology',
    name: t('خوێنزانی', 'علم الدم', 'Hematology'),
    text: t(
      'لێکۆڵینەوە دەکات دەربارەی پێکهاتە و فرمان و تایبەتمەندیی خوێن و پێکهاتەکانی',
      'يبحث في تركيب الدم ووظيفته وخصائصه',
      'Researches the structure, function and properties of blood',
    ),
    cover: 7,
    kinds: {
      cells: t('خانەکانی خوێن', 'خلايا الدم', 'Blood Cells'),
      components: t('پێکهاتەکانی خوێن', 'مكوّنات الدم', 'Components'),
      disorders: t('نەخۆشییەکانی خوێن', 'اضطرابات الدم', 'Disorders'),
      parasites: t('مشەخۆرەکان', 'الطفيليات', 'Parasites'),
    },
  },
  {
    id: 'microbiology',
    name: t('وردەزیندەزانی', 'علم الأحياء الدقيقة', 'Microbiology'),
    text: t(
      'لێکۆڵینەوە دەکات دەربارەی وردە زیندەوەران لە ڕووی تایبەتمەندی و توانای نەخۆشخستنیان',
      'يدرس الكائنات الدقيقة وخصائصها وقدرتها على إحداث المرض',
      'Studies microorganisms, their characteristics and pathogenicity',
    ),
    cover: 13,
    kinds: {
      'gram-positive': t('گرام پۆزەتیڤ', 'موجبة الغرام', 'Gram Positive'),
      'gram-negative': t('گرام نێگەتیڤ', 'سالبة الغرام', 'Gram Negative'),
      'spore-forming': t('سپۆردروستکەر', 'المكوّنة للأبواغ', 'Spore Forming'),
    },
  },
  {
    id: 'entomology',
    name: t('مێروولەزانی', 'علم الحشرات', 'Entomology'),
    text: t(
      'لێکۆڵینەوە دەکات دەربارەی مێروولەکان لە ڕووی پێکهاتە و شێوە و کارکردن و گرنگییان',
      'يدرس الحشرات من حيث التركيب والشكل والوظيفة والأهمية',
      'Studies insects in terms of structure, shape, function and importance',
    ),
    cover: 13,
    kinds: {
      beneficial: t('بەسوود', 'نافعة', 'Beneficial'),
      pest: t('زیانبەخش', 'ضارة', 'Pest'),
      social: t('کۆمەڵایەتی', 'اجتماعية', 'Social'),
    },
  },
  {
    id: 'algae-studies',
    name: t('قەوزە', 'علم الطحالب', 'Algae Studies'),
    text: t(
      'لێکۆڵینەوە لە قەوزە، جۆراوجۆری، پۆلێنکردن، پێکهاتە و گرنگیی ئیکۆلۆژییان',
      'دراسة الطحالب وتنوّعها وتصنيفها وأهميتها البيئية',
      'Study of algae, diversity, classification, and ecological significance',
    ),
    cover: 2,
    kinds: {
      green: t('قەوزەی سەوز', 'الطحالب الخضراء', 'Green Algae'),
      brown: t('قەوزەی قاوەیی', 'الطحالب البنية', 'Brown Algae'),
      red: t('قەوزەی سوور', 'الطحالب الحمراء', 'Red Algae'),
      'blue-green': t('قەوزەی شین و سەوز', 'الطحالب الخضراء المزرقة', 'Blue-Green Algae'),
      golden: t('قەوزەی زێڕینی قاوەیی', 'الطحالب الذهبية البنية', 'Golden-Brown Algae'),
    },
  },
  {
    id: 'fungi',
    name: t('کەڕووزانی', 'علم الفطريات', 'Mycology'),
    text: t(
      'لێکۆڵینەوە لە قارچکەکان، مۆرفۆلۆژییان، زاوزێکردنیان، پۆلێنکردنیان',
      'دراسة الفطريات وشكلها وتكاثرها وأهميتها البيئية',
      'Study of fungi, morphology, reproduction, and ecological importance',
    ),
    cover: 1,
    kinds: {
      asexual: t('سپۆری ناڕەگەزی', 'أبواغ لاجنسية', 'Asexual Spores'),
      sexual: t('سپۆری ڕەگەزی', 'أبواغ جنسية', 'Sexual Spores'),
      vegetative: t('پێکهاتەی گەشەکردن', 'تراكيب خضرية', 'Vegetative Structures'),
      specialized: t('خانەی تایبەت', 'خلايا متخصصة', 'Specialized Cells'),
    },
  },
  {
    id: 'immunology',
    name: t('بەرگریزانی', 'علم المناعة', 'Immunology'),
    text: t(
      'لێکۆڵینەوە دەکات دەربارەی پێکهاتە و فرمانەکانی سیستمی بەرگریی لەش',
      'يدرس تركيب الجهاز المناعي ووظيفته',
      'Studies the structure and function of the immune system',
    ),
    cover: 8,
    kinds: {
      lymphoid: t('ئەندامە لیمفییەکان', 'الأعضاء اللمفاوية', 'Lymphoid Organs'),
      cells: t('خانەکانی بەرگری', 'الخلايا المناعية', 'Immune Cells'),
      autoimmune: t('نەخۆشییەکانی خۆبەرگری', 'أمراض المناعة الذاتية', 'Autoimmune Diseases'),
      immunodeficiency: t('کەمیی بەرگری', 'نقص المناعة', 'Immunodeficiency'),
      cancer: t('شێرپەنجە', 'السرطان', 'Cancer'),
      infectious: t('نەخۆشییە گوازراوەکان', 'الأمراض المعدية', 'Infectious Diseases'),
    },
  },
]

export const ABOUT = {
  title: t('دەربارەی ڕێبەری بایۆلۆجی', 'حول BioGuide', 'About BioGuide'),
  text: t(
    'ناوەڕۆک، ئامانج و سەرچاوەکانی ڕێبەری بایۆلۆجی، و تیمی BioNova کە دروستی کردووە: خوێندکارانی بەشی بایۆلۆجیی زانکۆی ڕاپەڕین.',
    'محتوى BioGuide وأهدافه ومراجعه، وفريق BioNova الذي أعدّه: طلبة قسم علوم الحياة في جامعة رابرين.',
    'The content, objectives and references of BioGuide, and the BioNova team that made it: students of the Biology Department of the University of Raparin.',
  ),
  lead: t(
    'ماڵپەڕێکی بایۆلۆجی و پزیشکییە کە لە تەواوی پێکهاتە وردبینەکان دەکۆڵێتەوە.',
    'موقع في علم الأحياء والطب يستكشف جميع المكوّنات المجهرية.',
    'A comprehensive biological and medical website that explores all microscopic components.',
  ),
  intro: {
    title: t('پێشەکی', 'المقدمة', 'Introduction'),
    lines: [
      t('بەناوی خودای بەخشندە و میهرەبان', 'بسم الله الرحمن الرحيم', 'In the name of God, the most gracious, the most merciful'),
      t(
        'بەخێربێن بۆ ڕێبەری بایۆلۆجی، لەو شوێنەی کە زانست لەگەڵ ڕوونی کۆ دەبێتەوە.',
        'أهلًا بكم في BioGuide، حيث تلتقي المعرفة بالوضوح.',
        'Welcome to BioGuide, where knowledge meets clarity.',
      ),
      t(
        'ڕێبەری بایۆلۆجی هاوڕێی دیجیتاڵی تۆیە لە جیهانی خوێندندا، ناوەندێکی کۆکراوەی سلایدەکان، نموونەکان و سەرسوڕهێنەرە وردبینەکان کە دیزاین کراوە بۆ ئەوەی فێربوون و دۆزینەوە بێ ماندووبوون بێت. جا تۆ خوێندکار بیت، توێژەر بیت، یان مامۆستا بیت، ڕێبەری بایۆلۆجی ڕێنمایی دەکات بە هەموو وردەکارییەکاندا بە وێنەی ڕوون، ڕوونکردنەوەی سادە و سەرچاوەی متمانەپێکراو.',
        'إن BioGuide رفيقك الرقمي في عالم التعليم، ومجموعة منتقاة من الشرائح والعيّنات والعجائب المجهرية، صُمّمت لتجعل التعلّم والاكتشاف بلا عناء. وسواء كنت طالبًا أو باحثًا أو مدرّسًا، يرشدك BioGuide في كل التفاصيل بصور واضحة وشرح مبسّط ومراجع موثوقة.',
        'BioGuide is your digital companion in the world of education, a curated hub of slides, samples and insightful wonders designed to make learning and discovery effortless. Whether you are a student, researcher, or teacher, BioGuide guides you through every detail with vivid photos, clear explanations and reliable references.',
      ),
      t(
        'مەبەستمان گۆڕینی سلایدەکانی تاقیگەیە بۆ گەشتێکی سەرنجڕاکێش بۆ هەمووان. لە ناسینەوەی خانە و شانەکانەوە تا گەڕان بە پێکهاتە شاراوەکانی ژیان، ڕێبەری بایۆلۆجی یارمەتیت دەدات کە چی زۆر گرنگە بیبینیت و تێبگەیت و لەبیرت بێت. چونکە فێربوونی زانست نابێت تەنیا زانیاری بێت، دەبێت ئیلهامبەخش بێت.',
        'غايتنا أن نحوّل شرائح المختبر إلى رحلة شيّقة للجميع. فمن التعرّف على الخلايا والأنسجة إلى استكشاف التراكيب الخفية للحياة، يساعدك BioGuide على رؤية الأهم وفهمه وتذكّره. فتعلّم العلوم ينبغي ألا يكون مفيدًا فحسب، بل ملهمًا أيضًا.',
        "Our intention is to turn lab slides into an engaging journey for everyone. From identifying cells and tissues to exploring the hidden structures of life, BioGuide helps you see, understand and remember what's most important. Because learning science must not only be informative, it must be inspiring.",
      ),
      t(
        'ئەم ماڵپەڕە لە ئێستادا لە هەنگاوی سەرەتادایە، لە داهاتوودا کاری زیاتری لەسەر دەکرێت و پەرەی زیاتری پێ دەدرێت لە لایەن تیمەکەمان.',
        'هذا الموقع في خطوته الأولى حاليًا، وسيعمل فريقنا على تطويره أكثر في المستقبل.',
        'This website is currently in its initial step. In the future more work will be done on it, and our team will develop it further.',
      ),
    ],
  },
  content: {
    title: t('ناوەڕۆک', 'المحتوى', 'Content'),
    items: {
      histology: t('خوێندنەوەی پێکهاتە وردبینییەکانی جەستە', 'قراءة التراكيب المجهرية للجسم', 'Reading the microscopic structures of the body'),
      embryology: t('پرۆسەی گەشەکردنی زیندەوەران', 'عملية نمو الكائنات الحية', 'The process by which organisms develop'),
      'plant-anatomy': t('پێکهاتەی ناوەکیی ڕووەکەکان', 'التركيب الداخلي للنباتات', 'The inner structure of plants'),
      parasitology: t('زانستی مشەخۆرەکان', 'علم الطفيليات', 'The science of parasites'),
      hematology: t('زانستی خوێن و پێکهاتەکانی', 'علم الدم ومكوّناته', 'The science of blood and its components'),
      microbiology: t('زانستی وردە زیندەوەران', 'علم الكائنات الدقيقة', 'The science of microorganisms'),
      entomology: t('زانستی مێرووەکان', 'علم الحشرات', 'The science of insects'),
      'algae-studies': t('زانستی قەوزەکان', 'علم الطحالب', 'The science of algae'),
      fungi: t('زانستی کەڕووەکان', 'علم الفطريات', 'The science of fungi'),
      immunology: t('زانستی سیستمی بەرگری و بەرهەڵستکاریی جەستە', 'علم الجهاز المناعي ودفاعات الجسم', 'The science of the immune system and the defences of the body'),
    },
  },
  objectives: {
    title: t('ئامانجەکان', 'الأهداف', 'Objectives'),
    groups: [
      {
        title: t('تاقیگەیی', 'مختبرية', 'In the laboratory'),
        lines: [
          t('سادەکردنی سلایدەکانی تاقیگە بۆ تێگەیشتنی ئاسان', 'تبسيط شرائح المختبر ليسهل فهمها', 'Making laboratory slides simple to understand'),
          t('ڕوونکردنەوەی گرنگی و مانای هەر سلایدێک', 'توضيح أهمية كل شريحة ومعناها', 'Explaining the importance and meaning of every slide'),
          t('بەستنەوەی تیۆری لەگەڵ کاری پراکتیکی', 'ربط النظري بالعمل التطبيقي', 'Connecting theory with practical work'),
        ],
      },
      {
        title: t('پەروەردەیی', 'تعليمية', 'In education'),
        lines: [
          t('دابینکردنی سەرچاوەیەکی متمانەپێکراو', 'توفير مصدر موثوق', 'Providing a source that can be trusted'),
          t('دروستکردنی ژینگەیەکی فێربوونی ئۆنلاینی دۆستانە', 'إنشاء بيئة تعلّم ودودة على الإنترنت', 'Building a friendly place to learn online'),
          t('گۆڕینی زانیاریی ئاڵۆز بۆ شێوەیەکی ئاسان و سەرنجڕاکێش', 'تحويل المعلومات المعقّدة إلى شكل سهل وشيّق', 'Turning complex information into something easy and engaging'),
        ],
      },
      {
        title: t('پراکتیکی', 'تطبيقية', 'In practice'),
        lines: [
          t('باشترکردنی توانای تاقیگەیی خوێندکاران', 'تحسين مهارات الطلبة في المختبر', "Improving students' laboratory skills"),
          t('بەکارهێنانی تەکنەلۆژیای سەردەم (QR Code)', 'استخدام التقنيات الحديثة (QR Code)', 'Using modern technology (QR Code)'),
          t('پەیوەندیکردنی فێربوون لەگەڵ کارپێکردن', 'ربط التعلّم بالتطبيق', 'Joining learning with application'),
        ],
      },
    ],
  },
  references: {
    title: t('سەرچاوەکان', 'المراجع', 'References'),
    lead: t(
      'ئەم سەرچاوە گشتییانە بەکار هێنراون بۆ دروستکردنی ناوەڕۆکی ئەم ماڵپەڕە:',
      'استُخدمت هذه المراجع العامة في إعداد محتوى هذا الموقع:',
      'These general references were used to prepare the content of this website:',
    ),
    list: [
      'Bellairs, S. (2021) Plant Anatomy and Physiology. LibreTexts. (Pearson)',
      "Borror, D.J. & DeLong, D.M. (2005) Borror and DeLong's Introduction to the Study of Insects. 7th edn. Belmont, CA: Thomson Brooks/Cole.",
      'Burgess, N.R.H. & Cowan, G.O. (1993) A Colour Atlas of Medical Entomology. London: Chapman & Hall.',
      "Copenhaver, W.M., Bunge, R.P. & Bunge, M.B. (1971) Bailey's Textbook of Histology. 16th edn. Baltimore: The Williams & Wilkins Company.",
      'Cutler, D.F., Botha, C.E.J. & Stevenson, D.W. (2007) Plant Anatomy: An Applied Approach. Malden, MA: Blackwell Publishing.',
      'Gupta, I. (2023) Recent Advances in Hematology-4. New Delhi: Jaypee Brothers Medical Publishers.',
      'Kazzazi, F., Kazzazi, D. & Kazzazi, D. (2025) Embryology Explained: A Comprehensive Textbook for Medical Students & Residents. 2nd edn. London: CRC Press.',
      'Kidd, S., Halliday, C. & Ellis, D. (2023) Descriptions of Medical Fungi. 4th edn. Oxford: CAB International.',
      'Lazarus, M. & Campbell, A. (2025) Embryology: An Essential Textbook. New York: Thieme.',
      'Mahmud, R., Lim, Y.A.L. & Amir, A. (2017) Medical Parasitology: A Textbook. Cham: Springer International Publishing.',
      'Mallanagoud, G. & Sagar, V. (2021) Economic Zoology & Histology (For Graduate Students of All Indian Universities). Ballari: Gayathri Prakashana.',
      'Mehlhorn, H. (2023) Human Parasites: Diagnosis, Treatment, Prevention. Cham: Springer.',
      'Parija, S.C. & Rudramurthy, S.M. (2024) Textbook of Fungal Zoonoses and Sapronoses. Singapore: Springer.',
      'Trivedi, P.C., Pandey, S. & Bhadauria, S. (2010) Text Book of Microbiology. Jaipur: Aavishkar Publishers, Distributors.',
      'Uttarakhand Open University, Department of Botany (n.d.) Algae and Bryophytes MSCBOT-502. Haldwani: Uttarakhand Open University.',
      'Wainwright, M. & Lederberg, J. (1992) History of Microbiology, in Encyclopedia of Microbiology, Volume 2. San Diego: Academic Press.',
      'Abbas, A. K., Lichtman, A. H., & Pillai, S. (2023). Cellular and Molecular Immunology (10th ed.). Elsevier.',
      "Firestein, G. S., Budd, R. C., Gabriel, S. E., McInnes, I. B., & O'Dell, J. R. (2017). Kelley and Firestein's Textbook of Rheumatology (10th ed.). Elsevier.",
    ],
  },
  pictures: {
    title: t('سەرچاوەی وێنەکان', 'مصادر الصور', 'Picture sources'),
    text: t(
      'ئەم وێنانە لە Wikimedia Commons ـەوەن. بڕدراون، و قەبارە و ڕووناکییان ڕێکخراوە.',
      'هذه الصور من Wikimedia Commons. وقد قُصّت وضُبط حجمها وإضاءتها.',
      'These pictures come from Wikimedia Commons. They were cropped, and their size and light were adjusted.',
    ),
  },
  thanks: {
    title: t('سوپاسی تایبەت', 'شكر خاص', 'Special thanks'),
    lead: t(
      'سوپاسی تایبەت و بێ سنوورمان بۆ پاڵپشتیکاران و زانستدۆستانی ناوبراو، کە بە ڕێنمایی و پاڵپشتییەکانیان ئەم پڕۆژەیەیان کردووەتە ڕاستی. بێ یارمەتی و هاندانەکانی ئەوان، ئەم سەرچاوە گرنگە نەدەهاتە ئاراوە.',
      'شكر خاص بلا حدود لداعمينا الكرام، الذين جعلوا هذا المشروع حقيقة بإرشادهم ودعمهم. ولولا مساعدتهم وتشجيعهم لما رأى هذا المصدر المهم النور.',
      'We extend our heartfelt gratitude to our esteemed supporters, whose guidance and encouragement made this project a reality.',
    ),
    people: [
      {
        photo: 'shaahla.webp',
        name: t('پ.ی.د. شەهلا محمد عبداللە', 'أ.م.د. شهلا محمد عبدالله', 'Asst. Prof. Dr. Shahla Mohammad Abdullah'),
        role: t('بەشی زانستی تاقیگەی پزیشکی، زانکۆی ڕاپەڕین', 'قسم علوم المختبرات الطبية، جامعة رابرين', 'MLS Dept., University of Raparin'),
      },
      {
        photo: 'asmaa.webp',
        name: t('د. ئەسما سید احمد', 'د. أسماء سيد أحمد', 'Dr. Asmaa Sayd Ahmed'),
        role: t('سەرۆکی بەشی بایۆلۆجی، زانکۆی ڕاپەڕین', 'رئاسة قسم علوم الحياة، جامعة رابرين', 'Head of Biology Dept., University of Raparin'),
      },
    ],
    quote: t(
      'زانست هاوبەشە مرۆڤایەتییەکەیە، بەبێ سنوور و نەتەوە',
      'العلم تراث الإنسانية المشترك، بلا حدود ولا جنسية',
      "Science is humanity's shared heritage, without borders or nationality",
    ),
  },
  team: {
    title: t('تیمی BioNova', 'فريق BioNova', 'The BioNova team'),
    lines: [
      t(
        'ئێمە وەکو تیمی BioNova خوێندکاری بەشی زانستی بایۆلۆجین کە یەک خەونی گەورەمان هەیە، بریتییە لەوەی کە جیهانی وردبینی بۆ هەمووان زیندوو بکەینەوە. ئێمە ڕێبەری بایۆلۆجیمان وەک سەرچاوەیەک دروست کرد کە تێیدا سلایدەکانی تاقیگە و نموونەکان ڕوون و ڕێکخراو و ئاسان بن بۆ تێگەیشتن.',
        'نحن فريق BioNova، طلبة علوم الحياة يجمعنا حلم كبير واحد: أن نجعل عالم المجهر حيًّا للجميع. أنشأنا BioGuide مصدرًا تكون فيه شرائح المختبر وعيّناته واضحة ومنظّمة وسهلة الفهم.',
        'We are the BioNova team, biological science students who share one big dream: to make the world of microscopy alive for everyone. We created BioGuide as a resource where lab slides and specimens are clear, organized, and easy to understand.',
      ),
      t(
        'دیدگاکەمان بریتییە لەوەی جوانییە ئاڵۆزەکانی بایۆلۆجی بکەینە ڕێبەرێک کە ئیلهامبەخش بێت بۆ فێربوون، یارمەتی خوێندکاران و مامۆستایان و توێژەران بدات لە هەموو شوێنێک.',
        'رؤيتنا أن نحوّل جمال علم الأحياء المعقّد إلى دليل ملهم للتعلّم، يعين الطلبة والمدرّسين والباحثين في كل مكان.',
        'Our vision is to turn the complex beauty of biology into an inspiring guide for learning, helping students, teachers and researchers everywhere.',
      ),
    ],
    verse: 'وَقُلْ رَبِّ زِدْنِي عِلْمًا',
    closing: t(
      'لە کۆتاییدا هیچ دروستکراوێک بێ هەڵە نییە',
      'وفي الختام، لا عمل يخلو من الخطأ',
      'In the end, nothing that is made is without error',
    ),
    people: [
      { name: t('ژیاو یوسف حسێن', 'ژیاو یوسف حسێن', 'Zhyaw Yusf Husen'), role: t('خوێندکاری بایۆلۆجی', 'من طلبة علوم الحياة', 'Biology Student') },
      { name: t('نیار قادر ڕەسوڵ', 'نیار قادر ڕەسوڵ', 'Nyar Qadr Rasul'), role: t('خوێندکاری بایۆلۆجی', 'من طلبة علوم الحياة', 'Biology Student') },
      { name: t('بەهرە عەباس ئیبراهیم', 'بەهرە عەباس ئیبراهیم', 'Bahra Abbas Ibrahim'), role: t('دەرچووی بایۆلۆجی', 'من خريجي علوم الحياة', 'Biology Graduate') },
      {
        name: t('محمود خدر فقێ ڕەسوڵ', 'محمود خدر فقێ ڕەسوڵ', 'Mahmood Khdir Faqe Rasul'),
        role: t('خوێندکاری بایۆلۆجی، گەشەپێدەری وێب سایت', 'من طلبة علوم الحياة، تطوير الموقع', 'Biology Student, Website Developer'),
      },
    ],
  },
}
