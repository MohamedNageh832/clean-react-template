import { Gamepad2, Home, NotebookText } from "lucide-react";
import { ROUTES } from "../constants";
import { useTranslation } from "react-i18next";

export const useNavigationLinks = () => {
  const { t } = useTranslation(["participants", "common"]);

  return [
    {
      icon: <Home size={20} />,
      url: ROUTES.home.ui.root,
      label: t("common:navigation.home"),
    },
    {
      icon: <NotebookText size={20} />,
      url: ROUTES.trainingWords.ui.root,
      label: t("common:navigation.trainingWords"),
    },
    {
      icon: <Gamepad2 size={20} />,
      url: ROUTES.trainingGames.ui.root,
      label: t("common:navigation.trainingGames"),
    },
  ];
};
