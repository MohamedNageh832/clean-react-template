import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "./shared/constants";
import { MainLayout } from "./shared/layout";
import { useTranslationLoader } from "./shared/hooks";

const HomePage = lazy(() => import("@/shared/pages/HomePage"));
const NotFoundPage = lazy(() => import("@/shared/pages/NotFoundPage"));

export const AppRoutes = () => {
  const translationLoaded = useTranslationLoader();

  if (!translationLoaded) return null;

  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path={ROUTES.home.ui.root} element={<HomePage />} />
      </Route>

      <Route path="/not-found" element={<NotFoundPage />} />
      <Route
        path="*"
        element={<Navigate to={ROUTES.error.ui.notFound} replace />}
      />
    </Routes>
  );
};
