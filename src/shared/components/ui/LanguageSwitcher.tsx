import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./DropdownMenu";
import { Language, LANGUAGES } from "@/shared/constants";
import { loadLocale, resolveNameSpacesFromPath } from "@/shared/utils";
import { useLocation } from "react-router-dom";
import { FC } from "react";
import { useDirection } from "@/shared/hooks";

type LanguageSwitcherProps = {
  nested?: boolean;
};

export const LanguageSwitcher: FC<LanguageSwitcherProps> = ({ nested }) => {
  const location = useLocation();
  const { updateDirection } = useDirection();
  const { i18n, t } = useTranslation(["common"]);

  const handleChangeLanguage = (lang: Language) => {
    return async () => {
      const nameSpaces = resolveNameSpacesFromPath(location.pathname);
      Promise.all(nameSpaces.map((ns) => loadLocale(lang, ns)));
      i18n.changeLanguage(lang);
      updateDirection(lang);
    };
  };

  if (nested) {
    return (
      <section className="flex items-center gap-2">
        <p className="text-muted-foreground text-sm">{t("common:language")}</p>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="flex items-center gap-3">
            {LANGUAGES[i18n.language as Language].nativeName}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {(Object.keys(LANGUAGES) as Language[]).map((lang) => (
              <DropdownMenuItem
                key={`lang${lang}`}
                onClick={handleChangeLanguage(lang)}
              >
                {LANGUAGES[lang].nativeName}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </section>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-3">
        <p className="text-muted-foreground">{t("common:language")}</p>
        {LANGUAGES[i18n.language as Language].nativeName}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {(Object.keys(LANGUAGES) as Language[]).map((lang) => (
          <DropdownMenuItem
            key={`lang${lang}`}
            onClick={handleChangeLanguage(lang)}
          >
            {LANGUAGES[lang].nativeName}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
