import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { QuizProgressProvider } from "./contexts/QuizProgressContext";
import { AchievementsProvider } from "./contexts/AchievementsContext";
import { ActivityLogProvider } from "./contexts/ActivityLogContext";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <QuizProgressProvider>
        <AchievementsProvider>
          <ActivityLogProvider>
            <App />
          </ActivityLogProvider>
        </AchievementsProvider>
      </QuizProgressProvider>
    </BrowserRouter>
  </StrictMode>
);
