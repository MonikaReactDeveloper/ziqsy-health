import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Article from "@/pages/article";
import NotFound from "@/pages/not-found";
import Join from "./pages/join";
import ArticleDetail from "./pages/article-detail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
        <Route path="/joinus" component={Join} />
      <Route path="/article" component={Article} />
        <Route path="/articledetail" component={ArticleDetail} />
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