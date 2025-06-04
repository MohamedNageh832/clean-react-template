import i18n from "i18next";
import { Language, NameSpace } from "../constants";

const loadLocale = async (lang: Language, ns: NameSpace) => {
  try {
    const translations = await import(`@/shared/locales/${lang}/${ns}.json`);
    i18n.addResourceBundle(lang, ns, translations.default);
    return translations;
  } catch (error) {
    console.error(`Failed to load ${ns} for ${lang}:`, error);
    throw error;
  }
};

const resolveNameSpacesFromPath = (path: string): NameSpace[] => {
  if (path.startsWith("/") || path.startsWith("/home")) {
    return ["participants", "common"];
  }

  return ["participants", "common"];
};

export { loadLocale, resolveNameSpacesFromPath };
