import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { loadLocale, resolveNameSpacesFromPath } from "../utils";
import { Language } from "../constants";

export const useTranslationLoader = () => {
  const location = useLocation();
  const { i18n } = useTranslation();
  const [translationLoaded, setTranslationLoaded] = useState(false);

  useEffect(() => {
    setTranslationLoaded(false);

    (async () => {
      const nameSpaces = resolveNameSpacesFromPath(location.pathname);

      await Promise.all(
        nameSpaces.map((ns) => loadLocale(i18n.language as Language, ns))
      );

      setTranslationLoaded(true);
    })();
  }, [i18n.language, location.pathname]);

  return translationLoaded;
};
