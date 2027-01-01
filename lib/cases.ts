import type { Locale } from "./i18n";

export type Case = {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  what: string;
  points: string[];
  recognition?: string;
  links: [label: string, href: string][];
};

export type CaseUi = {
  homeEyebrow: string;
  homeTitle: string;
  back: string;
  eyebrow: string;
  roleLabel: string;
  whatLabel: string;
  howLabel: string;
  recognitionLabel: string;
  linksLabel: string;
  moreLabel: string;
  read: string;
  metaDescription: (c: Case) => string;
  watch: {
    eyebrow: string;
    title: string;
    intro: string;
    watch: string;
    listen: string;
    podcast: string;
    podcastText: string;
  };
};

const CALC = "https://calc.dlubal.com";
const CALC_INFO = "https://www.dlubal.com/en/products/calc/calc-overview";
const HALL =
  "https://www.linkedin.com/pulse/two-ai-paths-one-steel-hall-jaroslav-broz-kcbie/";
const NEWS_2024 =
  "https://www.dlubal.com/en/news-and-events/news/current-news/043261";
const GEO = "https://geo-zone-tool.dlubal.com/en";

const en: Case[] = [
  {
    slug: "dlubal-calc",
    name: "Dlubal CALC",
    tagline: "An AI workspace for structural engineers",
    role: "I am one of the authors of CALC, and I lead the technology behind Dlubal's web, AI and external solutions.",
    what: "Dlubal CALC is an online workspace where code questions, structural calculations and documentation come together in one dialog. The engineer states a task in natural language. Mia, Dlubal's AI assistant, guides through the inputs, asks for what is missing and delivers calculations, verifications and reports.",
    points: [
      "Traceable by design. Every answer shows its exact derivation and source, and only calculated values go into the report. The engineer keeps the final approval.",
      "Skills. Ready-made workflows for typical tasks: a code question, a member design to Eurocode, a check of an RFEM 6 model, or a special check that no add-on covers. Once a workflow works, it can be saved as a skill for the whole team.",
      "Connected to RFEM 6. Through the Dlubal Connector, CALC builds models, starts calculations and reads the results back on the engineer's own computer. A PDF structural drawing can become an RFEM 6 model, with the source of every extracted value.",
      "Open to other AI tools. The same capabilities are available to AI clients such as Claude through Dlubal's MCP server.",
      "Tested on a real job. We gave CALC and Claude with the Dlubal MCP server the same three drawing sheets of a 60 × 72 m steel hall. Both delivered a calculated RFEM 6 model with matching results.",
    ],
    recognition:
      "Runner-up, AI Implementation of the Year 2026, Construction Computing Awards.",
    links: [
      ["Open Dlubal CALC", CALC],
      ["About CALC on dlubal.com", CALC_INFO],
      ["The steel hall test", HALL],
    ],
  },
  {
    slug: "mia",
    name: "Mia",
    tagline: "Dlubal's AI assistant for structural engineering",
    role: "Mia is part of the AI portfolio whose technology I lead at Dlubal.",
    what: "Mia answers engineers' questions on the Dlubal website and directly inside RFEM, RSTAB and RSECTION. It is also the assistant inside Dlubal CALC.",
    points: [
      "Grounded in Dlubal's own knowledge. Mia is built on the knowledge of the Dlubal website, combined with a large language model.",
      "Where the work happens. Mia is available inside the programs, so a question can be asked next to the model it is about.",
      "The assistant of CALC. In Dlubal CALC, Mia takes a task in natural language, guides through the inputs and delivers calculations, verifications and reports.",
    ],
    recognition:
      "Dlubal Software won Innovation of the Year 2024 at the Construction Computing Awards, for Mia.",
    links: [
      ["The 2024 award on dlubal.com", NEWS_2024],
      ["Try Mia in Dlubal CALC", CALC],
    ],
  },
  {
    slug: "geo-zone-tool",
    name: "Geo-Zone Tool",
    tagline: "Load zones on a map, by location",
    role: "A web application from the external-solutions work I lead at Dlubal.",
    what: "The Geo-Zone Tool is an interactive map for snow, wind, earthquake and tornado load-zone characteristics by location, based on international building standards.",
    points: [
      "One map, several loads. Separate views for snow, wind and seismic loads on the same location.",
      "Many standards. Dozens of national and international standards are covered, among them the national annexes to Eurocode 1, ASCE/SEI 7, the Canadian NBC and DIN 1055-5.",
      "In the browser. Nothing to install: pick a location and a standard and read the zone.",
    ],
    links: [["Open the Geo-Zone Tool", GEO]],
  },
];

const cs: Case[] = [
  {
    slug: "dlubal-calc",
    name: "Dlubal CALC",
    tagline: "AI prostředí pro statiky",
    role: "Jsem jedním z autorů CALCu a vedu technologie za webovými, AI a externími řešeními Dlubalu.",
    what: "Dlubal CALC je online prostředí, kde se otázky k normám, statické výpočty a dokumentace spojují v jednom dialogu. Inženýr zadá úkol přirozeným jazykem. Mia, AI asistentka Dlubalu, provede vstupy, doptá se na chybějící údaje a dodá výpočty, posudky a zprávy.",
    points: [
      "Dohledatelné od základu. Každá odpověď ukazuje přesné odvození a zdroj a do zprávy se dostanou jen vypočtené hodnoty. Poslední slovo má inženýr.",
      "Skills. Hotové postupy pro typické úlohy: dotaz k normě, návrh prutu podle Eurokódu, kontrola modelu v RFEM 6 nebo speciální posudek, který nepokrývá žádný add-on. Jakmile postup funguje, lze ho uložit jako skill pro celý tým.",
      "Propojené s RFEM 6. Přes Dlubal Connector CALC vytváří modely, spouští výpočty a čte výsledky zpět na počítači inženýra. Statický výkres v PDF se může stát modelem v RFEM 6, se zdrojem každé vyčtené hodnoty.",
      "Otevřené dalším AI nástrojům. Stejné schopnosti jsou dostupné AI klientům, například Claude, přes MCP server Dlubalu.",
      "Vyzkoušené na skutečné zakázce. CALC i Claude s Dlubal MCP serverem dostaly stejné tři výkresy ocelové haly 60 × 72 m. Oba dodaly vypočtený model v RFEM 6 se shodnými výsledky.",
    ],
    recognition:
      "Druhé místo, AI Implementation of the Year 2026, Construction Computing Awards.",
    links: [
      ["Otevřít Dlubal CALC", CALC],
      ["O CALCu na dlubal.com", CALC_INFO],
      ["Test na ocelové hale", HALL],
    ],
  },
  {
    slug: "mia",
    name: "Mia",
    tagline: "AI asistentka Dlubalu pro statiku",
    role: "Mia patří do AI portfolia, jehož technologie v Dlubalu vedu.",
    what: "Mia odpovídá na dotazy inženýrů na webu Dlubalu a přímo v programech RFEM, RSTAB a RSECTION. Je také asistentkou uvnitř Dlubal CALC.",
    points: [
      "Postavená na znalostech Dlubalu. Mia vychází ze znalostí z webu Dlubalu a kombinuje je s velkým jazykovým modelem.",
      "Tam, kde se pracuje. Mia je dostupná přímo v programech, takže se lze ptát vedle modelu, ke kterému se dotaz vztahuje.",
      "Asistentka CALCu. V Dlubal CALC Mia přijme úkol přirozeným jazykem, provede vstupy a dodá výpočty, posudky a zprávy.",
    ],
    recognition:
      "Dlubal Software získal za Mii cenu Innovation of the Year 2024 na Construction Computing Awards.",
    links: [
      ["Ocenění 2024 na dlubal.com", NEWS_2024],
      ["Vyzkoušet Mii v Dlubal CALC", CALC],
    ],
  },
  {
    slug: "geo-zone-tool",
    name: "Geo-Zone Tool",
    tagline: "Zatěžovací zóny na mapě podle lokality",
    role: "Webová aplikace z práce na externích řešeních, kterou v Dlubalu vedu.",
    what: "Geo-Zone Tool je interaktivní mapa charakteristik zatěžovacích zón sněhu, větru, zemětřesení a tornád podle lokality, založená na mezinárodních normách.",
    points: [
      "Jedna mapa, více zatížení. Samostatné pohledy na sníh, vítr a seizmické zatížení pro stejnou lokalitu.",
      "Mnoho norem. Pokryty jsou desítky národních a mezinárodních norem, mimo jiné národní přílohy Eurokódu 1, ASCE/SEI 7, kanadská NBC a DIN 1055-5.",
      "V prohlížeči. Nic se neinstaluje: vyberete lokalitu a normu a přečtete zónu.",
    ],
    links: [["Otevřít Geo-Zone Tool", GEO]],
  },
];

const de: Case[] = [
  {
    slug: "dlubal-calc",
    name: "Dlubal CALC",
    tagline: "Ein KI-Arbeitsbereich für Tragwerksplaner",
    role: "Ich bin einer der Autoren von CALC und verantworte die Technologie hinter den Web-, KI- und externen Lösungen von Dlubal.",
    what: "Dlubal CALC ist ein Online-Arbeitsbereich, in dem Normfragen, statische Berechnungen und Dokumentation in einem Dialog zusammenkommen. Der Ingenieur beschreibt die Aufgabe in natürlicher Sprache. Mia, die KI-Assistentin von Dlubal, führt durch die Eingaben, fragt fehlende Angaben nach und liefert Berechnungen, Nachweise und Berichte.",
    points: [
      "Nachvollziehbar von Grund auf. Jede Antwort zeigt ihre genaue Herleitung und Quelle, und nur berechnete Werte gelangen in den Bericht. Die Freigabe bleibt beim Ingenieur.",
      "Skills. Fertige Abläufe für typische Aufgaben: eine Normfrage, die Bemessung eines Stabs nach Eurocode, die Prüfung eines RFEM-6-Modells oder ein Spezialnachweis, den kein Zusatzmodul abdeckt. Sobald ein Ablauf funktioniert, lässt er sich als Skill für das ganze Team speichern.",
      "Mit RFEM 6 verbunden. Über den Dlubal Connector erstellt CALC Modelle, startet Berechnungen und liest die Ergebnisse auf dem Rechner des Ingenieurs zurück. Aus einer PDF-Tragwerkszeichnung kann ein RFEM-6-Modell werden, mit der Quelle jedes ausgelesenen Werts.",
      "Offen für andere KI-Werkzeuge. Dieselben Fähigkeiten stehen KI-Clients wie Claude über den MCP-Server von Dlubal zur Verfügung.",
      "An einem echten Projekt erprobt. CALC und Claude mit dem Dlubal-MCP-Server erhielten dieselben drei Zeichnungsblätter einer 60 × 72 m großen Stahlhalle. Beide lieferten ein berechnetes RFEM-6-Modell mit übereinstimmenden Ergebnissen.",
    ],
    recognition:
      "Zweiter Platz, AI Implementation of the Year 2026, Construction Computing Awards.",
    links: [
      ["Dlubal CALC öffnen", CALC],
      ["Über CALC auf dlubal.com", CALC_INFO],
      ["Der Test an der Stahlhalle", HALL],
    ],
  },
  {
    slug: "mia",
    name: "Mia",
    tagline: "Die KI-Assistentin von Dlubal für die Tragwerksplanung",
    role: "Mia gehört zum KI-Portfolio, dessen Technologie ich bei Dlubal verantworte.",
    what: "Mia beantwortet Fragen von Ingenieuren auf der Dlubal-Website und direkt in RFEM, RSTAB und RSECTION. Sie ist auch die Assistentin in Dlubal CALC.",
    points: [
      "Auf Dlubal-Wissen gegründet. Mia basiert auf dem Wissen der Dlubal-Website, kombiniert mit einem großen Sprachmodell.",
      "Dort, wo gearbeitet wird. Mia steht in den Programmen zur Verfügung, sodass sich eine Frage direkt neben dem zugehörigen Modell stellen lässt.",
      "Die Assistentin von CALC. In Dlubal CALC nimmt Mia eine Aufgabe in natürlicher Sprache entgegen, führt durch die Eingaben und liefert Berechnungen, Nachweise und Berichte.",
    ],
    recognition:
      "Dlubal Software gewann für Mia den Innovation of the Year 2024 bei den Construction Computing Awards.",
    links: [
      ["Die Auszeichnung 2024 auf dlubal.com", NEWS_2024],
      ["Mia in Dlubal CALC ausprobieren", CALC],
    ],
  },
  {
    slug: "geo-zone-tool",
    name: "Geo-Zone Tool",
    tagline: "Lastzonen auf der Karte, nach Standort",
    role: "Eine Webanwendung aus der Arbeit an externen Lösungen, die ich bei Dlubal leite.",
    what: "Das Geo-Zone Tool ist eine interaktive Karte mit den Kennwerten der Lastzonen für Schnee, Wind, Erdbeben und Tornados nach Standort, basierend auf internationalen Baunormen.",
    points: [
      "Eine Karte, mehrere Lasten. Getrennte Ansichten für Schnee-, Wind- und Erdbebenlasten am selben Standort.",
      "Viele Normen. Abgedeckt sind Dutzende nationale und internationale Normen, darunter die nationalen Anhänge zum Eurocode 1, ASCE/SEI 7, der kanadische NBC und DIN 1055-5.",
      "Im Browser. Nichts zu installieren: Standort und Norm wählen und die Zone ablesen.",
    ],
    links: [["Geo-Zone Tool öffnen", GEO]],
  },
];

export const cases: Record<Locale, Case[]> = { en, cs, de };

export const caseUi: Record<Locale, CaseUi> = {
  en: {
    homeEyebrow: "Case studies",
    homeTitle: "Three products, in a little more detail",
    back: "← Back to home",
    eyebrow: "Case study",
    roleLabel: "My role",
    whatLabel: "What it is",
    howLabel: "What it does",
    recognitionLabel: "Recognition",
    linksLabel: "Links",
    moreLabel: "More case studies",
    read: "Read the case study →",
    metaDescription: (c) => `${c.name}: ${c.tagline}. ${c.role}`,
    watch: {
      eyebrow: "Watch and listen",
      title: "Recordings",
      intro: "Talks that were recorded, for a first impression of how I present.",
      watch: "Watch",
      listen: "Listen on Spotify",
      podcast: "Podcast",
      podcastText: "Guest on Daniel Dlubal's Dlubal Podcast, in German.",
    },
  },
  cs: {
    homeEyebrow: "Případové studie",
    homeTitle: "Tři produkty trochu podrobněji",
    back: "← Zpět na úvod",
    eyebrow: "Případová studie",
    roleLabel: "Moje role",
    whatLabel: "Co to je",
    howLabel: "Co to umí",
    recognitionLabel: "Ocenění",
    linksLabel: "Odkazy",
    moreLabel: "Další případové studie",
    read: "Číst případovou studii →",
    metaDescription: (c) => `${c.name}: ${c.tagline}. ${c.role}`,
    watch: {
      eyebrow: "Sledujte a poslouchejte",
      title: "Záznamy",
      intro: "Přednášky, které byly nahrány, pro první dojem z mých vystoupení.",
      watch: "Přehrát",
      listen: "Poslouchat na Spotify",
      podcast: "Podcast",
      podcastText: "Host v Dlubal Podcastu Daniela Dlubala, v němčině.",
    },
  },
  de: {
    homeEyebrow: "Fallstudien",
    homeTitle: "Drei Produkte, etwas genauer",
    back: "← Zurück zur Startseite",
    eyebrow: "Fallstudie",
    roleLabel: "Meine Rolle",
    whatLabel: "Was es ist",
    howLabel: "Was es kann",
    recognitionLabel: "Auszeichnung",
    linksLabel: "Links",
    moreLabel: "Weitere Fallstudien",
    read: "Fallstudie lesen →",
    metaDescription: (c) => `${c.name}: ${c.tagline}. ${c.role}`,
    watch: {
      eyebrow: "Ansehen und anhören",
      title: "Aufzeichnungen",
      intro: "Vorträge, die aufgezeichnet wurden, für einen ersten Eindruck meiner Auftritte.",
      watch: "Ansehen",
      listen: "Auf Spotify anhören",
      podcast: "Podcast",
      podcastText: "Zu Gast im Dlubal Podcast von Daniel Dlubal, auf Deutsch.",
    },
  },
};
