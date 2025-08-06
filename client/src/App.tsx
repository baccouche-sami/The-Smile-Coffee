import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Page } from "@/pages/Page";
import { MenuPage } from "@/pages/MenuPage";
import { OrderConfirmation } from "@/pages/OrderConfirmation";
import { ServerRequest } from "@/pages/ServerRequest";

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={Page} />
      <Route path="/menu/:category">
        {(params) => <MenuPage category={decodeURIComponent(params.category)} />}
      </Route>
      <Route path="/order-confirmation" component={OrderConfirmation} />
      <Route path="/server-request" component={ServerRequest} />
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
