import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Page } from "@/pages/Page";
import { ServerInterface } from "@/pages/ServerInterface";
import { QRCode } from "@/pages/QRCode";

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={Page} />
      <Route path="/server" component={ServerInterface} />
      <Route path="/qr" component={QRCode} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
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
