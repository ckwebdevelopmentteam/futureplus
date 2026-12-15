export interface ProgramTrack {
  badge: string;
  badgeBg: string;
  badgeBorder: string;
  title: string;
  items: string[];
}

export interface ProgramFormat {
  title: string;
  description: string;
  icon: string;
}

export interface ProgramItem {
  slug: string;
  title: string;
  shortDescription: string;
  heroBadge: string;
  heroDescription: string;
  icon: string;
  cardImage: string;
  heroImage: string;
  cardBg: string;
  iconShadow: string;
  iconBorder: string;
  accentBg: string;
  stats: { value: string; label: string; bg: string; accent: string }[];
  tracks: ProgramTrack[];
  formats: ProgramFormat[];
  mentorSlug: string;
  faqs: { question: string; answer: string }[];
}

export interface MentorItem {
  slug: string;
  name: string;
  subject: string;
  role: string;
  shortBio: string;
  fullBio: string;
  image: string;
  cardBg: string;
  textColor: string;
  subTextColor: string;
  rating: string;
  reviewsLabel: string;
  stats: { value: string; label: string; bg: string; accent: string }[];
  specialties: string[];
  ageRange: string;
  sessionFlow: {
    timeLabel: string;
    title: string;
    description: string;
    bg: string;
    accent: string;
  }[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  meta: string;
  avatar: string;
  cardBg: string;
  rotateClass: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  unit: string;
  description: string;
  popular?: boolean;
  features: string[];
  homeButtonText: string;
  pricingButtonText: string;
}

export const SITE_ASSETS = {
  logoDark: "/images/avN1cce8Zki60Z66UMnTm9elu0.svg",
  logoLight: "/images/KTieEL9wk3X3EhTtn7dtL7PBslM.svg",
  sparkle: "/images/AKsn6ZsWzZYFuQbOLWjDXQOBfU.svg",
  underline: "/images/JrJVDghR4XSfM4fEkVG4YlBTu0E.svg",
  heroLeft: "/images/DXRnxyyhPn9LDKJmKPngzjLAtOs.jpg",
  heroCenter: "/images/IDvbnPdgekBiLQ5t2Zb7H2CZoY.jpg",
  heroRight: "/images/shr65hij8XWEG6PZ5jRXwqv0Ggs.jpg",
  heroSmiley: "/images/aA8bUrKmf4GfJNsY0xEjF5I75gs.svg",
  heroClover: "/images/AfZGN6DSouiNYotVm1vb4TQpbl8.svg",
  counterImage: "/images/caAEwISYX2lifI52VyCRE1uWq8.jpg",
  stepImage: "/images/boG6oa6E52k8sizhPr7VrDxo3eU.jpg",
  stepIcon: "/images/KnuAAevL4eKiiHfDiUtsXamYOls.svg",
  onlineImage: "/images/zkeQsPolMXishLm6DHO92DjwGQ.jpg",
  arrowRightDark: "/images/zDghtJzVbGnh324Wtha558i72c.svg",
  arrowRightLight: "/images/CAbS9gkiotvmVlJ57grEiwkR3A.svg",
  arrowSubmitLight: "/images/xviu2Rb6LAnfNECfjrnBdHYA.svg",
  testimonialStar: "/images/enQLWX9tQeInE6cPwCWPGi555o.svg",
  ratingStars: "/images/aafGsNImwiSPjzaZXn4awk0dvI.svg",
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
  avatar1: "/images/MZbjDzkYEkjQHtcFRrwOJqnUP0.jpg",
  avatar2: "/images/mcLwa1ywPDytQ0narayW4zXoDJM.jpg",
  avatar3: "/images/eLnEvMXSYqKmT1zCrYJN58AOz8.jpg",
  socialFacebook: "/images/nFoFt5fF1LSuiCXQniqnpZ4Xpw.svg",
  socialX: "/images/uj0tMMsqt6LBkEaK6L0DT6QflY.svg",
  socialDribbble: "/images/e90rMmyKXl9idIZ8AuF4PEjRk.svg",
  socialInstagram: "/images/Fyn8baieiPATg4GuV3o0fzuZGJ8.svg",
  notFoundScribble: "/images/XKbNUbQQv66iIbIItzcdYqmAg5s.svg",
  notFoundBooks: "/images/fIdqSNtpJiODFBlM4l0vJDiTDI.png",
  notFoundRuler: "/images/kwG52r8TfCBCtzlJBZJgt3arOk.png",
  notFoundPencilCup: "/images/KGhIo0IIWIogqcO4d9R13nH8N8.png",
  notFoundStar: "/images/IVSSsRccYeDfFBM2G9r5cicE4Fc.png",
};

export const ARC_TICKER_TEXT =
  "Personalized Learning Plans | Small Group Classes | Weekly Progress Reports | Confidence-Building Lessons | Build Strong Foundations | Affordable Plans | Learn Anytime, Anywhere | Future-Ready Skills | Free Trial Session";

export const PROGRAMS: ProgramItem[] = [
  {
    slug: "mathematics",
    title: "Mathematics",
    shortDescription:
      "Build strong foundations in numbers, arithmetic, algebra, geometry, and problem solving through clear, engaging, practical lessons.",
    heroBadge: "All level",
    heroDescription:
      "We rebuild confidence first, then speed. From number sense to calculus, every learner gets a plan built around their actual gaps not a generic worksheet pile.",
    icon: "/images/a3k4SgWsuzCuaE9M7cwYgP4fZ8.svg",
    cardImage: "/images/mqo52Fpiq1k4hI7X4ZqKWuqzMo.jpg",
    heroImage: "/images/SvD1bnjktLvnBuYfC2hBIX6cXzM.jpg",
    cardBg: "#c9e0f2",
    iconShadow: "#5488b2",
    iconBorder: "#5488b2",
    accentBg: "#c9e0f2",
    stats: [
      { value: "05", label: "Topic tracks", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "3×", label: "Sessions weekly", bg: "#d6e59a", accent: "#a0af64" },
      { value: "60 min", label: "Per session", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    tracks: [
      {
        badge: "Foundations",
        badgeBg: "#c9e0f2",
        badgeBorder: "#5488b2",
        title: "Number sense",
        items: [
          "Arithmetic fluency",
          "Fractions & decimals",
          "Mental math",
          "Word problems",
        ],
      },
      {
        badge: "Core",
        badgeBg: "#d6e59a",
        badgeBorder: "#a0af64",
        title: "Algebra & geometry",
        items: [
          "Equations & Graphing",
          "Functions & expressions",
          "Shapes & proofs",
          "Ratios & percent's",
        ],
      },
      {
        badge: "Advanced",
        badgeBg: "#f6d7e8",
        badgeBorder: "#be8fa9",
        title: "Functions & data",
        items: ["Functions", "Trigonometry", "Probability", "Statistics"],
      },
      {
        badge: "Mastery",
        badgeBg: "#f9d8c0",
        badgeBorder: "#ba9275",
        title: "Pre-calc & calculus",
        items: ["Limits", "Derivatives", "Integrals", "Exam technique"],
      },
    ],
    formats: [
      {
        title: "Private",
        description:
          "A dedicated mentor, fully personal pace. Best for catching up fast or pushing well ahead.",
        icon: "/images/LNXFvVO0mJ0vaTxzuCALGDD66g.svg",
      },
      {
        title: "Small group",
        description:
          "Max four learners at the same level. Great energy, steady practice, friendlier price, and more opportunities to learn together.",
        icon: "/images/ptGEy1jKYAkMsMMVstywE93QH9Q.svg",
      },
    ],
    mentorSlug: "maya-chen",
    faqs: [
      {
        question: "My child is behind how fast can they catch up?",
        answer:
          "Most learners close a level gap in one to two terms with two sessions a week. Our free assessment gives you an honest estimate before you commit.",
      },
      {
        question: "Do you follow the school curriculum?",
        answer:
          "Yes. We follow your child's school curriculum while filling the gaps that make new topics harder to follow. Our sessions build understanding before moving ahead.",
      },
      {
        question: "What about exam and test prep?",
        answer:
          "Yes. We focus on key topics, practice questions, and exam strategies that help your child prepare with confidence. Our sessions target the skills they need most.",
      },
      {
        question: "Can we switch between private and group?",
        answer:
          "Yes. You can switch between private and group sessions as your child's needs change. We'll help you choose the format that gives them the right support.",
      },
    ],
  },
  {
    slug: "science",
    title: "Science",
    shortDescription:
      "Explore the world through experiments, discovery, and hands-on learning across biology, chemistry, physics, and exciting research projects.",
    heroBadge: "All stages",
    heroDescription:
      "We make science easier to understand, explore, and enjoy. From core concepts to experiments and exam prep, every learner gets a clear path built around their level.",
    icon: "/images/qpoAerqTRpaQhvDQleTOMNS8rE.svg",
    cardImage: "/images/mXR8DWJmCxOBN93NPiBLOyyc.jpg",
    heroImage: "/images/g4m5txDwArVyptNCMlROYqCoTW0.jpg",
    cardBg: "#d6e59a",
    iconShadow: "#a0af64",
    iconBorder: "#a0af64",
    accentBg: "#d6e59a",
    stats: [
      { value: "04", label: "Topic tracks", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "2×", label: "Sessions weekly", bg: "#d6e59a", accent: "#a0af64" },
      { value: "60 min", label: "Per session", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    tracks: [
      {
        badge: "Foundations",
        badgeBg: "#c9e0f2",
        badgeBorder: "#5488b2",
        title: "Core science",
        items: [
          "Matter & materials",
          "Forces & motion",
          "Energy & change",
          "Scientific thinking",
        ],
      },
      {
        badge: "Core",
        badgeBg: "#d6e59a",
        badgeBorder: "#a0af64",
        title: "Biology & life",
        items: [
          "Cells & systems",
          "Plants & animals",
          "Human biology",
          "Ecosystems",
        ],
      },
      {
        badge: "Advanced",
        badgeBg: "#f6d7e8",
        badgeBorder: "#be8fa9",
        title: "Physics & chemistry",
        items: [
          "Forces & energy",
          "Electricity",
          "Reactions",
          "Chemical changes",
        ],
      },
      {
        badge: "Mastery",
        badgeBg: "#f9d8c0",
        badgeBorder: "#ba9275",
        title: "Research & discovery",
        items: [
          "Experiments",
          "Data analysis",
          "Problem solving",
          "Scientific research",
        ],
      },
    ],
    formats: [
      {
        title: "Private",
        description:
          "A dedicated mentor, fully personal pace. Best for catching up fast or pushing well ahead.",
        icon: "/images/LNXFvVO0mJ0vaTxzuCALGDD66g.svg",
      },
      {
        title: "Small group",
        description:
          "Max five learners at the same level. Great energy, steady practice, and a friendlier price.",
        icon: "/images/ptGEy1jKYAkMsMMVstywE93QH9Q.svg",
      },
    ],
    mentorSlug: "david-okafor",
    faqs: [
      {
        question: "My child finds science difficult. Can they catch up?",
        answer:
          "Yes! We start by identifying exactly where the gap is — whether it's concepts, formulas, or lab work — and build from there. Most students see noticeable improvement within a few sessions.",
      },
      {
        question: "Do you follow the school curriculum?",
        answer:
          "Yes, we align with your child's school syllabus so every session directly supports what they're learning in class. We also go beyond the textbook to build real understanding.",
      },
      {
        question: "Do you cover experiments and practical work?",
        answer:
          "Absolutely. We include hands-on experiments, virtual labs, and practical demonstrations to make science tangible — not just theory on paper.",
      },
      {
        question: "What about exam and test prep?",
        answer:
          "Yes, we cover past papers, marking schemes, and exam technique so students feel confident and prepared, not just knowledgeable.",
      },
      {
        question: "Can we switch between private and group?",
        answer:
          "Yes, you can switch anytime based on what works best for your child at that moment. No lock-in, full flexibility.",
      },
    ],
  },
  {
    slug: "english",
    title: "English",
    shortDescription:
      "Strengthen reading, writing, grammar, vocabulary, and communication skills through engaging stories, creative exercises, and guided practice.",
    heroBadge: "All grades",
    heroDescription:
      "We build confident readers, writers, and speakers. From grammar and vocabulary to essays and conversation, every learner gets a clear path built around their actual goals.",
    icon: "/images/fstVjMRfwl05PfjbsFtFYawj9s.svg",
    cardImage: "/images/8iAgcYrLcrHe4KWZAxR1z0L58.jpg",
    heroImage: "/images/kP02n8gT8DivUYwWeob5y3Njfg.jpg",
    cardBg: "#f6d7e8",
    iconShadow: "#be8fa9",
    iconBorder: "#be8fa9",
    accentBg: "#f6d7e8",
    stats: [
      { value: "04", label: "Topic tracks", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "2×", label: "Sessions weekly", bg: "#d6e59a", accent: "#a0af64" },
      { value: "60 min", label: "Per session", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    tracks: [
      {
        badge: "Foundations",
        badgeBg: "#c9e0f2",
        badgeBorder: "#5488b2",
        title: "Reading & comprehension",
        items: [
          "Reading fluency",
          "Main ideas",
          "Vocabulary",
          "Text understanding",
        ],
      },
      {
        badge: "Core",
        badgeBg: "#d6e59a",
        badgeBorder: "#a0af64",
        title: "Grammar & writing",
        items: [
          "Sentence structure",
          "Parts of speech",
          "Paragraph writing",
          "Spelling & punctuation",
        ],
      },
      {
        badge: "Advanced",
        badgeBg: "#f6d7e8",
        badgeBorder: "#be8fa9",
        title: "Literature & essays",
        items: [
          "Literary analysis",
          "Essay writing",
          "Critical thinking",
          "Themes & characters",
        ],
      },
      {
        badge: "Mastery",
        badgeBg: "#f9d8c0",
        badgeBorder: "#ba9275",
        title: "Speaking & communication",
        items: [
          "Conversation",
          "Presentation skills",
          "Confidence",
          "Clear expression",
        ],
      },
    ],
    formats: [
      {
        title: "Private",
        description:
          "A dedicated mentor, fully personal pace. Best for catching up fast or pushing well ahead.",
        icon: "/images/LNXFvVO0mJ0vaTxzuCALGDD66g.svg",
      },
      {
        title: "Small group",
        description:
          "Max four learners at the same level. Great energy, steady practice, and a friendlier price.",
        icon: "/images/ptGEy1jKYAkMsMMVstywE93QH9Q.svg",
      },
    ],
    mentorSlug: "sarah-whitmore",
    faqs: [
      {
        question: "My child is behind in English. Can they catch up?",
        answer:
          "Yes, with guided lessons and steady practice children can close gaps and build confidence in reading, writing, and speaking.",
      },
      {
        question: "Do you follow the school curriculum?",
        answer:
          "Yes, lessons are aligned with school standards ensuring progress supports classroom learning and exam requirements.",
      },
      {
        question: "Can you help with reading and writing?",
        answer:
          "Yes, we focus on phonics, comprehension, grammar, and structured writing to strengthen both fluency and accuracy.",
      },
      {
        question: "What about exam and test prep?",
        answer:
          "Yes, tailored practice sessions, mock tests, and feedback help students prepare effectively for school exams and assessments.",
      },
      {
        question: "Can we switch between private and group?",
        answer:
          "Yes, families can choose flexible options moving between one-to-one sessions and group classes as needs change.",
      },
    ],
  },
  {
    slug: "coding",
    title: "Coding",
    shortDescription:
      "Learn Scratch, Python, web development, and AI through practical projects that build creativity, logic, confidence, and real-world skills.",
    heroBadge: "All tracks",
    heroDescription:
      "We turn curiosity into real coding skills. From programming basics to building websites and projects, every learner gets a clear path built around their interests and level.",
    icon: "/images/k6rc7rJDt550bAz0NUyIQTdPftE.svg",
    cardImage: "/images/3y6SuCplLSoD7SQEcaC8i40BQ.jpg",
    heroImage: "/images/2cA7usphZJ3x8tZnp6UntkxZXg.jpg",
    cardBg: "#f9d8c0",
    iconShadow: "#ba9275",
    iconBorder: "#ba9275",
    accentBg: "#f9d8c0",
    stats: [
      { value: "05", label: "Topic tracks", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "3×", label: "Sessions weekly", bg: "#d6e59a", accent: "#a0af64" },
      { value: "60 min", label: "Per session", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    tracks: [
      {
        badge: "Foundations",
        badgeBg: "#c9e0f2",
        badgeBorder: "#5488b2",
        title: "Coding basics",
        items: ["Logic & sequences", "Variables", "Loops", "Problem solving"],
      },
      {
        badge: "Core",
        badgeBg: "#d6e59a",
        badgeBorder: "#a0af64",
        title: "Web development",
        items: [
          "HTML & CSS",
          "JavaScript",
          "Responsive layouts",
          "Web projects",
        ],
      },
      {
        badge: "Advanced",
        badgeBg: "#f6d7e8",
        badgeBorder: "#be8fa9",
        title: "Programming skills",
        items: ["Functions", "Data structures", "Algorithms", "Debugging"],
      },
      {
        badge: "Mastery",
        badgeBg: "#f9d8c0",
        badgeBorder: "#ba9275",
        title: "Projects & building",
        items: [
          "Project planning",
          "Creative building",
          "Problem solving",
          "Design & making",
        ],
      },
    ],
    formats: [
      {
        title: "Private",
        description:
          "A dedicated mentor, fully personal pace. Best for catching up fast or building projects independently.",
        icon: "/images/LNXFvVO0mJ0vaTxzuCALGDD66g.svg",
      },
      {
        title: "Small group",
        description:
          "Max Five learners at the same level. Great energy, steady practice, friendlier price.",
        icon: "/images/ptGEy1jKYAkMsMMVstywE93QH9Q.svg",
      },
      {
        title: "Workshop",
        description:
          "Collaborative project building with 6–10 learners mirrors real dev builds teamwork skills.",
        icon: "/images/A9sSgmmhU5WSPBV0u9QuFaUgK04.svg",
      },
    ],
    mentorSlug: "alex-rivera",
    faqs: [
      {
        question: "My child has never coded before. Can they start?",
        answer:
          "Absolutely! We start from zero, no experience needed. We begin with Scratch and move to real languages at their own pace.",
      },
      {
        question: "Do you teach real programming languages?",
        answer:
          "Yes! We teach Python, HTML, CSS, JavaScript and more. Students move from block-based coding to real code naturally, so it never feels overwhelming.",
      },
      {
        question: "Can they build their own website or game?",
        answer:
          "Yes, that's one of the best parts! Students work on real projects like games, apps, and websites. Building something they're proud of keeps them motivated and learning faster.",
      },
      {
        question: "What about school or exam preparation?",
        answer:
          "We cover school computer science curriculum, coding theory, and practical exam skills. Whether it's GCSE, IGCSE, or any board exam, we've got it covered.",
      },
      {
        question: "Can we switch between private and group?",
        answer:
          "Yes, anytime! Switch between private 1-on-1 sessions and group classes based on what suits your child best. No commitment, full flexibility.",
      },
    ],
  },
];

export const MENTORS: MentorItem[] = [
  {
    slug: "maya-chen",
    name: "Maya Chen",
    subject: "Mathematics",
    role: "Lead mentor",
    shortBio:
      'Former math teacher with 9 years turning "I hate math" into "That\'s it?"',
    fullBio:
      'Nine years as a school math teacher, five at BrightPath. Maya\'s specialty is the learner who has decided they\'re "just not a math person" she disagrees, and she\'s usually right within a month. Her sessions run on questions, not lectures: learners do the talking, she does the steering.',
    image: "/images/QoXhr69JES9Sz1oPnPDbV8cOVQw.jpg",
    cardBg: "#497e64",
    textColor: "#f4f0e5",
    subTextColor: "#f4f0e5",
    rating: "4.9/5",
    reviewsLabel: "120 reviews",
    stats: [
      { value: "9 yrs", label: "Teaching", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "180+", label: "Learners", bg: "#d6e59a", accent: "#a0af64" },
      { value: "98%", label: "Rebook rate", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    specialties: ["Confidence rebuilding", "Exam prep", "Algebra & geometry"],
    ageRange: "Ages 10–16",
    sessionFlow: [
      {
        timeLabel: "First 10 min",
        title: "Warm-up win",
        description:
          "Every session opens with something the learner can already do momentum first, new material second.",
        bg: "#f4f0e5",
        accent: "#5488b2",
      },
      {
        timeLabel: "Middle 40",
        title: "Questions, not lectures",
        description:
          "Maya steers with questions until the learner explains the idea back in their own words. That's the click.",
        bg: "#f4f0e5",
        accent: "#a0af64",
      },
      {
        timeLabel: "Last 10",
        title: "Prove it & preview",
        description:
          "A quick solo problem to lock it in, plus a peek at next session so nothing feels like an ambush.",
        bg: "#f4f0e5",
        accent: "#be8fa9",
      },
    ],
  },
  {
    slug: "david-okafor",
    name: "David Okafor",
    subject: "Science",
    role: "Senior mentor",
    shortBio:
      "Chemistry grad who explains concepts with fun kitchen experiments.",
    fullBio:
      "David Okafor turns complicated science topics into clear, memorable ideas through questions, experiments, and conversations that keep learners curious and involved.",
    image: "/images/LWDxQ1XDerRUdFtjsenjlUxYUo.jpg",
    cardBg: "#d6e59a",
    textColor: "#14261d",
    subTextColor: "#45564b",
    rating: "4.8/5",
    reviewsLabel: "110 reviews",
    stats: [
      { value: "7 yrs", label: "Teaching", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "165+", label: "Learners", bg: "#d6e59a", accent: "#a0af64" },
      { value: "97%", label: "Rebook rate", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    specialties: ["Chemistry", "Biology", "Research skills", "Lab work"],
    ageRange: "Ages 11–17",
    sessionFlow: [
      {
        timeLabel: "First 10 min",
        title: "Curiosity starter",
        description:
          "Begin with a question, observation, or idea the learner already understands.",
        bg: "#f4f0e5",
        accent: "#5488b2",
      },
      {
        timeLabel: "Middle 40 min",
        title: "Explore the why",
        description:
          "Connect the concept to examples, experiments, and everyday situations.",
        bg: "#f4f0e5",
        accent: "#a0af64",
      },
      {
        timeLabel: "Last 10 min",
        title: "Explain & preview",
        description:
          "Let the learner explain the idea back and identify what comes next.",
        bg: "#f4f0e5",
        accent: "#be8fa9",
      },
    ],
  },
  {
    slug: "sarah-whitmore",
    name: "Sarah Whitmore",
    subject: "English",
    role: "Lead mentor",
    shortBio:
      "Essay whisperer. Gets reluctant readers hooked one short story at a time.",
    fullBio:
      "Sarah Whitmore makes English feel practical and approachable, helping learners express ideas clearly while building stronger reading, writing, and communication skills.",
    image: "/images/0ZAhqalgo0wtRuDpybmJIhbhGc.jpg",
    cardBg: "#f6d7e8",
    textColor: "#14261d",
    subTextColor: "#45564b",
    rating: "4.9/5",
    reviewsLabel: "96 reviews",
    stats: [
      { value: "8 yrs", label: "Teaching", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "150+", label: "Learners", bg: "#d6e59a", accent: "#a0af64" },
      { value: "96%", label: "Rebook rate", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    specialties: ["Creative writing", "Grammar", "Reading skills", "Literature"],
    ageRange: "Ages 9–15",
    sessionFlow: [
      {
        timeLabel: "First 10 min",
        title: "Quick confidence win",
        description:
          "Start with a short reading or writing task the learner can tackle independently.",
        bg: "#f4f0e5",
        accent: "#5488b2",
      },
      {
        timeLabel: "Middle 45 min",
        title: "Read, discuss, improve",
        description:
          "Explore ideas together and strengthen the learner's language and reasoning.",
        bg: "#f4f0e5",
        accent: "#a0af64",
      },
      {
        timeLabel: "Last 5 min",
        title: "Share & preview",
        description:
          "Review the finished work and choose one clear next goal.",
        bg: "#f4f0e5",
        accent: "#be8fa9",
      },
    ],
  },
  {
    slug: "alex-rivera",
    name: "Alex Rivera",
    subject: "Coding",
    role: "Senior mentor",
    shortBio:
      "Builds games with students from day one the syntax sneaks in on its own.",
    fullBio:
      "Alex Rivera helps young learners move from following tutorials to building real projects, developing both technical confidence and practical problem-solving skills.",
    image: "/images/M3azqO7NKrYmve5K6Pd6yIobg.jpg",
    cardBg: "#f9d8c0",
    textColor: "#14261d",
    subTextColor: "#45564b",
    rating: "4.8/5",
    reviewsLabel: "88 reviews",
    stats: [
      { value: "10 yrs", label: "Teaching", bg: "#c9e0f2", accent: "#5488b2" },
      { value: "140+", label: "Learners", bg: "#d6e59a", accent: "#a0af64" },
      { value: "95%", label: "Rebook rate", bg: "#f6d7e8", accent: "#be8fa9" },
    ],
    specialties: [
      "HTML & CSS",
      "JavaScript",
      "Web projects",
      "Responsive design",
    ],
    ageRange: "Ages 11–18",
    sessionFlow: [
      {
        timeLabel: "First 10 min",
        title: "Build something small",
        description:
          "Start with a quick coding task to get the learner thinking like a developer.",
        bg: "#f4f0e5",
        accent: "#5488b2",
      },
      {
        timeLabel: "Middle 40 min",
        title: "Code, test, improve",
        description:
          "Work through problems together and explain why each solution works.",
        bg: "#f4f0e5",
        accent: "#a0af64",
      },
      {
        timeLabel: "Last 10 min",
        title: "Ship & preview",
        description:
          "Finish a small feature and choose the next project challenge.",
        bg: "#f4f0e5",
        accent: "#be8fa9",
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "“Two terms with Maya and my son went from dreading math tests to asking for extra practice.”",
    name: "Sophia Taylor",
    meta: "Parent · Mathematics",
    avatar: "/images/0sE3chb22chPj5tHJ26QFckU.jpg",
    cardBg: "#c9e0f2",
    rotateClass: "lg:-rotate-6",
  },
  {
    quote:
      "“The monthly reports are gold. I finally know what's happening in my daughter's learning.”",
    name: "Daniel Cooper",
    meta: "Parent · English",
    avatar: "/images/boQ2HevGeqRIeV60xUZOqxtlJk.jpg",
    cardBg: "#f6d7e8",
    rotateClass: "lg:rotate-0",
  },
  {
    quote:
      '“She took the coding class "for fun". Now she\'s building her own website and exploring ideas at 13.”',
    name: "Stella Adams",
    meta: "Parent · Coding",
    avatar: "/images/XlrwqDmAKOqkC79DB4REfUQvfY.jpg",
    cardBg: "#f9d8c0",
    rotateClass: "lg:rotate-6",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "group",
    name: "Group",
    price: "$149",
    unit: "/ month",
    description: "Small-group sessions, twice a week.",
    features: [
      "Groups of max 4",
      "2 sessions / week",
      "Monthly progress report",
      "Personalized learning support",
    ],
    homeButtonText: "See what’s included",
    pricingButtonText: "Choose Group",
  },
  {
    id: "private",
    name: "Private",
    price: "$289",
    unit: "/ month",
    description: "A dedicated mentor, fully personal pace.",
    popular: true,
    features: [
      "One-on-one sessions",
      "2 sessions / week",
      "Custom learning plan",
      "Priority scheduling",
    ],
    homeButtonText: "See what’s included",
    pricingButtonText: "Choose Private",
  },
  {
    id: "intensive",
    name: "Intensive",
    price: "$449",
    unit: "/ month",
    description: "Exam sprints and fast catch-up blocks.",
    features: [
      "Private sessions",
      "4 sessions / week",
      "Weekly progress check-ins",
      "Exam-day prep kit",
    ],
    homeButtonText: "See what’s included",
    pricingButtonText: "Choose Intensive",
  },
];

export const COMPARISON_ROWS = [
  { feature: "Sessions per week", group: "2", private: "2", intensive: "4" },
  {
    feature: "Session length",
    group: "60 min",
    private: "60 min",
    intensive: "60 min",
  },
  {
    feature: "Learners per session",
    group: "Up to 4",
    private: "1",
    intensive: "1",
  },
  {
    feature: "Progress reports",
    group: "Monthly",
    private: "Monthly",
    intensive: "Weekly",
  },
  {
    feature: "Custom learning plan",
    group: "—",
    private: "✓",
    intensive: "✓",
  },
  {
    feature: "Exam-day prep kit",
    group: "—",
    private: "—",
    intensive: "✓",
  },
];

export const GENERAL_FAQS = [
  {
    question: "How does the free first session work?",
    answer:
      "A 45-minute session where a mentor gets to know you, finds the right starting level, and builds a personal learning plan. You keep the plan whether you sign up or not.",
  },
  {
    question: "One-on-one or group, which is better?",
    answer:
      "One-on-one gives you a pace and plan built entirely around you, while group sessions add peer energy at a lower cost. Your mentor will recommend the best fit after the free first session.",
  },
  {
    question: "Who are the mentors?",
    answer:
      "All mentors are vetted educators with subject expertise and at least two years of teaching experience. They go through structured onboarding and receive regular feedback to keep quality high.",
  },
  {
    question: "How do you track progress?",
    answer:
      "After each session your mentor logs notes and milestones reached. You'll see a clear summary in your dashboard, and your mentor will review it with you at the start of every next session.",
  },
  {
    question: "Can we pause or cancel anytime?",
    answer:
      "Yes, no lock-in, no fees. You can pause for up to 30 days or cancel anytime. Just give us 24 hours' notice before your next scheduled session and we'll handle everything for you.",
  },
];

export const HOME_STEPS = [
  {
    step: "01",
    title: "Meet & assess",
    suffix: "— session one",
    description:
      "A free first session to get to know the learner and find exactly where the gaps are.",
  },
  {
    step: "02",
    title: "Match & plan",
    suffix: "— within 48 hours",
    description:
      "We pair them with the right mentor and build a week-by-week learning plan.",
  },
  {
    step: "03",
    title: "Learn & report",
    suffix: "— ongoing",
    description:
      "Sessions in-center or online, with a plain-language progress report every month.",
  },
];

export const HOME_FEATURES = [
  {
    title: "Certified mentors",
    description: "Real teachers, vetted twice, trained in our method.",
  },
  {
    title: "Small by design",
    description: "One-on-one or groups of four, never a crowd.",
  },
  {
    title: "Progress you can see",
    description: "A clear written report every single month.",
  },
  {
    title: "No lock-in",
    description: "Month to month. Pause or stop whenever you need.",
  },
];

export const HOME_LEVELS = [
  {
    title: "Just starting",
    description: "New to the subject, we build the basics first.",
    icon: "/images/dcraAmz3c9gUYZgYEMHuJXrFI.svg",
    iconBg: "#c9e0f2",
    accent: "#5488b2",
  },
  {
    title: "Catching up",
    description: "Fill the gaps and get back on track.",
    icon: "/images/AYMHLEK5zOD5MEkUXZ081ocExpA.svg",
    iconBg: "#d6e59a",
    accent: "#a0af64",
  },
  {
    title: "Keeping pace",
    description: "Weekly practice and homework support.",
    icon: "/images/0aSfm0yeWmNFsGBPbqBVEis16Hk.svg",
    iconBg: "#f6d7e8",
    accent: "#be8fa9",
  },
  {
    title: "Racing ahead",
    description: "Advanced learning & exam prep.",
    icon: "/images/48YajU9Z1n39ruucA21hRyoV5E.svg",
    iconBg: "#f9d8c0",
    accent: "#ba9275",
  },
];

export const ABOUT_COUNTERS = [
  { value: "2018", label: "Started with 6 learners", bg: "#c9e0f2", accent: "#5488b2" },
  { value: "900+", label: "Learners taught since", bg: "#d6e59a", accent: "#a0af64" },
  { value: "24", label: "Mentors on the team", bg: "#f6d7e8", accent: "#be8fa9" },
  { value: "4.9", label: "Rating across 300+ reviews", bg: "#f9d8c0", accent: "#ba9275" },
];

export const ABOUT_TEACH_STEPS = [
  {
    num: "01",
    title: "Diagnose, don't assume",
    description:
      'We never start from the textbook page a learner "should" be on. We find where understanding stops.',
    bg: "#c9e0f2",
    accent: "#5488b2",
  },
  {
    num: "02",
    title: "Explain until it clicks",
    description:
      "Every mentor carries five ways to explain the same idea. If the first doesn't land, we don't repeat, it louder we switch.",
    bg: "#d6e59a",
    accent: "#a0af64",
  },
  {
    num: "03",
    title: "Practice, then prove it",
    description:
      "Small wins weekly, a written report monthly. Learners see their own progress that's where the motivation comes from.",
    bg: "#f6d7e8",
    accent: "#be8fa9",
  },
];

export const ABOUT_PRINCIPLES = [
  {
    num: "01",
    title: "Small stays small",
    description:
      "Four learners per group, forever. The moment groups grow, attention shrinks.",
    bg: "#c9e0f2",
    accent: "#5488b2",
  },
  {
    num: "02",
    title: "Honest reports",
    description:
      "If progress stalls, the report says so and what we're changing about it.",
    bg: "#d6e59a",
    accent: "#a0af64",
  },
  {
    num: "03",
    title: "Mentors, vetted twice",
    description:
      "Subject exam plus a live teaching audition. Most applicants don't pass.",
    bg: "#f6d7e8",
    accent: "#be8fa9",
  },
  {
    num: "04",
    title: "No lock-in, ever",
    description:
      "If we're not earning your month, you shouldn't be paying for it or wasting your hard-earned money.",
    bg: "#f9d8c0",
    accent: "#ba9275",
  },
];

export const CONTACT_PROCESS = [
  {
    step: "01",
    title: "We read it",
    suffix: "— same working day",
    description: "A real mentor looks at what you wrote not a form router.",
  },
  {
    step: "02",
    title: "Match a mentor",
    suffix: "— within 1 working day",
    description: "Picked for the learner's level and the program you chose.",
  },
  {
    step: "03",
    title: "You get times",
    suffix: "— by email",
    description: "A short email with two or three slots for the free session.",
  },
  {
    step: "04",
    title: "You meet, free",
    suffix: "— no commitment",
    description: "No card on file. Decide afterward if you'd like to continue.",
  },
];
