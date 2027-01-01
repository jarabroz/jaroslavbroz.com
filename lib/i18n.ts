import type { Metadata } from "next";

export const locales = ["en", "cs", "de"] as const;
export type Locale = (typeof locales)[number];

export const SITE = "https://jaroslavbroz.com";
export const LINKEDIN = "https://www.linkedin.com/in/jaroslav-broz";
export const GITHUB = "https://github.com/jarabroz";
export const LINKTREE = "https://linktr.ee/jara.broz";
export const NEWSLETTER =
  "https://www.linkedin.com/newsletters/the-bro%C5%BE-code-7425515013760598016/";

export const homeOf = (l: Locale) => (l === "en" ? "/" : `/${l}/`);
export const pathOf = (l: Locale, p = "") => `${homeOf(l)}${p}`;

const ogLocale: Record<Locale, string> = { en: "en_US", cs: "cs_CZ", de: "de_DE" };

export function languageAlternates(p = "") {
  return {
    en: pathOf("en", p),
    cs: pathOf("cs", p),
    de: pathOf("de", p),
    "x-default": pathOf("en", p),
  };
}

export function baseMetadata(l: Locale): Metadata {
  const t = dict[l];
  return {
    metadataBase: new URL(SITE),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: pathOf(l), languages: languageAlternates() },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: `${SITE}${pathOf(l)}`,
      siteName: "Jaroslav Brož",
      type: "website",
      locale: ogLocale[l],
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "Jaroslav Brož, Head of Technology at Dlubal Software, AI for structural engineering",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: ["/og.png"],
    },
  };
}

export function subpageMetadata(
  l: Locale,
  p: string,
  title: string,
  description: string,
  image = "/og.png",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pathOf(l, p), languages: languageAlternates(p) },
    openGraph: {
      title,
      description,
      url: `${SITE}${pathOf(l, p)}`,
      siteName: "Jaroslav Brož",
      type: "website",
      locale: ogLocale[l],
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

type Counts = { total: number; conf: number; web: number; pod: number };

const en = {
  htmlLang: "en",
  meta: {
    title: "Jaroslav Brož | Head of Technology, AI for Structural Engineering",
    description:
      "Head of Technology at Dlubal Software. Almost 20 years between structural engineering and software, now making AI trustworthy enough for engineering.",
  },
  nav: [
    ["About", "#about"],
    ["Areas of Practice", "#work"],
    ["Dlubal", "#dlubal"],
    ["Awards", "#awards"],
    ["AI in Engineering", "#ai"],
    ["Speaking", "#speaking"],
    ["Insights", "#writing"],
    ["Career", "#career"],
  ] as [string, string][],
  letsTalk: "Let's talk",
  hero: {
    badge: "Head of Technology · AI for engineering",
    h1: ["Making AI", "trustworthy enough", "for engineering."],
    text: "Where mistakes are measured in steel and concrete. I spent almost 20 years between structural engineering and software, and now I help build the AI that sits in between.",
    view: "View my work →",
    invite: "Invite me to speak",
    currently: "Currently",
    role: "Head of Technology",
    place: "Dlubal Software · Prague",
  },
  stats: [
    ["20 yrs", "between engineering and software"],
    ["2024", "Innovation of the Year, AI integration"],
    ["18", "talks and appearances since 2022"],
    ["PhD", "structural mechanics, ČVUT"],
  ] as [string, string][],
  about: {
    eyebrow: "About",
    title:
      "Numerical methods were the first time computers changed structural engineering. AI is the second.",
    p1: "I started in structural mechanics: teaching and PhD research in numerical methods at ČVUT Prague. Then ten years at SCIA (Nemetschek Group), from software engineer to product manager to building its API/SDK team.",
    p2: "Since 2021 I have been at Dlubal Software, the makers of RFEM, RSTAB and RWIND. First I built the developer platform, now I lead technology.",
    p3: "I am still hands-on. I prototype, design infrastructure and write code myself, because you cannot lead AI in engineering from slides alone.",
    quote:
      "The question that drives me: how do we make AI trustworthy enough for engineering?",
  },
  work: {
    eyebrow: "Areas of practice",
    title: "From verified knowledge to working assistants",
    intro: "My work sits where structural engineering knowledge meets software and AI.",
    items: [
      {
        icon: "◈",
        title: "Trustworthy AI Assistants",
        text: "LLM assistants that help engineers create and check RFEM 6 models through conversation, grounded in Eurocode standards instead of guesses.",
      },
      {
        icon: "◎",
        title: "Verified Knowledge Systems",
        text: "Knowledge graphs combined with vector search, so AI answers come from verified engineering sources and can be traced back to them.",
      },
      {
        icon: "⌘",
        title: "APIs and Automation",
        text: "Python, C# and JavaScript APIs, cloud calculation and the Grasshopper link, built so engineers can automate and design parametrically.",
      },
    ],
  },
  dlubal: {
    eyebrow: "Dlubal Software",
    title: "Leading technology behind web, AI and external solutions at Dlubal",
    intro: "Since 2021 at Dlubal, first building the developer platform, now Head of Technology. I lead the team behind our external solutions and oversee the teams focused on internal development.",
    items: [
      ["External solutions", "Products for engineers beyond the desktop programs: Dlubal CALC, Dlubal Academy and Dlubal GEO.", undefined],
      ["Web applications", "Web applications for engineers, including the Geo-Zone Tool: an interactive map of snow, wind, earthquake and tornado load zones by location, based on international building standards.", "https://geo-zone-tool.dlubal.com/en"],
      ["AI and proofs of concept", "Dlubal CALC and MCP servers that connect AI assistants to RFEM 6, grounded in standards and verified knowledge. Plus fast proofs of concept that test new ideas with real engineers.", "https://calc.dlubal.com"],
      ["Internal development", "Oversight of the teams focused on internal development: the platform, infrastructure and tooling behind the products.", undefined],
    ] as [string, string, string?][],
  },
  awards: {
    eyebrow: "Recognition",
    title: "AI work at Dlubal, recognised two years running",
    intro:
      "Both awards went to Dlubal Software at the Construction Computing Awards, for AI products my teams build.",
    items: [
      {
        year: "2026",
        rank: "Runner-up",
        category: "AI Implementation of the Year",
        text: "Dlubal CALC, the AI workspace for structural engineers. Construction Computing Awards 2026.",
        label: "About Dlubal CALC",
        href: "https://www.dlubal.com/en/support-and-learning/learning/videos/005925",
      },
      {
        year: "2024",
        rank: "Winner",
        category: "Innovation of the Year",
        text: "Mia, the AI assistant for structural analysis. Construction Computing Awards 2024.",
        label: "Dlubal announcement",
        href: "https://www.dlubal.com/en/news-and-events/news/current-news/043261",
      },
    ],
  },
  ai: {
    eyebrow: "AI in engineering",
    title: "No hype, just implementation.",
    items: [
      {
        label: "Principle",
        title: "Engineering is where AI must be right.",
        text: "In most fields a wrong answer is an annoyance. In structural engineering mistakes are measured in steel and concrete. That is why I focus on grounding LLMs in standards and verified knowledge.",
      },
      {
        label: "Approach",
        title: "Hands-on, not from slides.",
        text: "I prototype, design infrastructure and write code myself. You cannot lead AI in engineering from slides alone, and engineers can tell the difference.",
      },
      {
        label: "Belief",
        title: "Computing reshapes engineering twice.",
        text: "Numerical methods were the first time computers changed structural engineering. AI is the second, and I am helping build it.",
      },
    ],
  },
  stack: {
    eyebrow: "My tech stack",
    title: "The tools I build with every day",
    groups: {
      ai: "AI",
      structural: "Structural and parametric",
      code: "Code and web",
      apis: "APIs",
      ops: "Delivery and operations",
    } as Record<string, string>,
  },
  speaking: {
    eyebrow: "Speaking",
    title: "Talks and appearances",
    intro: (c: Counts) =>
      `${c.total} appearances since 2022: ${c.conf} conference talks, ${c.web} webinars and ${c.pod} podcast${c.pod === 1 ? "" : "s"}. Invite me to your conference, university or meetup.`,
    topicsLabel: "Topics I speak about",
    topics: [
      "From numerical methods to AI: how computing keeps reshaping structural engineering",
      "Trustworthy AI for engineers: grounding LLMs in standards and verified knowledge",
      "Automating structural workflows with APIs, Python and Grasshopper",
    ],
    kindLabels: { Conference: "Conference", Webinar: "Webinar", Podcast: "Podcast" } as Record<string, string>,
    with: "with",
    kit: "Speaker kit: bio, photo and talk abstracts →",
    labels: {} as Record<string, string>,
    places: {} as Record<string, string>,
  },
  writing: {
    eyebrow: "Newsletter and insights",
    title: "The Brož Code",
    intro: "My newsletter on code, APIs, structural analysis and AI in engineering.",
    subscribe: "Subscribe on LinkedIn",
    subscribeNote: "Free. New issues arrive in your LinkedIn feed and inbox.",
    all: "All insights →",
    note: "",
  },
  career: {
    eyebrow: "Career",
    title: "From the lecture hall to the AI lab",
    items: [
      {
        years: "2024 – now",
        role: "Head of Technology",
        org: "Dlubal Software",
        text: "Leading the team behind our external solutions, such as Dlubal CALC, Dlubal Academy and Dlubal GEO, and overseeing the teams focused on internal development. Led the team behind Innovation of the Year 2024 for AI integration in structural software.",
      },
      {
        years: "2021 – 2024",
        role: "Scrum Master, Software Analyst",
        org: "Dlubal Software",
        text: "Led the tribe behind the developer platform: WebService API, Dev Docs, cloud calculation, Grasshopper link and BIM interfaces.",
      },
      {
        years: "2011 – 2021",
        role: "Software Engineer to Product Manager to Team Leader",
        org: "SCIA (Nemetschek Group)",
        text: "From concrete design modules in SCIA Engineer to product strategy, and finally building the API/SDK team.",
      },
      {
        years: "2001 – 2011",
        role: "MSc and PhD, Structural Mechanics",
        org: "Czech Technical University in Prague",
        text: "Taught and researched numerical methods (FETI, DP-FETI), including research stays at the University of Edinburgh (EPCC).",
      },
    ],
  },
  contact: {
    eyebrow: "Let's work together",
    title: "Building something at the intersection of engineering and AI?",
    text: "Speaking invitations, collaboration on trustworthy AI for engineering and API questions are all welcome.",
    rows: {
      email: "Email",
      speaking: "Speaking invitations",
      linkedin: "Also on LinkedIn",
      linkedinValue: "Message me on LinkedIn",
      code: "Code",
      more: "More links",
    },
  },
  footer: "Views are my own.",
  privacy: "Privacy-friendly analytics, no cookies.",
  kit: {
    metaTitle: "Speaker kit | Jaroslav Brož",
    metaDescription:
      "Bio, photo, talk topics and booking details for conference organisers, universities and meetup hosts.",
    eyebrow: "Speaker kit",
    title: "Everything an organiser needs",
    intro:
      "Copy the bio, download the photo and pick a topic. If something is missing, write to speaking@jaroslavbroz.com.",
    shortBio: "Short bio",
    shortBioText:
      "Jaroslav Brož is Head of Technology at Dlubal Software, the maker of RFEM, RSTAB and RWIND. After almost 20 years between structural engineering and software, he works on making AI trustworthy enough for engineering: assistants and MCP integrations for RFEM 6, verified knowledge systems and developer APIs.",
    longBio: "Full bio",
    longBioText: [
      "Jaroslav Brož (Ing. Jaroslav Brož, Ph.D.) is Head of Technology at Dlubal Software, where he leads the team behind external solutions such as Dlubal CALC, Dlubal Academy and Dlubal GEO and oversees the teams focused on internal development. His team's AI work received the Innovation of the Year award at the Construction Computing Awards 2024, and Dlubal CALC was runner-up for AI Implementation of the Year in 2026.",
      "He studied structural mechanics at the Czech Technical University in Prague, taught and researched numerical methods there (MSc and PhD), and spent ten years at SCIA (Nemetschek Group) as software engineer, product manager and team leader of the API/SDK team. Since 2021 he has been at Dlubal, first building the developer platform (WebService API, Dev Docs, cloud calculation, Grasshopper link), now leading technology.",
      "He is still hands-on: prototyping, designing infrastructure and writing code. He writes The Brož Code newsletter and speaks at conferences, universities and webinars in English, Czech and German.",
    ],
    topicsTitle: "Talk topics",
    topics: [
      {
        title: "From numerical methods to AI: how computing keeps reshaping structural engineering",
        text: "Numerical methods were the first time computers changed structural engineering, and AI is the second. A look at what carries over, what does not, and what engineers should expect next.",
      },
      {
        title: "Trustworthy AI for engineers: grounding LLMs in standards and verified knowledge",
        text: "Why a wrong answer costs more in engineering, and how knowledge graphs, vector search and standards-based grounding make AI answers traceable.",
      },
      {
        title: "Automating structural workflows with APIs, Python and Grasshopper",
        text: "Practical ways to script RFEM 6, connect it to parametric tools and AI assistants, and turn repetitive modelling into reusable workflows.",
      },
    ],
    detailsTitle: "Formats and details",
    details: [
      ["Audiences", "Conferences, universities, company events, meetups, webinars and podcasts"],
      ["Formats", "Talk with live demo, keynote, panel, workshop"],
      ["Languages", "English, Czech, German"],
      ["Based in", "Prague, travelling in Europe; online is fine"],
    ] as [string, string][],
    downloadsTitle: "Photo and links",
    photo: "Download photo (JPG)",
    photoNote: "Please credit: Jaroslav Brož.",
    recent: "See recent talks →",
    book: "Book a talk",
    bookText: "Tell me the event, date, audience and format.",
    back: "← Back to home",
  },
};

export type Dict = typeof en;

const cs: Dict = {
  htmlLang: "cs",
  meta: {
    title: "Jaroslav Brož | Head of Technology, AI pro statiku a inženýrství",
    description:
      "Head of Technology ve společnosti Dlubal Software. Téměř 20 let mezi statikou a softwarem, dnes pracuji na tom, aby umělá inteligence byla pro inženýrství dostatečně důvěryhodná.",
  },
  nav: [
    ["O mně", "#about"],
    ["Oblasti práce", "#work"],
    ["Dlubal", "#dlubal"],
    ["Ocenění", "#awards"],
    ["AI v inženýrství", "#ai"],
    ["Přednášky", "#speaking"],
    ["Články", "#writing"],
    ["Kariéra", "#career"],
  ],
  letsTalk: "Ozvěte se",
  hero: {
    badge: "Head of Technology · AI pro inženýrství",
    h1: ["Umělá inteligence,", "které lze v inženýrství", "skutečně věřit."],
    text: "Tam, kde se chyby měří v oceli a betonu. Téměř 20 let jsem strávil mezi statikou a softwarem a dnes pomáhám stavět AI, která stojí mezi nimi.",
    view: "Moje práce →",
    invite: "Pozvěte mě přednášet",
    currently: "Aktuálně",
    role: "Head of Technology",
    place: "Dlubal Software · Praha",
  },
  stats: [
    ["20 let", "mezi statikou a softwarem"],
    ["2024", "Inovace roku, integrace AI"],
    ["18", "vystoupení od roku 2022"],
    ["PhD", "stavební mechanika, ČVUT"],
  ],
  about: {
    eyebrow: "O mně",
    title:
      "Numerické metody byly prvním, čím počítače proměnily statiku. Umělá inteligence je druhým.",
    p1: "Začínal jsem ve stavební mechanice: výuka a doktorský výzkum numerických metod na ČVUT v Praze. Pak deset let ve SCIA (Nemetschek Group), od softwarového inženýra přes produktového manažera až po budování týmu API/SDK.",
    p2: "Od roku 2021 jsem v Dlubal Software, tvůrci programů RFEM, RSTAB a RWIND. Nejdřív jsem budoval vývojářskou platformu, dnes vedu technologie.",
    p3: "Pořád se věnuji praktické práci. Prototypuji, navrhuji infrastrukturu a píšu kód sám, protože AI v inženýrství nelze vést jen z prezentací.",
    quote:
      "Otázka, která mě žene: jak udělat AI dostatečně důvěryhodnou pro inženýrství?",
  },
  work: {
    eyebrow: "Oblasti práce",
    title: "Od ověřených znalostí k fungujícím asistentům",
    intro:
      "Moje práce leží tam, kde se potkává inženýrská znalost statiky se softwarem a AI.",
    items: [
      {
        icon: "◈",
        title: "Důvěryhodní AI asistenti",
        text: "LLM asistenti, kteří inženýrům pomáhají v konverzaci vytvářet a kontrolovat modely v RFEM 6. Opírají se o normy Eurokódů, ne o odhady.",
      },
      {
        icon: "◎",
        title: "Systémy ověřených znalostí",
        text: "Znalostní grafy spojené s vektorovým vyhledáváním, aby odpovědi AI vycházely z ověřených inženýrských zdrojů a daly se k nim dohledat.",
      },
      {
        icon: "⌘",
        title: "API a automatizace",
        text: "API pro Python, C# a JavaScript, cloudový výpočet a propojení s Grasshopperem, aby mohli inženýři automatizovat a navrhovat parametricky.",
      },
    ],
  },
  dlubal: {
    eyebrow: "Dlubal Software",
    title: "Vedu technologie za webem, AI a externími řešeními v Dlubalu",
    intro: "Od roku 2021 v Dlubalu: nejdřív jsem budoval vývojářskou platformu, dnes jsem Head of Technology. Vedu tým za našimi externími řešeními a dohlížím na týmy zaměřené na interní vývoj.",
    items: [
      ["Externí řešení", "Produkty pro inženýry nad rámec desktopových programů: Dlubal CALC, Dlubal Academy a Dlubal GEO.", undefined],
      ["Webové aplikace", "Webové aplikace pro inženýry, včetně Geo-Zone Tool: interaktivní mapy zatížení sněhem, větrem, zemětřesením a tornády podle lokality, podle mezinárodních norem.", "https://geo-zone-tool.dlubal.com/en"],
      ["AI a proof of concept", "Dlubal CALC a servery MCP, které propojují AI asistenty s RFEM 6, ukotvené v normách a ověřených znalostech. Plus rychlé proof of concept, které ověřují nové nápady s reálnými inženýry.", "https://calc.dlubal.com"],
      ["Interní vývoj", "Dohled nad týmy zaměřenými na interní vývoj: platforma, infrastruktura a nástroje, na kterých produkty stojí.", undefined],
    ],
  },
  awards: {
    eyebrow: "Ocenění",
    title: "AI v Dlubalu oceněná dva roky po sobě",
    intro:
      "Obě ocenění získal Dlubal Software na Construction Computing Awards, za AI produkty, které stavějí moje týmy.",
    items: [
      {
        year: "2026",
        rank: "2. místo",
        category: "Implementace AI roku",
        text: "Dlubal CALC, AI prostředí pro statiky. Construction Computing Awards 2026.",
        label: "O Dlubal CALC",
        href: "https://www.dlubal.com/cs/podpora-a-skoleni/skoleni/videa/005925",
      },
      {
        year: "2024",
        rank: "Vítěz",
        category: "Inovace roku",
        text: "Mia, AI asistent pro statickou analýzu. Construction Computing Awards 2024.",
        label: "Oznámení od Dlubalu",
        href: "https://www.dlubal.com/en/news-and-events/news/current-news/043261",
      },
    ],
  },
  ai: {
    eyebrow: "AI v inženýrství",
    title: "Žádný humbuk, jen implementace.",
    items: [
      {
        label: "Princip",
        title: "Inženýrství je místo, kde musí mít AI pravdu.",
        text: "Ve většině oborů je špatná odpověď jen nepříjemnost. Ve statice se chyby měří v oceli a betonu. Proto se soustředím na ukotvení LLM v normách a ověřených znalostech.",
      },
      {
        label: "Přístup",
        title: "Prakticky, ne z prezentací.",
        text: "Prototypuji, navrhuji infrastrukturu a píšu kód sám. AI v inženýrství se nedá vést jen z prezentací a inženýři ten rozdíl poznají.",
      },
      {
        label: "Přesvědčení",
        title: "Počítače mění inženýrství podruhé.",
        text: "Numerické metody byly prvním, čím počítače proměnily statiku. AI je druhým, a já ji pomáhám budovat.",
      },
    ],
  },
  stack: {
    eyebrow: "Můj technologický stack",
    title: "Nástroje, se kterými každý den tvořím",
    groups: {
      ai: "AI",
      structural: "Statika a parametrika",
      code: "Kód a web",
      apis: "API",
      ops: "Doručování a provoz",
    },
  },
  speaking: {
    eyebrow: "Přednášky",
    title: "Vystoupení a přednášky",
    intro: (c) =>
      `Od roku 2022 celkem ${c.total} vystoupení. Konference: ${c.conf}, webináře: ${c.web}, podcasty: ${c.pod}. Pozvěte mě na svou konferenci, univerzitu nebo setkání.`,
    topicsLabel: "Témata, o kterých mluvím",
    topics: [
      "Od numerických metod k AI: jak počítače stále proměňují statiku",
      "Důvěryhodná AI pro inženýry: ukotvení LLM v normách a ověřených znalostech",
      "Automatizace statických workflow pomocí API, Pythonu a Grasshopperu",
    ],
    kindLabels: { Conference: "Konference", Webinar: "Webinář", Podcast: "Podcast" },
    with: "s",
    kit: "Balíček pro pořadatele: bio, fotka a anotace přednášek →",
    labels: {
      Recording: "Záznam",
      Proceedings: "Sborník",
      "Dlubal news": "Novinky Dlubal",
      Slides: "Prezentace",
      Programme: "Program",
      "Dlubal recap": "Shrnutí od Dlubalu",
      "16 min, in German": "16 min, německy",
    },
    places: { Prague: "Praha" },
  },
  writing: {
    eyebrow: "Newsletter a články",
    title: "The Brož Code",
    intro:
      "Můj newsletter o kódu, API, statické analýze a AI v inženýrství. Články jsou anglicky.",
    subscribe: "Odebírat na LinkedInu",
    subscribeNote: "Zdarma. Nová čísla dorazí do vašeho feedu na LinkedInu i do e-mailu.",
    all: "Všechny články →",
    note: "",
  },
  career: {
    eyebrow: "Kariéra",
    title: "Od posluchárny do AI laboratoře",
    items: [
      {
        years: "2024 – dosud",
        role: "Head of Technology",
        org: "Dlubal Software",
        text: "Vedu tým za našimi externími řešeními, jako jsou Dlubal CALC, Dlubal Academy a Dlubal GEO, a dohlížím na týmy zaměřené na interní vývoj. Vedl jsem tým za oceněním Inovace roku 2024 za integraci AI do statického softwaru.",
      },
      {
        years: "2021 – 2024",
        role: "Scrum Master, softwarový analytik",
        org: "Dlubal Software",
        text: "Vedl jsem tribe za vývojářskou platformou: WebService API, Dev Docs, cloudový výpočet, propojení s Grasshopperem a rozhraní BIM.",
      },
      {
        years: "2011 – 2021",
        role: "Softwarový inženýr, produktový manažer, vedoucí týmu",
        org: "SCIA (Nemetschek Group)",
        text: "Od návrhových modulů pro beton ve SCIA Engineer přes produktovou strategii až po vybudování týmu API/SDK.",
      },
      {
        years: "2001 – 2011",
        role: "Ing. a Ph.D., stavební mechanika",
        org: "České vysoké učení technické v Praze",
        text: "Výuka a výzkum numerických metod (FETI, DP-FETI), včetně výzkumných pobytů na University of Edinburgh (EPCC).",
      },
    ],
  },
  contact: {
    eyebrow: "Pojďme spolupracovat",
    title: "Budujete něco na průsečíku inženýrství a AI?",
    text: "Pozvání k přednášce, spolupráce na důvěryhodné AI pro inženýrství i dotazy k API jsou vítány.",
    rows: {
      email: "E-mail",
      speaking: "Pozvání k přednášce",
      linkedin: "Také na LinkedInu",
      linkedinValue: "Napište mi na LinkedIn",
      code: "Kód",
      more: "Další odkazy",
    },
  },
  footer: "Názory jsou moje vlastní.",
  privacy: "Analytika šetrná k soukromí, žádné cookies.",
  kit: {
    metaTitle: "Balíček pro pořadatele | Jaroslav Brož",
    metaDescription:
      "Bio, fotografie, témata přednášek a podmínky pro pořadatele konferencí, univerzity a setkání.",
    eyebrow: "Speaker kit",
    title: "Vše, co pořadatel potřebuje",
    intro:
      "Zkopírujte si bio, stáhněte fotku a vyberte téma. Pokud něco chybí, napište na speaking@jaroslavbroz.com.",
    shortBio: "Krátké bio",
    shortBioText:
      "Jaroslav Brož je Head of Technology ve společnosti Dlubal Software, tvůrci programů RFEM, RSTAB a RWIND. Po téměř 20 letech mezi statikou a softwarem pracuje na tom, aby AI byla pro inženýrství dostatečně důvěryhodná: asistenti a integrace MCP pro RFEM 6, systémy ověřených znalostí a vývojářská API.",
    longBio: "Celé bio",
    longBioText: [
      "Jaroslav Brož (Ing. Jaroslav Brož, Ph.D.) je Head of Technology ve společnosti Dlubal Software, kde vede tým za externími řešeními, jako jsou Dlubal CALC, Dlubal Academy a Dlubal GEO, a dohlíží na týmy zaměřené na interní vývoj. Práce jeho týmu na AI získala cenu Inovace roku na Construction Computing Awards 2024 a Dlubal CALC obsadil v roce 2026 druhé místo v kategorii Implementace AI roku.",
      "Studoval stavební mechaniku na ČVUT v Praze, kde také učil a zkoumal numerické metody (Ing. a Ph.D.), a deset let působil ve SCIA (Nemetschek Group) jako softwarový inženýr, produktový manažer a vedoucí týmu API/SDK. Od roku 2021 je v Dlubalu, nejdřív budoval vývojářskou platformu (WebService API, Dev Docs, cloudový výpočet, propojení s Grasshopperem), dnes vede technologie.",
      "Stále se věnuje praktické práci: prototypuje, navrhuje infrastrukturu a píše kód. Píše newsletter The Brož Code a vystupuje na konferencích, univerzitách a webinářích v angličtině, češtině a němčině.",
    ],
    topicsTitle: "Témata přednášek",
    topics: [
      {
        title: "Od numerických metod k AI: jak počítače stále proměňují statiku",
        text: "Numerické metody byly prvním, čím počítače proměnily statiku, a AI je druhým. Co zůstává stejné, co ne a co mohou inženýři čekat dál.",
      },
      {
        title: "Důvěryhodná AI pro inženýry: ukotvení LLM v normách a ověřených znalostech",
        text: "Proč stojí špatná odpověď v inženýrství víc a jak znalostní grafy, vektorové vyhledávání a ukotvení v normách dělají odpovědi AI dohledatelné.",
      },
      {
        title: "Automatizace statických workflow pomocí API, Pythonu a Grasshopperu",
        text: "Praktické způsoby, jak skriptovat RFEM 6, propojit ho s parametrickými nástroji a AI asistenty a změnit opakované modelování na znovupoužitelné postupy.",
      },
    ],
    detailsTitle: "Formáty a podrobnosti",
    details: [
      ["Publikum", "Konference, univerzity, firemní akce, setkání, webináře a podcasty"],
      ["Formáty", "Přednáška s živou ukázkou, keynote, panel, workshop"],
      ["Jazyky", "Angličtina, čeština, němčina"],
      ["Působiště", "Praha, cesty po Evropě; online je v pořádku"],
    ],
    downloadsTitle: "Fotografie a odkazy",
    photo: "Stáhnout fotografii (JPG)",
    photoNote: "Prosím uveďte autora: Jaroslav Brož.",
    recent: "Poslední přednášky →",
    book: "Objednat přednášku",
    bookText: "Napište mi akci, termín, publikum a formát.",
    back: "← Zpět na úvod",
  },
};

const de: Dict = {
  htmlLang: "de",
  meta: {
    title: "Jaroslav Brož | Head of Technology, KI für den Tragwerksbau",
    description:
      "Head of Technology bei Dlubal Software. Fast 20 Jahre zwischen Tragwerksplanung und Software, heute daran, KI vertrauenswürdig genug für das Ingenieurwesen zu machen.",
  },
  nav: [
    ["Über mich", "#about"],
    ["Schwerpunkte", "#work"],
    ["Dlubal", "#dlubal"],
    ["Auszeichnungen", "#awards"],
    ["KI im Ingenieurwesen", "#ai"],
    ["Vorträge", "#speaking"],
    ["Artikel", "#writing"],
    ["Laufbahn", "#career"],
  ],
  letsTalk: "Kontakt",
  hero: {
    badge: "Head of Technology · KI für das Ingenieurwesen",
    h1: ["KI, der man im", "Ingenieurwesen", "vertrauen kann."],
    text: "Dort, wo Fehler in Stahl und Beton gemessen werden. Fast 20 Jahre habe ich zwischen Tragwerksplanung und Software verbracht, und heute helfe ich, die KI zu bauen, die dazwischen sitzt.",
    view: "Meine Arbeit →",
    invite: "Als Redner einladen",
    currently: "Aktuell",
    role: "Head of Technology",
    place: "Dlubal Software · Prag",
  },
  stats: [
    ["20 Jahre", "zwischen Ingenieurwesen und Software"],
    ["2024", "Innovation of the Year, KI-Integration"],
    ["18", "Vorträge und Auftritte seit 2022"],
    ["PhD", "Baumechanik, ČVUT"],
  ],
  about: {
    eyebrow: "Über mich",
    title:
      "Numerische Methoden waren das erste Mal, dass Computer das Tragwerksingenieurwesen verändert haben. KI ist das zweite Mal.",
    p1: "Ich habe in der Baumechanik begonnen: Lehre und Promotion zu numerischen Methoden an der ČVUT Prag. Danach zehn Jahre bei SCIA (Nemetschek Group), vom Softwareentwickler über den Produktmanager bis zum Aufbau des API/SDK-Teams.",
    p2: "Seit 2021 bin ich bei Dlubal Software, dem Hersteller von RFEM, RSTAB und RWIND. Zuerst habe ich die Entwicklerplattform aufgebaut, jetzt leite ich die Technologie.",
    p3: "Ich arbeite weiterhin praktisch. Ich baue Prototypen, entwerfe Infrastruktur und schreibe selbst Code, denn KI im Ingenieurwesen lässt sich nicht allein mit Folien führen.",
    quote:
      "Die Frage, die mich antreibt: Wie machen wir KI vertrauenswürdig genug für das Ingenieurwesen?",
  },
  work: {
    eyebrow: "Schwerpunkte",
    title: "Von verifiziertem Wissen zu funktionierenden Assistenten",
    intro:
      "Meine Arbeit liegt dort, wo Tragwerkswissen auf Software und KI trifft.",
    items: [
      {
        icon: "◈",
        title: "Vertrauenswürdige KI-Assistenten",
        text: "LLM-Assistenten, die Ingenieuren helfen, RFEM-6-Modelle im Gespräch zu erstellen und zu prüfen, gestützt auf Eurocode-Normen statt auf Vermutungen.",
      },
      {
        icon: "◎",
        title: "Systeme für verifiziertes Wissen",
        text: "Wissensgraphen kombiniert mit Vektorsuche, damit KI-Antworten aus verifizierten Ingenieurquellen stammen und darauf zurückführbar sind.",
      },
      {
        icon: "⌘",
        title: "APIs und Automatisierung",
        text: "APIs für Python, C# und JavaScript, Cloud-Berechnung und die Grasshopper-Anbindung, damit Ingenieure automatisieren und parametrisch entwerfen können.",
      },
    ],
  },
  dlubal: {
    eyebrow: "Dlubal Software",
    title: "Ich leite die Technologie hinter Web, KI und externen Lösungen bei Dlubal",
    intro: "Seit 2021 bei Dlubal: zuerst Aufbau der Entwicklerplattform, jetzt Head of Technology. Ich leite das Team hinter unseren externen Lösungen und verantworte die Teams mit Fokus auf interne Entwicklung.",
    items: [
      ["Externe Lösungen", "Produkte für Ingenieure jenseits der Desktop-Programme: Dlubal CALC, Dlubal Academy und Dlubal GEO.", undefined],
      ["Webanwendungen", "Webanwendungen für Ingenieure, darunter das Geo-Zone Tool: eine interaktive Karte der Schnee-, Wind-, Erdbeben- und Tornado-Lastzonen nach Standort, basierend auf internationalen Normen.", "https://geo-zone-tool.dlubal.com/en"],
      ["KI und Proofs of Concept", "Dlubal CALC und MCP-Server, die KI-Assistenten mit RFEM 6 verbinden, gestützt auf Normen und verifiziertes Wissen. Dazu schnelle Proofs of Concept, die neue Ideen mit echten Ingenieuren testen.", "https://calc.dlubal.com"],
      ["Interne Entwicklung", "Verantwortung für die Teams mit Fokus auf interne Entwicklung: die Plattform, Infrastruktur und Werkzeuge hinter den Produkten.", undefined],
    ],
  },
  awards: {
    eyebrow: "Auszeichnungen",
    title: "KI-Arbeit bei Dlubal, zwei Jahre in Folge ausgezeichnet",
    intro:
      "Beide Preise gingen bei den Construction Computing Awards an Dlubal Software, für KI-Produkte, die meine Teams entwickeln.",
    items: [
      {
        year: "2026",
        rank: "Zweiter Platz",
        category: "AI Implementation of the Year",
        text: "Dlubal CALC, der KI-Arbeitsbereich für Tragwerksplaner. Construction Computing Awards 2026.",
        label: "Über Dlubal CALC",
        href: "https://www.dlubal.com/de/support-und-schulungen/schulungen/videos/005925",
      },
      {
        year: "2024",
        rank: "Gewinner",
        category: "Innovation of the Year",
        text: "Mia, der KI-Assistent für die Tragwerksanalyse. Construction Computing Awards 2024.",
        label: "Ankündigung von Dlubal",
        href: "https://www.dlubal.com/de/news-und-termine/neuigkeiten/aktuelle-nachrichten/043261",
      },
    ],
  },
  ai: {
    eyebrow: "KI im Ingenieurwesen",
    title: "Kein Hype, nur Umsetzung.",
    items: [
      {
        label: "Prinzip",
        title: "Im Ingenieurwesen muss KI recht haben.",
        text: "In den meisten Bereichen ist eine falsche Antwort ärgerlich. Im Tragwerksbau werden Fehler in Stahl und Beton gemessen. Deshalb konzentriere ich mich darauf, LLMs in Normen und verifiziertem Wissen zu verankern.",
      },
      {
        label: "Ansatz",
        title: "Praktisch, nicht von Folien.",
        text: "Ich baue Prototypen, entwerfe Infrastruktur und schreibe selbst Code. KI im Ingenieurwesen lässt sich nicht allein mit Folien führen, und Ingenieure merken den Unterschied.",
      },
      {
        label: "Überzeugung",
        title: "Computer verändern das Ingenieurwesen zweimal.",
        text: "Numerische Methoden waren das erste Mal, dass Computer den Tragwerksbau verändert haben. KI ist das zweite Mal, und ich helfe, sie zu bauen.",
      },
    ],
  },
  stack: {
    eyebrow: "Mein Tech-Stack",
    title: "Die Werkzeuge, mit denen ich täglich baue",
    groups: {
      ai: "KI",
      structural: "Tragwerk und Parametrik",
      code: "Code und Web",
      apis: "APIs",
      ops: "Delivery und Betrieb",
    },
  },
  speaking: {
    eyebrow: "Vorträge",
    title: "Vorträge und Auftritte",
    intro: (c) =>
      `Seit 2022 insgesamt ${c.total} Auftritte. Konferenzen: ${c.conf}, Webinare: ${c.web}, Podcasts: ${c.pod}. Laden Sie mich zu Ihrer Konferenz, Universität oder Ihrem Meetup ein.`,
    topicsLabel: "Themen, über die ich spreche",
    topics: [
      "Von numerischen Methoden zur KI: wie Computing den Tragwerksbau immer wieder verändert",
      "Vertrauenswürdige KI für Ingenieure: LLMs in Normen und verifiziertem Wissen verankern",
      "Tragwerksworkflows automatisieren mit APIs, Python und Grasshopper",
    ],
    kindLabels: { Conference: "Konferenz", Webinar: "Webinar", Podcast: "Podcast" },
    with: "mit",
    kit: "Speaker-Kit: Bio, Foto und Vortragsabstracts →",
    labels: {
      Recording: "Aufzeichnung",
      Proceedings: "Tagungsband",
      "Dlubal news": "Dlubal-News",
      Slides: "Folien",
      Programme: "Programm",
      "Dlubal recap": "Dlubal-Rückblick",
      "16 min, in German": "16 Min., auf Deutsch",
    },
    places: { Prague: "Prag" },
  },
  writing: {
    eyebrow: "Newsletter und Artikel",
    title: "The Brož Code",
    intro:
      "Mein Newsletter zu Code, APIs, Tragwerksanalyse und KI im Ingenieurwesen. Die Artikel sind auf Englisch.",
    subscribe: "Auf LinkedIn abonnieren",
    subscribeNote:
      "Kostenlos. Neue Ausgaben erscheinen in Ihrem LinkedIn-Feed und im Posteingang.",
    all: "Alle Artikel →",
    note: "",
  },
  career: {
    eyebrow: "Laufbahn",
    title: "Vom Hörsaal ins KI-Labor",
    items: [
      {
        years: "2024 – heute",
        role: "Head of Technology",
        org: "Dlubal Software",
        text: "Leitung des Teams hinter unseren externen Lösungen wie Dlubal CALC, Dlubal Academy und Dlubal GEO sowie Verantwortung für die Teams mit Fokus auf interne Entwicklung. Leitete das Team hinter Innovation of the Year 2024 für KI-Integration in Tragwerkssoftware.",
      },
      {
        years: "2021 – 2024",
        role: "Scrum Master, Software-Analyst",
        org: "Dlubal Software",
        text: "Leitete den Tribe hinter der Entwicklerplattform: WebService-API, Dev Docs, Cloud-Berechnung, Grasshopper-Anbindung und BIM-Schnittstellen.",
      },
      {
        years: "2011 – 2021",
        role: "Softwareentwickler, Produktmanager, Teamleiter",
        org: "SCIA (Nemetschek Group)",
        text: "Von Betonbemessungsmodulen in SCIA Engineer über Produktstrategie bis zum Aufbau des API/SDK-Teams.",
      },
      {
        years: "2001 – 2011",
        role: "MSc und PhD, Baumechanik",
        org: "Tschechische Technische Universität Prag",
        text: "Lehre und Forschung zu numerischen Methoden (FETI, DP-FETI), einschließlich Forschungsaufenthalten an der University of Edinburgh (EPCC).",
      },
    ],
  },
  contact: {
    eyebrow: "Lassen Sie uns zusammenarbeiten",
    title: "Bauen Sie etwas an der Schnittstelle von Ingenieurwesen und KI?",
    text: "Vortragseinladungen, Zusammenarbeit zu vertrauenswürdiger KI für das Ingenieurwesen und API-Fragen sind willkommen.",
    rows: {
      email: "E-Mail",
      speaking: "Vortragseinladungen",
      linkedin: "Auch auf LinkedIn",
      linkedinValue: "Schreiben Sie mir auf LinkedIn",
      code: "Code",
      more: "Weitere Links",
    },
  },
  footer: "Die Meinungen sind meine eigenen.",
  privacy: "Datenschutzfreundliche Analyse, keine Cookies.",
  kit: {
    metaTitle: "Speaker-Kit | Jaroslav Brož",
    metaDescription:
      "Bio, Foto, Vortragsthemen und Buchungsdetails für Konferenzveranstalter, Universitäten und Meetups.",
    eyebrow: "Speaker-Kit",
    title: "Alles, was Veranstalter brauchen",
    intro:
      "Bio kopieren, Foto herunterladen, Thema wählen. Wenn etwas fehlt, schreiben Sie an speaking@jaroslavbroz.com.",
    shortBio: "Kurzbio",
    shortBioText:
      "Jaroslav Brož ist Head of Technology bei Dlubal Software, dem Hersteller von RFEM, RSTAB und RWIND. Nach fast 20 Jahren zwischen Tragwerksplanung und Software arbeitet er daran, KI vertrauenswürdig genug für das Ingenieurwesen zu machen: Assistenten und MCP-Integrationen für RFEM 6, Systeme für verifiziertes Wissen und Entwickler-APIs.",
    longBio: "Vollständige Bio",
    longBioText: [
      "Jaroslav Brož (Ing. Jaroslav Brož, Ph.D.) ist Head of Technology bei Dlubal Software und leitet dort das Team hinter externen Lösungen wie Dlubal CALC, Dlubal Academy und Dlubal GEO und verantwortet die Teams mit Fokus auf interne Entwicklung. Die KI-Arbeit seines Teams wurde bei den Construction Computing Awards 2024 mit Innovation of the Year ausgezeichnet, und Dlubal CALC belegte 2026 den zweiten Platz bei AI Implementation of the Year.",
      "Er studierte Baumechanik an der Tschechischen Technischen Universität Prag, lehrte und forschte dort zu numerischen Methoden (MSc und PhD) und war zehn Jahre bei SCIA (Nemetschek Group) als Softwareentwickler, Produktmanager und Teamleiter des API/SDK-Teams tätig. Seit 2021 ist er bei Dlubal, zuerst im Aufbau der Entwicklerplattform (WebService-API, Dev Docs, Cloud-Berechnung, Grasshopper-Anbindung), jetzt in der Leitung der Technologie.",
      "Er arbeitet weiterhin praktisch: Prototypen, Infrastrukturentwurf und Code. Er schreibt den Newsletter The Brož Code und spricht auf Konferenzen, an Universitäten und in Webinaren auf Englisch, Tschechisch und Deutsch.",
    ],
    topicsTitle: "Vortragsthemen",
    topics: [
      {
        title: "Von numerischen Methoden zur KI: wie Computing den Tragwerksbau immer wieder verändert",
        text: "Numerische Methoden waren das erste Mal, dass Computer den Tragwerksbau verändert haben, KI ist das zweite Mal. Was bleibt, was nicht, und was Ingenieure als Nächstes erwarten sollten.",
      },
      {
        title: "Vertrauenswürdige KI für Ingenieure: LLMs in Normen und verifiziertem Wissen verankern",
        text: "Warum eine falsche Antwort im Ingenieurwesen mehr kostet und wie Wissensgraphen, Vektorsuche und Normenbezug KI-Antworten nachvollziehbar machen.",
      },
      {
        title: "Tragwerksworkflows automatisieren mit APIs, Python und Grasshopper",
        text: "Praktische Wege, RFEM 6 zu skripten, mit parametrischen Werkzeugen und KI-Assistenten zu verbinden und wiederkehrende Modellierung in wiederverwendbare Workflows zu verwandeln.",
      },
    ],
    detailsTitle: "Formate und Details",
    details: [
      ["Publikum", "Konferenzen, Universitäten, Firmenveranstaltungen, Meetups, Webinare und Podcasts"],
      ["Formate", "Vortrag mit Live-Demo, Keynote, Panel, Workshop"],
      ["Sprachen", "Englisch, Tschechisch, Deutsch"],
      ["Standort", "Prag, Reisen in Europa; online ist kein Problem"],
    ],
    downloadsTitle: "Foto und Links",
    photo: "Foto herunterladen (JPG)",
    photoNote: "Bitte nennen Sie den Urheber: Jaroslav Brož.",
    recent: "Aktuelle Vorträge →",
    book: "Vortrag anfragen",
    bookText: "Schreiben Sie mir Veranstaltung, Datum, Publikum und Format.",
    back: "← Zurück zur Startseite",
  },
};

export const dict: Record<Locale, Dict> = { en, cs, de };

const MONTHS: Record<string, number> = {
  Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
  Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12,
};

export function formatTalkDate(d: string, l: Locale): string {
  if (l === "en") return d;
  const full = d.match(/^(\d+) (\w{3}) (\d{4})$/);
  if (full) {
    const day = Number(full[1]);
    const m = MONTHS[full[2]];
    const y = full[3];
    return l === "cs"
      ? `${day}. ${m}. ${y}`
      : `${String(day).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
  }
  const mon = d.match(/^(\w{3}) (\d{4})$/);
  if (mon) {
    const m = MONTHS[mon[1]];
    return l === "cs" ? `${m}. ${mon[2]}` : `${String(m).padStart(2, "0")}.${mon[2]}`;
  }
  return d;
}

export function localizePlace(place: string, l: Locale): string {
  const map = dict[l].speaking.places;
  return Object.entries(map).reduce((s, [k, v]) => s.replace(k, v), place);
}
