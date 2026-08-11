import { Navigate, Route, Routes, Link } from "react-router-dom";
import { Shell, Button } from "@forgefront/ui-components";
import { useLearner } from "./state";
import { OnboardingPage } from "./pages/OnboardingPage";
import { HomePage } from "./pages/HomePage";
import { LessonPage } from "./pages/LessonPage";
import { SettingsPage } from "./pages/SettingsPage";
import { ProgressPage } from "./pages/ProgressPage";

export default function App() {
  const { snapshot, i18n, ready } = useLearner();
  if (!ready) return <div style={{ padding: 24 }}>Loading…</div>;

  const brand = i18n.t("app.title");

  return (
    <Shell
      brand={brand}
      nav={
        snapshot.onboardingComplete ? (
          <nav style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
            <Link to="/" data-testid="ff-nav-home">
              {i18n.t("nav.home")}
            </Link>
            <Link to="/progress" data-testid="ff-nav-progress">
              {i18n.t("nav.progress")}
            </Link>
            <Link to="/settings" data-testid="ff-nav-settings">
              {i18n.t("nav.settings")}
            </Link>
          </nav>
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
      <footer
        style={{ marginTop: 40, color: "var(--ff-text-muted)", fontSize: 12 }}
        data-testid="ff-footer"
      >
        ForgeFront Systems · category id smoke-app · v0.1.0
        <div style={{ marginTop: 8 }}>
          <Button variant="ghost" testId="ff-placeholder-art" onClick={() => undefined}>
            {i18n.t("app.placeholderArt")}
          </Button>
        </div>
      </footer>
    </Shell>
  );
}
