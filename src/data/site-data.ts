export type TrackId = "technology" | "business" | "skills" | "careers";

export const COURSE_DIRECTORY_ID = "all-courses";

export function courseDirectoryHref(track?: TrackId | "all") {
  const query = track && track !== "all" ? `?track=${track}` : "";
  return `/courses${query}#${COURSE_DIRECTORY_ID}`;
}

export type CourseIconName =
  | "art"
  | "chip"
  | "rocket"
  | "biz"
  | "cam"
  | "cart"
  | "bolt"
  | "fr"
  | "de"
  | "globe"
  | "exam"
  | "ship"
  | "shield"
  | "plane"
  | "gov";

export interface CourseTrackMeta {
  id: TrackId;
  title: string;
  shortTitle: string;
  description: string;
  headlineMetric: string;
  courseCountLabel: string;
  cardBg: string;
  accentBorder: string;
  accentShadow: string;
  iconName: CourseIconName;
  cardImage: string;
}

export interface CourseItem {
  number: string;
  slug: string;
  shortName: string;
  title: string;
  shortDescription: string;
  foundationCaption: string;
  foundationImage: string;
  trackId: TrackId;
  trackLabel: string;
  iconName: CourseIconName;
  cardBg: string;
  accentBorder: string;
  cardImage: string;
  cardImagePosition?: string;
  heroImage: string;
  bigStat: string;
  bigCaption: string;
  indiaFact: string;
  worldFact: string;
  oneLineStat: string;
  source: string;
  keywords: string[];
  exploreTopics: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface OfficeLocation {
  label: string;
  streetLines: string[];
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface PartnerSchool {
  name: string;
  city: string;
  initials: string;
  logo?: string;
  accentBg: string;
  accentBorder: string;
}

export interface StemKitItem {
  id: "rocket" | "plane" | "telescope";
  title: string;
  subtitle: string;
  highlights: string[];
  image: string;
  topImage: string;
  spineBg: string;
  boxWidth: number;
  boxHeight: number;
  boxDepth: number;
}

export const SITE_ASSETS = {
  logoOfficial: "/images/futureplus/logo.png",
  sparkle: "/images/AKsn6ZsWzZYFuQbOLWjDXQOBfU.svg",
  underline: "/images/JrJVDghR4XSfM4fEkVG4YlBTu0E.svg",
  heroLeft: "/images/futureplus/hero/student-at-laptop.webp",
  heroCenter: "/images/futureplus/hero/robotics-team.webp",
  heroRight: "/images/futureplus/hero/student-at-microscope.webp",
  parentsHero: "/images/futureplus/parents-workshop.webp",
  heroSmiley: "/images/aA8bUrKmf4GfJNsY0xEjF5I75gs.svg",
  heroClover: "/images/AfZGN6DSouiNYotVm1vb4TQpbl8.svg",
  counterImage: "/images/futureplus/school-workshop.webp",
  stepImage: "/images/futureplus/pathway_students.jpg",
  courseCardBg: "/images/futureplus/course_card_bg.jpg",
  stepIcon: "/images/KnuAAevL4eKiiHfDiUtsXamYOls.svg",
  onlineImage: "/images/futureplus/scanning.jpg",
  teamImage: "/images/futureplus/team.jpg",
  arrowRightDark: "/images/zDghtJzVbGnh324Wtha558i72c.svg",
  arrowRightLight: "/images/CAbS9gkiotvmVlJ57grEiwkR3A.svg",
  arrowSubmitLight: "/images/xviu2Rb6LAnfNECfjrnBdHYA.svg",
  checkIcon: "/images/IMCc1IKcAGwVpb4GHFpE0frpE.svg",
  waveDefault: "/images/VHNdEScn8WABzEyDGozGpRGE6X0.svg",
  waveGray: "/images/Gs4oYCae5IMouFY2S2iiOM1YJeQ.svg",
  waveLightGreen: "/images/7zv2VrxsbuiQOtfU00fIbVQ7p5I.svg",
  waveGreen: "/images/e0RFUXuTyEKNWX7rBss5hDNUvQ.svg",
  footerDecor: "/images/yXXJ5slkTpZ4OqcinCk5fumSSqU.svg",
  ctaHomeLeftBooks: "/images/KITCFqoLDqQXdqMCCYX4dCTzRNo.png",
  ctaHomeLeftSun: "/images/TaQDPRou3O8FfksTubx83Mb4U.svg",
  ctaHomeLeftBooklet: "/images/Smqr3uMDSR2PzjB3DBAfhHFKBaQ.png",
  ctaHomeRightPencils: "/images/ANM2K8tN9rhRoCqmvsMpUwpl1c.png",
  ctaAltLeftHand: "/images/yJN4KT0Zi7MeLjgjwXSbtNMRtJA.png",
  ctaAltPencil: "/images/ncpktVM6nB0cJxEePNXWJxAAKps.png",
  ctaAltNotebook: "/images/WIi0h4VBtEtbQNYaatXFHT8TzDg.png",
  ctaReviewCap: "/images/XDA48ZBlyMaqovRVgRqqtE0wsE.png",
  ctaReviewBadge: "/images/SqMZa81JdD5ujRG60aNVeT9whro.png",
  ctaIntroBooks: "/images/3fIhq7ij32qpJo01OGJstWOA3M.png",
  ctaIntroClockIcon: "/images/qNZQLErHYt1BnULpExSwp4A56QU.svg",
  contactEmailIcon: "/images/JyUscmu1lpeKjoBGbrjTXSMpSs0.svg",
  contactHoursIcon: "/images/MDp2DbsiZcKapFClzmMWRHyIEVQ.svg",
  contactWhereIcon: "/images/UljJfDbrWkEN9bppuzZBye7Yms.svg",
  notFoundScribble: "/images/XKbNUbQQv66iIbIItzcdYqmAg5s.svg",
  notFoundBooks: "/images/fIdqSNtpJiODFBlM4l0vJDiTDI.png",
  notFoundRuler: "/images/kwG52r8TfCBCtzlJBZJgt3arOk.png",
  notFoundPencilCup: "/images/KGhIo0IIWIogqcO4d9R13nH8N8.png",
  notFoundStar: "/images/IVSSsRccYeDfFBM2G9r5cicE4Fc.png",
};

export const SITE_CONFIG = {
  name: "Future+ Foundery",
  parentOrg: "Daskalos Virtual Academy Pvt Ltd",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://futureplusfoundery.com",
  canonicalBase: "https://futureplusfoundery.com",
  tagline: "Start Early. Discover More. Build India's Future.",
  subtitle:
    "Future+ Foundery helps students in Classes 5–10 explore future-oriented fields and progressively develop their potential.",
  foundationClassRange: "Classes 5–10",
  email: "info@futureplusfoundery.com",
  phoneDisplay: "+91 9249186939",
  phoneHref: "tel:+919249186939",
  whatsappNumber: "919249186939",
  hours: "Live online classes · Mon–Sat parent & school desk",
  disclaimer:
    "Industry figures show the size of each field, from the sources named on each card. They are not a promise of jobs, admission or earnings.",
  footerDisclaimer:
    "Disclaimer: Future+ Foundery complements school education. Programme content, schedules, availability and activities may vary. Course exploration does not guarantee employment, admission or professional qualifications.",
};

export function buildWhatsAppUrl(customMessage?: string) {
  const defaultMsg =
    "Hi Future+ Foundery! I'd like to enquire about enrolling my child or partnering with Future+ Foundery.";
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}

export const OFFICES: OfficeLocation[] = [
  {
    label: "Registered Office",
    streetLines: [
      "Daskalos Virtual Academy Pvt Ltd",
      "2nd Floor, 1 Tate Lane",
      "Mahatma Gandhi Cross Road",
      "Richmond Town, Bengaluru",
      "Bengaluru Urban, 560025",
    ],
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560025",
    country: "IN",
  },
  {
    label: "Kerala Office",
    streetLines: [
      "Ground Floor, Indeevaram",
      "Infopark, Koratty",
      "Thrissur, Kerala 680308, India",
    ],
    city: "Thrissur",
    state: "Kerala",
    postalCode: "680308",
    country: "IN",
  },
  {
    label: "Delhi NCR Office",
    streetLines: [
      "D-216, D Block",
      "Hyper Focus Business Solutions",
      "Sector 63, Noida",
      "Uttar Pradesh 201301",
    ],
    city: "Noida",
    state: "Uttar Pradesh",
    postalCode: "201301",
    country: "IN",
  },
];

export const BASIC_FOUNDATION_PROGRAMME = {
  title: "Basic Foundation Programme",
  subtitle: "Let Your Child Discover a New Possibility.",
  description:
    "This programme introduces children to different fields and helps them decide what they may want to explore further. It is designed for exploration, not professional mastery.",
  durationLabel: "1 Week",
  durationSub: "1 Week : 3 Classes + 1 Assignment",
  schedule: "3 live online classes and 1 assignment over one week",
  scheduleDetails: [
    { value: "3", label: "Live classes" },
    { value: "60 min", label: "Per class" },
    { value: "1", label: "Assignment" },
  ],
  bullets: [
    "One course of your choice",
    "Live online learning",
    "Designed for Classes 5–10",
    "No previous expertise needed",
  ],
};

export const ARC_TICKER_TEXT =
  `Enrol Your Child | School Partnerships | 15 Industry Foundations | Classes 5–10 | Basic Foundation · ${BASIC_FOUNDATION_PROGRAMME.durationSub} | 3 Hands-On STEM Kits | School Education + Future Education | Trusted by Schools Across Kerala | Free Future+ Scanning`;

export const COURSE_TRACKS: CourseTrackMeta[] = [
  {
    id: "technology",
    title: "Technology & Innovation",
    shortTitle: "Tech & Innovation",
    description:
      "AI-assisted art, artificial intelligence systems, smart technology, rockets, satellites and space exploration.",
    headlineMetric: "$1.3T Gen-AI · $613B Space",
    courseCountLabel: "3 Foundation Courses",
    cardBg: "#bcd7ec",
    accentBorder: "#5488b2",
    accentShadow: "#5488b2",
    iconName: "chip",
    cardImage: "/images/futureplus/tracks/technology.webp",
  },
  {
    id: "business",
    title: "Business & Digital Opportunities",
    shortTitle: "Business & Digital",
    description:
      "Entrepreneurship, startups, digital storytelling, creator workflows, e-commerce and online marketing.",
    headlineMetric: "1.97L Startups · $480B Creators",
    courseCountLabel: "3 Foundation Courses",
    cardBg: "#f5ccb0",
    accentBorder: "#ba9275",
    accentShadow: "#ba9275",
    iconName: "biz",
    cardImage: "/images/futureplus/tracks/business.webp",
  },
  {
    id: "skills",
    title: "Skills & Languages",
    shortTitle: "Skills & Languages",
    description:
      "Mental calculation speed, mathematical agility, global English fluency, French and German foundations.",
    headlineMetric: "24B UPI/mo · 18.8L Study Abroad",
    courseCountLabel: "4 Foundation Courses",
    cardBg: "#cddd8b",
    accentBorder: "#a0af64",
    accentShadow: "#a0af64",
    iconName: "globe",
    cardImage: "/images/futureplus/tracks/skills.webp",
  },
  {
    id: "careers",
    title: "Careers & Leadership",
    shortTitle: "Careers & Leadership",
    description:
      "Competitive exam pathways, Indian Navy, NDA & defence services, aviation & flying, and public administration.",
    headlineMetric: "₹7.85L Cr Defence · Aviation",
    courseCountLabel: "5 Foundation Courses",
    cardBg: "#f0c9df",
    accentBorder: "#be8fa9",
    accentShadow: "#be8fa9",
    iconName: "plane",
    cardImage: "/images/futureplus/tracks/careers.webp",
  },
];

export const COURSES: CourseItem[] = [
  {
    number: "01",
    slug: "ai-art-and-creative-studio",
    foundationCaption: "Turn a prompt into a picture.",
    foundationImage: "/images/futureplus/foundations/art.webp",
    shortName: "AI Art",
    title: "AI Art & Creative Studio",
    shortDescription:
      "Write prompts and create an AI-assisted illustration that tells a visual story.",
    trackId: "technology",
    trackLabel: "Technology & Innovation",
    iconName: "art",
    cardBg: "#bcd7ec",
    accentBorder: "#5488b2",
    cardImage: "/images/futureplus/courses/ai-art.jpg",
    heroImage: "/images/futureplus/courses/ai-art.jpg",
    bigStat: "$1.3T",
    bigCaption: "World Gen-AI revenue by 2032",
    indiaFact:
      "India's creator economy influences $350–400 billion of consumer spending",
    worldFact: "Generative AI revenue could reach $1.3 trillion by 2032",
    oneLineStat: "$1.3T world Gen-AI by 2032 · India $350B+ creator spend",
    source: "BCG (2025) · Bloomberg Intelligence",
    keywords: ["art", "creative", "ai", "design", "drawing"],
    exploreTopics: [
      "Visual storytelling & prompt craft",
      "How AI tools support digital illustration",
      "Creative composition & ethical digital design",
      "Discovery studio mini-showcase",
    ],
    seoTitle:
      "AI Art & Creative Studio for Classes 5–10 | Future+ Foundery",
    seoDescription:
      "Explore AI-assisted art and digital creativity in Future+ Foundery's one-week Basic Foundation Programme for Classes 5–10 students.",
  },
  {
    number: "02",
    slug: "ai-and-smart-technology",
    foundationCaption: "See how AI spots patterns.",
    foundationImage: "/images/futureplus/foundations/robotics.webp",
    shortName: "AI Tech",
    title: "AI & Smart Technology",
    shortDescription:
      "See how AI recognises patterns and explore how robots and smart systems use them.",
    trackId: "technology",
    trackLabel: "Technology & Innovation",
    iconName: "chip",
    cardBg: "#bcd7ec",
    accentBorder: "#5488b2",
    cardImage: "/images/futureplus/courses/ai-tech.jpg",
    heroImage: "/images/futureplus/courses/ai-tech.jpg",
    bigStat: "$632B",
    bigCaption: "World AI spending by 2028",
    indiaFact: "AI market expected to pass $17 billion by 2027",
    worldFact: "AI spending forecast to reach $632 billion by 2028",
    oneLineStat: "India $17B by 2027 · World $632B by 2028",
    source: "BCG · IDC",
    keywords: ["ai", "tech", "computer", "technology", "robot"],
    exploreTopics: [
      "How smart systems & AI recognize patterns",
      "Everyday applications in robotics & automation",
      "Responsible AI thinking for school learners",
      "Guided exploration activity & pathway preview",
    ],
    seoTitle:
      "AI & Smart Technology Classes for Class 5–10 | Future+ Foundery",
    seoDescription:
      "Discover artificial intelligence and smart technology with live online foundation classes designed for Classes 5–10.",
  },
  {
    number: "03",
    slug: "space-satellites-and-rockets",
    foundationCaption: "Find out how rockets take off.",
    foundationImage: "/images/futureplus/tracks/technology.webp",
    shortName: "Space & Rocket Technology",
    title: "Space, Satellites & Rockets",
    shortDescription:
      "Find out how rockets launch and how satellites help us track weather and communicate.",
    trackId: "technology",
    trackLabel: "Technology & Innovation",
    iconName: "rocket",
    cardBg: "#bcd7ec",
    accentBorder: "#5488b2",
    cardImage: "/images/futureplus/courses/space-rockets.jpg",
    heroImage: "/images/futureplus/courses/space-rockets.jpg",
    bigStat: "$613B",
    bigCaption: "World space economy (2024)",
    indiaFact: "$8.4 billion space economy, target $44 billion by 2033",
    worldFact: "$613 billion global space economy (2024)",
    oneLineStat: "India $8.4B → $44B by 2033 · World $613B",
    source: "IN-SPACe · Space Foundation",
    keywords: ["space", "rocket", "isro", "satellite", "science"],
    exploreTopics: [
      "How launch vehicles & propulsion work",
      "Communication, weather & Earth observation satellites",
      "India's evolving space ecosystem & ISRO missions",
      "Pairing concepts with hands-on rocket thinking",
    ],
    seoTitle:
      "Space, Satellites & Rockets Course for Students | Future+ Foundery",
    seoDescription:
      "Introduce Classes 5–10 learners to rockets, satellites and space missions through live interactive exploration.",
  },
  {
    number: "04",
    slug: "build-your-own-business",
    foundationCaption: "Pitch your first business idea.",
    foundationImage: "/images/futureplus/foundations/startup.webp",
    shortName: "Startup",
    title: "Build Your Own Business",
    shortDescription:
      "Spot a problem, sketch a simple budget, and pitch your first business idea.",
    trackId: "business",
    trackLabel: "Business & Digital Opportunities",
    iconName: "biz",
    cardBg: "#f5ccb0",
    accentBorder: "#ba9275",
    cardImage: "/images/futureplus/courses/startup.jpg",
    heroImage: "/images/futureplus/courses/startup.jpg",
    bigStat: "1.97 lakh",
    bigCaption: "Recognised startups in India",
    indiaFact: "1.97 lakh recognised startups creating 21 lakh+ jobs",
    worldFact:
      "Growing ecosystem of problem-solvers turning real needs into sustainable ventures",
    oneLineStat: "India: 1.97 lakh startups · 21 lakh+ jobs",
    source: "DPIIT, Lok Sabha reply (Oct 2025)",
    keywords: ["business", "entrepreneur", "startup"],
    exploreTopics: [
      "Spotting everyday problems worth solving",
      "Value creation, customers & simple budgets",
      "How Indian startups grow from classroom ideas",
      "Pitching your first mini-venture concept",
    ],
    seoTitle:
      "Entrepreneurship & Business Basics for Class 5–10 | Future+ Foundery",
    seoDescription:
      `Help school students explore entrepreneurship, problem-solving, and how startups work through ${BASIC_FOUNDATION_PROGRAMME.schedule}.`,
  },
  {
    number: "05",
    slug: "become-a-content-creator",
    foundationCaption: "Write a script for a short video.",
    foundationImage: "/images/futureplus/tracks/business.webp",
    shortName: "Influencer",
    title: "Become a Content Creator",
    shortDescription:
      "Write a short script and learn how framing and pacing help tell a story.",
    trackId: "business",
    trackLabel: "Business & Digital Opportunities",
    iconName: "cam",
    cardBg: "#f5ccb0",
    accentBorder: "#ba9275",
    cardImage: "/images/futureplus/courses/content-creator.jpg",
    heroImage: "/images/futureplus/courses/content-creator.jpg",
    bigStat: "$480B",
    bigCaption: "World creator economy by 2027",
    indiaFact: "2–2.5 million creators earning from their content",
    worldFact: "Creator economy: $250 billion, could reach $480 billion by 2027",
    oneLineStat: "India 2.5M creators · World $250B → $480B",
    source: "BCG (2025) · Goldman Sachs Research",
    keywords: ["content", "creator", "video", "youtube", "creative"],
    exploreTopics: [
      "Structured storytelling & educational scripting",
      "Visual framing, pacing & audience empathy",
      "Digital responsibility & positive creator habits",
      "Turning hobbies into thoughtful narratives",
    ],
    seoTitle:
      "Digital Storytelling & Content Creation for Kids | Future+ Foundery",
    seoDescription:
      "Discover structured digital storytelling and content creation in a safe, mentor-led live online foundation course for Classes 5–10.",
  },
  {
    number: "06",
    slug: "digital-business-and-online-marketing",
    foundationCaption: "See how online shops work.",
    foundationImage: "/images/futureplus/foundations/marketing.webp",
    shortName: "Digital Marketing & E-commerce",
    title: "Digital Business & Online Marketing",
    shortDescription:
      "Explore how online shops work and how brands build trust with customers.",
    trackId: "business",
    trackLabel: "Business & Digital Opportunities",
    iconName: "cart",
    cardBg: "#f5ccb0",
    accentBorder: "#ba9275",
    cardImage: "/images/futureplus/courses/digital-marketing.jpg",
    heroImage: "/images/futureplus/courses/digital-marketing.jpg",
    bigStat: "$325B",
    bigCaption: "India e-commerce by 2030",
    indiaFact:
      "E-commerce to reach $325 billion by 2030; digital ads near ₹1 lakh crore (2025)",
    worldFact:
      "Global commerce increasingly powered by digital brands and analytics",
    oneLineStat: "India e-commerce $325B by 2030 · ads ₹1 lakh cr",
    source: "Invest India · GroupM",
    keywords: ["business", "marketing", "online", "ecommerce", "digital"],
    exploreTopics: [
      "How online marketplaces & digital stores operate",
      "Audience trust, branding & ethical persuasion",
      "Clear communication in a digital-first economy",
      "Exploring e-commerce workflows for young minds",
    ],
    seoTitle:
      "Digital Business & Marketing Foundation for Students | Future+ Foundery",
    seoDescription:
      "Introduce school students to e-commerce, digital branding, and online business concepts through live guided sessions.",
  },
  {
    number: "07",
    slug: "speed-maths-and-mind-skills",
    foundationCaption: "Try mental maths shortcuts.",
    foundationImage: "/images/futureplus/tracks/skills.webp",
    shortName: "Speed Math",
    title: "Speed Maths & Mind Skills",
    shortDescription:
      "Try mental maths shortcuts, solve number puzzles, and practise everyday estimation.",
    trackId: "skills",
    trackLabel: "Skills & Languages",
    iconName: "bolt",
    cardBg: "#cddd8b",
    accentBorder: "#a0af64",
    cardImage: "/images/futureplus/courses/speed-maths.jpg",
    heroImage: "/images/futureplus/courses/speed-maths.jpg",
    bigStat: "24 billion",
    bigCaption: "UPI payments in India every month",
    indiaFact: "24 billion UPI payments in a single month (September 2026)",
    worldFact:
      "Fast mental numeracy underpins modern finance, engineering and daily decisions",
    oneLineStat: "India: 24 billion UPI payments a month",
    source: "NPCI data, via news reports",
    keywords: ["maths", "math", "numbers", "mental", "agility"],
    exploreTopics: [
      "Pattern-based mental arithmetic shortcuts",
      "Number confidence without rote memorisation",
      "Quantitative speed puzzles & real-world estimation",
      "Practical confidence for school maths & olympiads",
    ],
    seoTitle:
      "Speed Maths & Mind Skills for Classes 5–10 | Future+ Foundery",
    seoDescription:
      `Build calculation speed, pattern recognition, and mathematical confidence through ${BASIC_FOUNDATION_PROGRAMME.schedule}.`,
  },
  {
    number: "08",
    slug: "french-made-easy",
    foundationCaption: "Start a conversation in French.",
    foundationImage: "/images/futureplus/foundations/french.webp",
    shortName: "French",
    title: "French Made Easy",
    shortDescription:
      "Practise French greetings, pronunciation, and simple conversations through listening games.",
    trackId: "skills",
    trackLabel: "Skills & Languages",
    iconName: "fr",
    cardBg: "#cddd8b",
    accentBorder: "#a0af64",
    cardImage: "/images/futureplus/courses/french.jpg",
    heroImage: "/images/futureplus/courses/french.jpg",
    bigStat: "$15.8B",
    bigCaption: "World online language-learning market",
    indiaFact: "18.8 lakh Indian students studying abroad",
    worldFact: "Online language learning: $15.8 billion market (2025)",
    oneLineStat: "18.8 lakh Indians study abroad · $15.8B world market",
    source: "MEA (Jan 2025) · Meticulous Research",
    keywords: ["language", "french", "europe", "global"],
    exploreTopics: [
      "Everyday greetings, pronunciation & cultural stories",
      "Building conversational comfort step by step",
      "Listening comprehension through interactive games",
      "Gateway to global education & European study paths",
    ],
    seoTitle: "French Made Easy for School Students | Future+ Foundery",
    seoDescription:
      "Start learning introductory French online in small, friendly live sessions built for Classes 5–10 students.",
  },
  {
    number: "09",
    slug: "german-made-easy",
    foundationCaption: "Build your first German sentences.",
    foundationImage: "/images/futureplus/foundations/german.webp",
    shortName: "German",
    title: "German Made Easy",
    shortDescription:
      "Practise everyday German phrases and build simple sentences for short conversations.",
    trackId: "skills",
    trackLabel: "Skills & Languages",
    iconName: "de",
    cardBg: "#cddd8b",
    accentBorder: "#a0af64",
    cardImage: "/images/futureplus/courses/german.jpg",
    heroImage: "/images/futureplus/courses/german.jpg",
    bigStat: "$15.8B",
    bigCaption: "World online language-learning market",
    indiaFact: "18.8 lakh Indian students studying abroad",
    worldFact: "Online language learning: $15.8 billion market (2025)",
    oneLineStat: "18.8 lakh Indians study abroad · $15.8B world market",
    source: "MEA (Jan 2025) · Meticulous Research",
    keywords: ["language", "german", "europe", "engineering"],
    exploreTopics: [
      "Practical German phrases, sounds & sentence patterns",
      "Everyday dialogue for young global learners",
      "Cultural insights from Germany's engineering & study hubs",
      "Foundational readiness before Level 1 language study",
    ],
    seoTitle: "German Made Easy for Classes 5–10 | Future+ Foundery",
    seoDescription:
      "Friendly introductory German live online classes for school students exploring global education pathways.",
  },
  {
    number: "10",
    slug: "english-for-a-global-future",
    foundationCaption: "Present your ideas in English.",
    foundationImage: "/images/futureplus/foundations/english.webp",
    shortName: "English",
    title: "English for a Global Future",
    shortDescription:
      "Practise speaking clearly, writing with purpose, and presenting ideas in English.",
    trackId: "skills",
    trackLabel: "Skills & Languages",
    iconName: "globe",
    cardBg: "#cddd8b",
    accentBorder: "#a0af64",
    cardImage: "/images/futureplus/courses/global-english.jpg",
    heroImage: "/images/futureplus/courses/global-english.jpg",
    bigStat: "18.8 lakh",
    bigCaption: "Indian students studying abroad",
    indiaFact: "18.8 lakh Indian students studying abroad",
    worldFact: "Online language learning: $15.8 billion market (2025)",
    oneLineStat: "18.8 lakh Indians study abroad · $15.8B world market",
    source: "MEA (Jan 2025) · Meticulous Research",
    keywords: ["language", "english", "ielts", "abroad", "speaking"],
    exploreTopics: [
      "Clear spoken expression & global pronunciation confidence",
      "Structured listening, reading & purposeful writing",
      "Presentation clarity for interviews & academic exchange",
      "Bridging classroom English with international communication",
    ],
    seoTitle:
      "English for a Global Future (Classes 5–10) | Future+ Foundery",
    seoDescription:
      "Strengthen global English communication, fluency, and confidence for international education opportunities.",
  },
  {
    number: "11",
    slug: "entrance-exam-explorer",
    foundationCaption: "Compare college entrance exams.",
    foundationImage: "/images/futureplus/foundations/entrance.webp",
    shortName: "Entrance Exam",
    title: "Entrance Exam Explorer",
    shortDescription:
      "Compare entrance exam pathways and see how they assess skills in maths, science, law, and design.",
    trackId: "careers",
    trackLabel: "Careers & Leadership",
    iconName: "exam",
    cardBg: "#f0c9df",
    accentBorder: "#be8fa9",
    cardImage: "/images/futureplus/courses/entrance-exam.jpg",
    heroImage: "/images/futureplus/courses/entrance-exam.jpg",
    bigStat: "$14.8B",
    bigCaption: "India's test-prep market",
    indiaFact:
      "Test-prep market about $14.8 billion, heading to $23–26 billion by FY30",
    worldFact:
      "Early awareness replaces last-minute exam anxiety with clear direction",
    oneLineStat: "India test prep $14.8B → $26B by FY30",
    source: "Redseer Strategy Consultants",
    keywords: ["exam", "entrance", "competitive", "jee", "neet", "clat"],
    exploreTopics: [
      "Demystifying national entrance tracks without pressure",
      "Understanding analytical, STEM, law & design aptitude",
      "How early curiosity makes long-term planning calmer",
      "Helping parents and students compare pathways wisely",
    ],
    seoTitle:
      "Entrance Exam Explorer for Classes 5–10 | Future+ Foundery",
    seoDescription:
      "Understand competitive examinations and higher-study pathways early without pressure in a mentor-led foundation course.",
  },
  {
    number: "12",
    slug: "discover-the-indian-navy",
    foundationCaption: "Explore life aboard a naval ship.",
    foundationImage: "/images/futureplus/tracks/careers.webp",
    shortName: "Naval Defence",
    title: "Discover the Indian Navy",
    shortDescription:
      "Explore how sailors navigate, what life at sea is like, and how to enter naval service.",
    trackId: "careers",
    trackLabel: "Careers & Leadership",
    iconName: "ship",
    cardBg: "#f0c9df",
    accentBorder: "#be8fa9",
    cardImage: "/images/futureplus/courses/indian-navy.jpg",
    heroImage: "/images/futureplus/courses/indian-navy.jpg",
    bigStat: "95%",
    bigCaption: "of India's trade moves by sea",
    indiaFact:
      "About 95% of India's trade by volume moves by sea, along an 11,098 km coastline",
    worldFact:
      "Maritime strategy, naval engineering and ocean security shape global trade",
    oneLineStat: "95% of India's trade goes by sea · 11,098 km coast",
    source: "Government of India data, via news reports",
    keywords: ["navy", "defence", "sea", "career", "maritime"],
    exploreTopics: [
      "Maritime heritage & India's 11,098 km coastline",
      "Life, discipline & leadership at sea",
      "Naval technology, navigation & ocean operations",
      "Entry routes & mindset needed for naval service",
    ],
    seoTitle:
      "Discover the Indian Navy — Student Exploration | Future+ Foundery",
    seoDescription:
      "Explore the Indian Navy, maritime technology, and naval career pathways designed for curious school students in Classes 5–10.",
  },
  {
    number: "13",
    slug: "explore-defence-careers",
    foundationCaption: "Explore careers through the NDA.",
    foundationImage: "/images/futureplus/foundations/defence.webp",
    shortName: "Army & Defence",
    title: "Explore Defence Careers",
    shortDescription:
      "Explore Armed Forces roles, the NDA pathway, and the teamwork defence careers require.",
    trackId: "careers",
    trackLabel: "Careers & Leadership",
    iconName: "shield",
    cardBg: "#f0c9df",
    accentBorder: "#be8fa9",
    cardImage: "/images/futureplus/courses/explore-defence.jpg",
    heroImage: "/images/futureplus/courses/explore-defence.jpg",
    bigStat: "₹7.85L Cr",
    bigCaption: "India's defence budget 2026-27",
    indiaFact: "₹7.85 lakh crore defence budget (2026-27)",
    worldFact: "$2.72 trillion world military spending (2024)",
    oneLineStat: "India ₹7.85 lakh crore · World $2.72T",
    source: "Union Budget 2026-27 · SIPRI",
    keywords: ["defence", "army", "nda", "career", "leadership"],
    exploreTopics: [
      "How the Armed Forces serve and protect India",
      "Understanding the National Defence Academy (NDA) journey",
      "Character, teamwork, resilience & strategic thinking",
      "Defence engineering & modern aerospace-defence roles",
    ],
    seoTitle:
      "Explore Defence Careers & NDA Pathway | Future+ Foundery",
    seoDescription:
      "Help school students understand defence services, leadership values, and the NDA pathway early.",
  },
  {
    number: "14",
    slug: "discover-aviation-and-flying",
    foundationCaption: "Learn what keeps a plane in flight.",
    foundationImage: "/images/futureplus/foundations/aviation.webp",
    shortName: "Aviation & Pilot",
    title: "Discover Aviation & Flying",
    shortDescription:
      "Learn what keeps aircraft in the air and explore cockpit instruments and flight planning.",
    trackId: "careers",
    trackLabel: "Careers & Leadership",
    iconName: "plane",
    cardBg: "#f0c9df",
    accentBorder: "#be8fa9",
    cardImage: "/images/futureplus/courses/aviation.jpg",
    heroImage: "/images/futureplus/courses/aviation.jpg",
    bigStat: "$1T+",
    bigCaption: "World airline revenue (2025)",
    indiaFact: "World's third-largest domestic aviation market",
    worldFact: "Airline industry revenue above $1 trillion (2025)",
    oneLineStat: "India: 3rd-largest air market · World $1T+",
    source: "OAG · IATA",
    keywords: ["pilot", "aviation", "flying", "aircraft", "aerospace"],
    exploreTopics: [
      "How aircraft stay airborne — lift, thrust & aerodynamics",
      "Commercial pilots, air traffic control & aviation operations",
      "Cockpit instruments, meteorology & flight planning basics",
      "Connecting flight curiosity with STEM fundamentals",
    ],
    seoTitle:
      "Discover Aviation & Flying for Classes 5–10 | Future+ Foundery",
    seoDescription:
      "Explore aircraft science, flight principles, and aviation careers in live online foundation sessions.",
  },
  {
    number: "15",
    slug: "young-leaders-of-india",
    foundationCaption: "Find out what civil servants do.",
    foundationImage: "/images/futureplus/foundations/leaders.webp",
    shortName: "UPSC & Civil Services",
    title: "Young Leaders of India",
    shortDescription:
      "Explore how public institutions work and how civil servants make decisions and serve communities.",
    trackId: "careers",
    trackLabel: "Careers & Leadership",
    iconName: "gov",
    cardBg: "#f0c9df",
    accentBorder: "#be8fa9",
    cardImage: "/images/futureplus/courses/young-leaders.jpg",
    heroImage: "/images/futureplus/courses/young-leaders.jpg",
    bigStat: "₹53.47L Cr",
    bigCaption: "Union Budget 2026-27",
    indiaFact:
      "₹53.47 lakh crore Union Budget (2026-27), run by public servants",
    worldFact:
      "Thoughtful governance, public policy and civic leadership shape nations",
    oneLineStat: "India: ₹53.47 lakh crore Union Budget",
    source: "Union Budget 2026-27",
    keywords: ["civil", "services", "ias", "upsc", "government", "leadership"],
    exploreTopics: [
      "How public institutions & governance work in India",
      "Civil services awareness without textbook cramming",
      "Civic empathy, ethical reasoning & policy thinking",
      "Developing confident young communicators for India's future",
    ],
    seoTitle:
      "Young Leaders of India — Public Service & Governance | Future+ Foundery",
    seoDescription:
      "Introduce school students to public service, governance, and civil leadership through engaging live exploration.",
  },
];

export const WHY_START_EARLY_PILLARS = [
  {
    num: "01",
    title: "Explore possibilities",
    description:
      "Introduce children to fields beyond their regular subjects.",
    bg: "#bcd7ec",
    accent: "#5488b2",
  },
  {
    num: "02",
    title: "Discover interests",
    description: "Help them understand what excites them.",
    bg: "#cddd8b",
    accent: "#a0af64",
  },
  {
    num: "03",
    title: "Develop skills",
    description: "Give them time to practise and improve.",
    bg: "#f0c9df",
    accent: "#be8fa9",
  },
  {
    num: "04",
    title: "Understand industries",
    description: "Show how knowledge is used in the real world.",
    bg: "#f5ccb0",
    accent: "#ba9275",
  },
  {
    num: "05",
    title: "Make informed choices",
    description:
      "Help children and parents consider future learning pathways.",
    bg: "#bcd7ec",
    accent: "#5488b2",
  },
  {
    num: "06",
    title: "Prepare for tomorrow",
    description:
      "Encourage curiosity, creativity and a willingness to keep learning.",
    bg: "#cddd8b",
    accent: "#a0af64",
  },
];

export const FLIP_CARDS = [
  {
    id: "topper",
    front: "“My child is not a topper.”",
    back: "Maybe a future innovator in technology.",
    tag: "Technology & Innovation",
    frontBg: "#ffffff",
    backBg: "#bcd7ec",
    accent: "#5488b2",
  },
  {
    id: "drawing",
    front: "“She is always drawing.”",
    back: "A creative storyteller in the making.",
    tag: "AI Art & Content Creation",
    frontBg: "#ffffff",
    backBg: "#f0c9df",
    accent: "#be8fa9",
  },
  {
    id: "tinker",
    front: "“He keeps taking things apart.”",
    back: "A natural problem-solver and builder.",
    tag: "Space & STEM Kits",
    frontBg: "#ffffff",
    backBg: "#cddd8b",
    accent: "#a0af64",
  },
  {
    id: "unsure",
    front: "“They don’t know what they like yet.”",
    back: "15 courses to explore, and find it.",
    tag: "Discovery Pathway",
    frontBg: "#ffffff",
    backBg: "#f5ccb0",
    accent: "#ba9275",
  },
];

export const PATHWAY_STAGES = [
  {
    step: "01",
    eyebrow: "01 · Explore",
    title: "Discovery",
    suffix: `— ${BASIC_FOUNDATION_PROGRAMME.durationSub}`,
    description:
      "Choose one Basic Foundation course and explore the field through live online classes.",
    facts: [
      "3 live online classes",
      "60 minutes per class",
      "1 assignment",
      "1 course of your choice",
    ],
    badge: { bg: "#bcd7ec", border: "#5488b2", shadow: "4px 4px 0px 0px #5488b2" },
    ctaLabel: "Register Now",
    ctaHref: "/contact?type=parent",
  },
  {
    step: "02",
    eyebrow: "02 · Discover",
    title: "Level 1 Foundation",
    suffix: "— 1 year · 1–2 programmes",
    description:
      "Choose one or two programmes and build a stronger understanding through a structured one-year programme.",
    facts: [
      "1 class a week",
      "60 minutes per class",
      "12 months of learning",
      "Steady skill-building",
    ],
    badge: { bg: "#cddd8b", border: "#a0af64", shadow: "4px 4px 0px 0px #a0af64" },
  },
  {
    step: "03",
    eyebrow: "03 · Develop",
    title: "Level 2 Advanced Learning",
    suffix: "— Details to be announced",
    description:
      "Move on to deeper concepts, more challenging activities and advanced projects.",
    facts: ["Deeper concepts", "Advanced student projects"],
    badge: { bg: "#f0c9df", border: "#be8fa9", shadow: "4px 4px 0px 0px #be8fa9" },
  },
  {
    step: "04",
    eyebrow: "04 · Apply",
    title: "Level 3 Real Industry Learning",
    suffix: "— Details to be announced",
    description:
      "Connect learning with real-world challenges through projects, case studies and industry-related experiences.",
    facts: ["Real-world challenges", "Case studies & exposure"],
    badge: { bg: "#f5ccb0", border: "#ba9275", shadow: "4px 4px 0px 0px #ba9275" },
  },
];

export const FUTURE_SCANNING = {
  badge: "100% FREE",
  heading: "Every Child Has a Future. Let’s Discover It Together.",
  lead: "Does your child know what they want to become? Or are you still exploring what might be right for them? Choosing a future direction can be difficult when children have not had the opportunity to explore different fields.",
  highlight:
    "Future+ Scanning is a FREE guidance programme for parents and students, where our specialists help you understand your child’s interests, explore future-oriented learning opportunities and identify suitable Future+ Foundery programmes.",
  note: "Personal guidance from our specialists · 100% FREE. A Better Starting Point for Your Child’s Future.",
  outcomes: [
    {
      title: "Understand Your Child",
      description: "Discuss your child’s interests, curiosity and aspirations.",
    },
    {
      title: "Explore Future Possibilities",
      description:
        "Learn about emerging fields, new opportunities and different learning pathways.",
    },
    {
      title: "Find the Right Programme",
      description:
        "Get specialist guidance on choosing suitable Future+ Foundery courses for your child.",
    },
    {
      title: "Plan the Next Step",
      description:
        "Understand how your child can progress from Discovery to advanced learning.",
    },
  ],
};

export const STEM_KITS: StemKitItem[] = [
  {
    id: "rocket",
    title: "Rocket Launcher",
    subtitle: "Build a model rocket, send it skyward with the included launcher, and see how far it goes.",
    highlights: [
      "Dynamic Launcher Included",
      "Sustainable material",
    ],
    image: "/images/futureplus/stem_front_rocket.jpg",
    topImage: "/images/futureplus/stem_top_rocket.jpg",
    spineBg: "#064093",
    boxWidth: 166,
    boxHeight: 212,
    boxDepth: 50,
  },
  {
    id: "plane",
    title: "Hydraulic Plane Launcher",
    subtitle: "Build a model plane, then see how hydraulic power sends it into flight.",
    highlights: [
      "Fly Planes with Hydraulic Power",
      "Sustainable material",
    ],
    image: "/images/futureplus/stem_front_plane.jpg",
    topImage: "/images/futureplus/stem_top_plane.jpg",
    spineBg: "#064dab",
    boxWidth: 212,
    boxHeight: 165,
    boxDepth: 50,
  },
  {
    id: "telescope",
    title: "Telescope",
    subtitle: "Assemble your own telescope and take a closer look at objects in the distance.",
    highlights: [
      "Up to 8× zoom",
      "Measure height & distance",
      "Simple DIY, easy steps",
    ],
    image: "/images/futureplus/stem_front_scope.jpg",
    topImage: "/images/futureplus/stem_top_scope.jpg",
    spineBg: "#0f68c2",
    boxWidth: 212,
    boxHeight: 164,
    boxDepth: 49,
  },
];

export const PARTNER_SCHOOLS: PartnerSchool[] = [
  {
    name: "Santa Cruz Higher Secondary School",
    city: "Ochanthuruth, Puthuvypin",
    initials: "SC",
    accentBg: "#bcd7ec",
    accentBorder: "#5488b2",
  },
  {
    name: "St Paul's Bethany School",
    city: "Kolenchery, Ernakulam",
    initials: "PB",
    logo: "/images/futureplus/schools/st-pauls-bethany.jpg",
    accentBg: "#cddd8b",
    accentBorder: "#a0af64",
  },
  {
    name: "Nirmala Public School",
    city: "Muvattupuzha, Ernakulam",
    initials: "NP",
    logo: "/images/futureplus/schools/nirmala-public.jpg",
    accentBg: "#f0c9df",
    accentBorder: "#be8fa9",
  },
  {
    name: "Sacred Heart CMI Public School",
    city: "Thevara, Kochi",
    initials: "SH",
    logo: "/images/futureplus/schools/sacred-heart-cmi.jpg",
    accentBg: "#f5ccb0",
    accentBorder: "#ba9275",
  },
  {
    name: "Fatima Central School",
    city: "Piravom, Ernakulam",
    initials: "FC",
    logo: "/images/futureplus/schools/fatima-central.jpg",
    accentBg: "#bcd7ec",
    accentBorder: "#5488b2",
  },
  {
    name: "De Paul Public School",
    city: "Thodupuzha, Idukki",
    initials: "DP",
    logo: "/images/futureplus/schools/de-paul.jpg",
    accentBg: "#cddd8b",
    accentBorder: "#a0af64",
  },
  {
    name: "Lady of Hope Anglo-Indian High School",
    city: "Vypeen, Ernakulam",
    initials: "LH",
    accentBg: "#f0c9df",
    accentBorder: "#be8fa9",
  },
  {
    name: "St Kuriakose Public School",
    city: "Kaduthuruthy, Kottayam",
    initials: "SK",
    logo: "/images/futureplus/schools/st-kuriakose.jpg",
    accentBg: "#f5ccb0",
    accentBorder: "#ba9275",
  },
  {
    name: "St. Ann's Public School",
    city: "Eloor, Ernakulam",
    initials: "SA",
    logo: "/images/futureplus/schools/st-anns.jpg",
    accentBg: "#bcd7ec",
    accentBorder: "#5488b2",
  },
];

export const FOUNDERS = [
  {
    name: "Vingish",
    role: "Founder, Future+ Foundery",
    label: "A message from our founder",
    initials: "V",
    image: "/images/futureplus/vingish_cut.png",
    cardBg: "#f4f0e5",
    accent: "#5488b2",
    badgeBg: "#bcd7ec",
    quoteHighlight:
      "Let them explore first, discover what they love, and then choose their path.",
    paragraphs: [
      "For generations, we have been running behind marks, ranks and exam results. Our children are learning much the same way we did, and our parents did.",
      "But the world has changed. The job market is changing. Shouldn’t education change too? School education is essential, but future success needs more. Children need opportunities to explore new fields, discover their interests and develop their potential.",
      "We should not let our children choose their future blindly. That is the vision behind Future+ Foundery: to help children discover their potential and prepare for tomorrow’s opportunities. Let’s prepare our children for the future.",
    ],
  },
  {
    name: "Smijay Gokuldas",
    role: "Co-founder, Future+ Foundery",
    label: "Our vision for Future+",
    initials: "SG",
    image: "/images/futureplus/smijay_cut.png",
    cardBg: "#f4f0e5",
    accent: "#a0af64",
    badgeBg: "#cddd8b",
    quoteHighlight:
      "Prepare every child to move beyond textbooks, think creatively, and build a strong foundation for future careers and lifelong success.",
    paragraphs: [
      "Our vision is to empower school students from an early age to discover their interests, explore future career opportunities, and develop essential skills in emerging technologies and industries.",
    ],
  },
];

export const TEAM_SHOWCASE = {
  eyebrow: "Our Team",
  title: "The People Guiding Every Student's Discovery",
  description:
    "Mentors, curriculum designers, and counsellors working every day to help school students explore emerging fields and build their future.",
  image: "/images/futureplus/team.jpg",
};

export const NATIONAL_MISSION = {
  eyebrow: "Our national mission",
  tagline: ["One child at a time.", "One school at a time.", "One stronger India."],
  description:
    "India’s future scientists and entrepreneurs are in school today. We help children explore those paths early, from launching a model rocket to pitching their first business idea.",
};

export const PARENTS_PILLARS = [
  {
    num: "01",
    title: "Explore beyond textbooks",
    description:
      "Discover technology, business, communication, aviation, space and other fields.",
    bg: "#bcd7ec",
    accent: "#5488b2",
  },
  {
    num: "02",
    title: "Discover new interests",
    description:
      "Try different subjects before deciding which ones deserve deeper attention.",
    bg: "#cddd8b",
    accent: "#a0af64",
  },
  {
    num: "03",
    title: "Develop skills early",
    description:
      "Build knowledge through progressive learning, practical activities and projects.",
    bg: "#f0c9df",
    accent: "#be8fa9",
  },
  {
    num: "04",
    title: "Make informed choices",
    description:
      "Early exposure can help your family consider further education and career pathways.",
    bg: "#f5ccb0",
    accent: "#ba9275",
  },
];

export const SCHOOLS_BENEFITS = [
  "Give students broader exposure to future-oriented fields.",
  "Help children discover interests before choosing further study pathways.",
  "Support different interests and abilities, not only academic performance.",
  "Introduce progressive learning from foundation to advanced projects.",
  "Offer parents an additional opportunity for their children's development.",
  "Build a school culture that values curiosity, innovation and future readiness.",
];

export const GENERAL_FAQS = [
  {
    question: "Who can join Future+ Foundery?",
    answer:
      "The foundation programme is designed for students in Classes 5–10.",
  },
  {
    question: "Is this only for high scorers?",
    answer:
      "No. It is for students of all academic levels and interests.",
  },
  {
    question: "Is Future+ Foundery a replacement for school?",
    answer:
      "No. It complements school education with exposure to future-oriented fields.",
  },
  {
    question: "What is included in the Basic Foundation Programme?",
    answer:
      `Students choose one course and complete ${BASIC_FOUNDATION_PROGRAMME.schedule}. Each class lasts 60 minutes.`,
  },
  {
    question: "What happens after the foundation programme?",
    answer:
      "Students who want to continue can move on to Level 1 Foundation, subject to course availability and requirements.",
  },
  {
    question: "How does Level 1 work?",
    answer:
      "Level 1 Foundation is a one-year programme where students choose one or two programmes, with one 60-minute online class every week.",
  },
  {
    question: "Are Levels 2 and 3 available?",
    answer:
      "Their detailed structure and availability will be shared when finalised.",
  },
  {
    question: "Will this guarantee a career or a job?",
    answer:
      "No. The programme gives students opportunities to explore fields and develop knowledge and skills. It does not guarantee employment, admission or career success.",
  },
  {
    question: "Can our school partner with Future+ Foundery?",
    answer:
      "Yes. Schools can submit a partnership enquiry to discuss programme delivery and implementation.",
  },
];

export const CONTACT_STEPS = [
  {
    step: "01",
    title: "Share child or school details",
    suffix: "— under 60 seconds",
    description:
      "Tell us the student's class (5–12) or school details via the Parent, School or Free Scanning form.",
  },
  {
    step: "02",
    title: "Specialist review",
    suffix: "— personal attention",
    description:
      "Our academic counselling desk reviews your child's curiosity areas or your school's classes.",
  },
  {
    step: "03",
    title: "Free Future+ Scanning",
    suffix: "— 100% FREE session",
    description:
      "Understand your child's interests and compare suitable courses across our 15 industry foundations.",
  },
  {
    step: "04",
    title: "Start Basic Foundation",
    suffix: `— ${BASIC_FOUNDATION_PROGRAMME.durationSub}`,
    description:
      "Try one course, complete an assignment and decide what you’d like to explore next.",
  },
];
