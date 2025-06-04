import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./shared/components";
import { AppRoutes } from "./routes";
import { useDirection } from "./shared/hooks";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { Language } from "./shared/constants";

function App() {
  const { i18n } = useTranslation();
  const { updateDirection } = useDirection();

  useEffect(() => {
    updateDirection(i18n.language as Language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <BrowserRouter>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <AppRoutes />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
