import { COURSES } from "@/data/site-data";

export type AssistantLanguage = "en" | "ml";
type AssistantReply = { text: string; href?: string; label?: string };

export const ASSISTANT_TOPICS = {
  courses: {
    en: "Explore 15 courses across technology, business, languages and careers. Students in Classes 5–10 can start with one Basic Foundation course.",
    ml: "ടെക്‌നോളജി, ബിസിനസ്, ഭാഷകൾ, കരിയർ തുടങ്ങിയ മേഖലകളിൽ 15 കോഴ്സുകളുണ്ട്. 5 മുതൽ 10 വരെയുള്ള ക്ലാസുകളിലെ കുട്ടികൾക്ക് ഒരു ബേസിക് ഫൗണ്ടേഷൻ കോഴ്സിൽ തുടങ്ങാം.",
    href: "/courses", label: "Explore courses", labelMl: "കോഴ്സുകൾ കാണുക",
  },
  guidance: {
    en: "Future+ Scanning is a free session for parents and students. A specialist discusses your child’s interests and helps you compare courses. The team will call to arrange the session.",
    ml: "ഫ്യൂച്ചർ+ സ്കാനിംഗ് രക്ഷിതാക്കൾക്കും കുട്ടികൾക്കുമുള്ള സൗജന്യ ഗൈഡൻസ് സെഷനാണ്. കുട്ടിയുടെ താൽപര്യങ്ങൾ മനസ്സിലാക്കി അനുയോജ്യമായ കോഴ്സുകൾ കണ്ടെത്താൻ വിദഗ്ധർ സഹായിക്കും. സെഷൻ ക്രമീകരിക്കാൻ ടീം വിളിക്കും.",
    href: "/contact?type=scanning", label: "Request free guidance", labelMl: "സൗജന്യ ഗൈഡൻസ് അഭ്യർത്ഥിക്കുക",
  },
  format: {
    en: "Basic Foundation runs for one month. Students choose one course and attend four live online classes, one hour per week. No previous experience is needed.",
    ml: "ബേസിക് ഫൗണ്ടേഷൻ ഒരു മാസത്തെ പ്രോഗ്രാമാണ്. കുട്ടികൾ ഒരു കോഴ്സ് തിരഞ്ഞെടുത്ത് ആഴ്ചയിൽ ഒരു മണിക്കൂർ വീതം നാല് ലൈവ് ഓൺലൈൻ ക്ലാസുകളിൽ പങ്കെടുക്കും. മുൻപരിചയം ആവശ്യമില്ല.",
    href: "/parents", label: "See the parent guide", labelMl: "രക്ഷിതാക്കൾക്കുള്ള ഗൈഡ്",
  },
  fees: {
    en: "Our team can confirm the current fee, next batch date and seat availability for your chosen course.",
    ml: "തിരഞ്ഞെടുത്ത കോഴ്സിന്റെ നിലവിലെ ഫീസ്, അടുത്ത ബാച്ചിന്റെ തീയതി, സീറ്റ് ലഭ്യത എന്നിവ ഞങ്ങളുടെ ടീം അറിയിക്കും.",
    href: "/contact?type=parent", label: "Ask the admissions team", labelMl: "അഡ്മിഷൻ ടീമിനോട് ചോദിക്കുക",
  },
  schools: {
    en: "Future+ Foundery helps schools introduce future-oriented fields alongside regular academics. Request a call to discuss suitable classes, delivery and the school timetable.",
    ml: "പതിവ് സ്കൂൾ പഠനത്തോടൊപ്പം പുതിയ മേഖലകൾ കുട്ടികൾക്ക് പരിചയപ്പെടുത്താൻ ഫ്യൂച്ചർ+ ഫൗണ്ടറി സ്കൂളുകളുമായി സഹകരിക്കുന്നു. ക്ലാസുകൾ, നടത്തിപ്പ്, ടൈംടേബിൾ എന്നിവ ചർച്ച ചെയ്യാൻ ഒരു കോൾ അഭ്യർത്ഥിക്കാം.",
    href: "/schools#partnership", label: "Request a partnership call", labelMl: "പങ്കാളിത്തത്തിനായി കോൾ അഭ്യർത്ഥിക്കുക",
  },
  kits: {
    en: "Explore the hands-on STEM kits for rockets, flight and astronomy. The STEM kit section has details and a way to enquire.",
    ml: "റോക്കറ്റ്, വിമാനം, ജ്യോതിശാസ്ത്രം എന്നിവ പരിചയപ്പെടാനുള്ള പ്രായോഗിക STEM കിറ്റുകളുണ്ട്. വിശദാംശങ്ങൾക്കും അന്വേഷണത്തിനും STEM കിറ്റ് വിഭാഗം കാണുക.",
    href: "/#stem-kits", label: "See STEM kits", labelMl: "STEM കിറ്റുകൾ കാണുക",
  },
  about: {
    en: "Future+ Foundery helps school students discover interests and explore real-world fields through foundation courses, STEM projects and school partnerships.",
    ml: "സ്കൂൾ വിദ്യാർത്ഥികൾക്ക് താൽപര്യങ്ങൾ കണ്ടെത്താനും പുതിയ മേഖലകൾ പരിചയപ്പെടാനും ഫൗണ്ടേഷൻ കോഴ്സുകൾ, STEM പ്രോജക്ടുകൾ, സ്കൂൾ പങ്കാളിത്തങ്ങൾ എന്നിവ ഫ്യൂച്ചർ+ ഫൗണ്ടറി ഒരുക്കുന്നു.",
    href: "/about", label: "About Future+", labelMl: "ഫ്യൂച്ചർ+ നെക്കുറിച്ച്",
  },
} as const;

export type AssistantTopic = keyof typeof ASSISTANT_TOPICS;

export function matchAssistantQuestion(question: string): string | undefined {
  const text = question.toLowerCase();
  if (/fee|price|cost|batch|schedule|availability|ഫീസ്|ബാച്ച്|ചെലവ്|തീയതി/.test(text)) return "fees";
  if (/partner|principal|our school|school programme|പങ്കാളിത്ത|സ്കൂളുകൾ|സ്കൂളിൽ/.test(text)) return "schools";
  if (/guidance|scanning|counsell?ing|ഗൈഡൻസ്|സ്കാനിംഗ്|സൗജന്യ/.test(text)) return "guidance";
  if (/\bkits?\b|കിറ്റ്/.test(text)) return "kits";
  if (/duration|format|online|hours|classes? per|weekly|month|മാസം|ഓൺലൈൻ|ആഴ്ച/.test(text)) return "format";
  const course = COURSES.find(({ title, shortName, keywords }) =>
    [title, shortName, ...keywords].some((keyword) => {
      const term = keyword.toLowerCase();
      return term.length > 2 && new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(text);
    }),
  );
  if (course) return course.slug;
  if (/course|class|grade|eligib|കോഴ്സ|ക്ലാസ്/.test(text)) return "courses";
  if (/about|who are you|what is future|എന്താണ്|കുറിച്ച്/.test(text)) return "about";
}

export function assistantReply(key: string | undefined, language: AssistantLanguage): AssistantReply {
  if (key && Object.hasOwn(ASSISTANT_TOPICS, key)) {
    const topic = ASSISTANT_TOPICS[key as AssistantTopic];
    return { text: topic[language], href: topic.href, label: language === "ml" ? topic.labelMl : topic.label };
  }
  const course = COURSES.find((item) => item.slug === key);
  if (course) {
    return {
      text: language === "ml"
        ? `${course.title} 5 മുതൽ 10 വരെയുള്ള ക്ലാസുകളിലെ കുട്ടികൾക്കുള്ള ഫൗണ്ടേഷൻ കോഴ്സാണ്. പഠനവിഷയങ്ങളും ക്ലാസ് വിവരങ്ങളും കോഴ്സ് പേജിൽ കാണാം.`
        : `${course.title} is a Future+ foundation course for Classes 5–10. The course page has the topics and live class format.`,
      href: `/courses/${course.slug}`,
      label: language === "ml" ? "കോഴ്സ് കാണുക" : "View course",
    };
  }
  return language === "ml"
    ? { text: "ഈ ചോദ്യത്തിന് ഞങ്ങളുടെ ടീം കൂടുതൽ സഹായം നൽകും. നേരിട്ട് ചോദിക്കാം.", href: "/contact", label: "ടീമുമായി ബന്ധപ്പെടുക" }
    : { text: "Our team can help with that question. You can send them an enquiry or use WhatsApp.", href: "/contact", label: "Contact our team" };
}
