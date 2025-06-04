import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { parsedEnv } from "./env";
import { FALLBACK_LANG, Language, NAMESPACES } from "../constants";
import { loadLocale } from "../utils/i18n";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: parsedEnv.VITE_NODE_ENV === "development",
    ns: NAMESPACES,
    fallbackLng: FALLBACK_LANG,
    interpolation: {
      escapeValue: false,
    },
    resources: {},
  });

loadLocale(i18n.language as Language, "common");
