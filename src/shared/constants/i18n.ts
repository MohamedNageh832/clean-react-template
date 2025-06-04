const LANGUAGES = {
  en: { nativeName: "English" },
  ar: { nativeName: "العربية" },
} as const;

const RTL_LANGUAGES = ["ar"];

const NAMESPACES = ["participants", "common"] as const;

type Language = keyof typeof LANGUAGES;
type NameSpace = (typeof NAMESPACES)[number];

const FALLBACK_LANG: Language = "en";

export { LANGUAGES, RTL_LANGUAGES, NAMESPACES, FALLBACK_LANG };
export type { Language, NameSpace };
