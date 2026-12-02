import { useCallback, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import StarfieldCanvas from "./components/space/StarfieldCanvas";
import OrbitCursor from "./components/space/OrbitCursor";
import SpaceshipNavigator from "./components/space/SpaceshipNavigator";
import Preloader from "./components/layout/Preloader";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AssistantWidget from "./components/assistant/AssistantWidget";
import HomePage from "./pages/HomePage";
import ProjectDetailPage from "./pages/ProjectDetailPage";

export default function App() {
  const [revealStarted, setRevealStarted] = useState(false);

  const handleRevealStart = useCallback(() => {
    setRevealStarted(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setRevealStarted(true);
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <StarfieldCanvas />
          <OrbitCursor />
          <Preloader
            onRevealStart={handleRevealStart}
            onComplete={handlePreloaderComplete}
          />
          <Navbar introDone={revealStarted} />
          <SpaceshipNavigator introDone={revealStarted} />

          <Routes>
            <Route path="/" element={<HomePage revealActive={revealStarted} />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="*" element={<HomePage revealActive={revealStarted} />} />
          </Routes>

          <Footer />

          {/* Phase 8 — floating assistant. Rendered last so it sits above the
              page layers; it never wraps or alters the sections themselves. */}
          <AssistantWidget />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
