import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { AppDataProvider } from "@/lib/AppDataContext";
import { ThemeApplier } from "@/components/ThemeApplier";
import { UnlockCelebration } from "@/components/UnlockCelebration";

import { HomeScreen } from "@/pages/HomeScreen";
import { BillsScreen } from "@/pages/BillsScreen";
import { DailyTab } from "@/pages/DailyTab";
import { LearnTab } from "@/pages/LearnTab";
import { SettingsScreen } from "@/pages/SettingsScreen";
import { ProfilePage } from "@/pages/ProfilePage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomeScreen} />
      <Route path="/bills" component={BillsScreen} />
      <Route path="/daily" component={DailyTab} />
      <Route path="/learn" component={LearnTab} />
      <Route path="/settings" component={SettingsScreen} />
      <Route path="/profile" component={ProfilePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppDataProvider>
          <ThemeApplier />
          <UnlockCelebration />
          <Toaster />
          <Router />
        </AppDataProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
