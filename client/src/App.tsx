import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Randomizer from "@/pages/randomizer";
import Challenges from "@/pages/challenges";
import Navbar from "@/components/Navbar";

function Router() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-gaming-slate to-gaming-dark">
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/randomizer" component={Randomizer} />
        <Route path="/challenges" component={Challenges} />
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
