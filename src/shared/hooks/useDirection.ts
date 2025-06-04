import { useEffect, useState } from "react";
import { Language, RTL_LANGUAGES } from "../constants";

type Direction = "ltr" | "rtl";

export const useDirection = () => {
  const [direction, setDirection] = useState<Direction>();

  const updateDirection = (lang: Language) => {
    const dir = RTL_LANGUAGES.includes(lang) ? "rtl" : "ltr";
    document.documentElement.dir = dir;

    setDirection(dir);
  };

  useEffect(() => {
    const dir = (document.documentElement.dir || "ltr") as Direction;
    setDirection(dir);
  }, []);

  return { direction, updateDirection };
};
