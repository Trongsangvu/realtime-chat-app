import { Route, Routes } from "react-router-dom";
import { ChatProvider } from "../context/ChatContext";
import { Home } from "../pages/Home";
import { HowItWorksPage } from "../pages/HowItWorksPage";
import { PrivacyPage } from "../pages/PrivacyPage";
import { Room } from "../pages/Room";
import { routes } from "./paths";

export const AppRoutes = () => (
  <Routes>
    <Route path={routes.home} element={<Home />} />
    <Route path={routes.howItWorks} element={<HowItWorksPage />} />
    <Route path={routes.privacy} element={<PrivacyPage />} />
    <Route
      path={routes.room}
      element={
        <ChatProvider>
          <Room />
        </ChatProvider>
      }
    />
  </Routes>
);
