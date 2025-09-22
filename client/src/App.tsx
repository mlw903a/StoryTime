import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import BookReader from "@/pages/book-reader";
import ModeSelect from "./pages/mode-select";
import NotFound from "@/pages/not-found";

function Home() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-foreground">Kids Interactive Books</h1>
        <p className="text-muted-foreground mb-8">Beautiful read-aloud children's books with interactive features</p>
        <div className="space-y-4">
          <a 
            href="/book/good-to-go/mode-select" 
            className="block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            data-testid="link-good-to-go-book"
          >
            Read "Good to Go"
          </a>
          <a 
            href="/book/mtt/mode-select" 
            className="block bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
            data-testid="link-mtt-book"
          >
            Read "My Tiny Tiger"
          </a>
          <a 
            href="/book/here/mode-select" 
            className="block bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            data-testid="link-here-book"
          >
            Read "Here"
          </a>
        </div>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/book/:slug/mode-select" component={ModeSelect} />
      <Route path="/book/:slug/read/:mode" component={BookReader} />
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
