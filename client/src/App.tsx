import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Randomizer from "@/pages/randomizer";
import Challenges from "@/pages/challenges";
import Profile from "@/pages/profile";
import Leaderboard from "@/pages/leaderboard";
import Multiplayer from "@/pages/multiplayer";
import DeckOfFate from "@/pages/deck-of-fate";
import Navbar from "@/components/Navbar";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-gaming-slate to-gaming-dark">
      {isAuthenticated && <Navbar />}
      <Switch>
        {isLoading || !isAuthenticated ? (
          <Route path="/" component={Landing} />
        ) : (
          <>
            <Route path="/" component={Home} />
            <Route path="/randomizer" component={Randomizer} />
            <Route path="/challenges" component={Challenges} />
            <Route path="/profile" component={Profile} />
            <Route path="/leaderboard" component={Leaderboard} />
            <Route path="/multiplayer" component={Multiplayer} />
            <Route path="/deck-of-fate" component={DeckOfFate} />
          </>
        )}
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
