import { NavLink, Navigate, Route, Routes, Link, useLocation } from "react-router-dom";
import { Shell } from "@forgefront/ui-components";
import { useLearner } from "./state";
import { OnboardingPage } from "./pages/OnboardingPage";
import { HomePage } from "./pages/HomePage";
import { LessonPage } from "./pages/LessonPage";
import { SettingsPage } from "./pages/SettingsPage";
import { ProgressPage } from "./pages/ProgressPage";

export default function App() {
  const { snapshot, i18n, ready, manifest } = useLearner();
  const location = useLocation();
  if (!ready) return <div style={{ padding: 24 }}>Loading…</div>;

  const brand = i18n.t("app.title");
  const moduleParam = new URLSearchParams(location.search).get("module");

  const sidebar = snapshot.onboardingComplete ? (
    <nav className="side-nav" data-testid="ff-side-nav">
      <NavLink
        to="/"
        end
        data-testid="ff-nav-home"
        className={() =>
          location.pathname === "/" && !moduleParam ? "side-link active" : "side-link"
        }
      >
        {i18n.t("nav.home")}
      </NavLink>
      {manifest.modules.map((mod) => (
        <NavLink
          key={mod.id}
          to={`/?module=${mod.id}`}
          data-testid={`ff-nav-module-${mod.id}`}
          className={() =>
            location.pathname === "/" && moduleParam === mod.id
              ? "side-link active"
              : "side-link"
          }
        >
          {i18n.t(mod.titleKey)}
        </NavLink>
      ))}
      <div className="side-sep" />
      <NavLink
        to="/progress"
        data-testid="ff-nav-progress"
        className={({ isActive }) => (isActive ? "side-link active" : "side-link")}
      >
        {i18n.t("nav.progress")}
      </NavLink>
      <NavLink
        to="/settings"
        data-testid="ff-nav-settings"
        className={({ isActive }) => (isActive ? "side-link active" : "side-link")}
      >
        {i18n.t("nav.settings")}
      </NavLink>
    </nav>
  ) : (
    <p className="side-muted">{i18n.t("nav.onboardingHint")}</p>
  );

  return (
    <Shell
      brand={brand}
      sidebar={sidebar}
      topRight={
        snapshot.onboardingComplete ? (
          <Link to="/settings" className="top-link">
            {i18n.t("nav.settings")}
          </Link>
        ) : undefined
      }
    >
      {!snapshot.onboardingComplete ? (
        <OnboardingPage />
      ) : (
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </Shell>
  );
}
