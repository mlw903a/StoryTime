import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import BookReader from "@/pages/book-reader";
import ModeSelect from "./pages/mode-select";
import NotFound from "@/pages/not-found";
import gtgCover from '@assets/G2G Image/GTG 0.jpg';
import mttCover from '@assets/MTT Image/MTT 1 Title.jpg';
import hereCover from '@assets/H Image/H 0 C.jpg';

function Home() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-3 text-foreground text-center">Kids Interactive Books</h1>
        <p className="text-muted-foreground mb-12 text-center">Beautiful read-aloud children's books with interactive features</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <a 
            href="/book/good-to-go/mode-select" 
            className="group block bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            data-testid="link-good-to-go-book"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={gtgCover} 
                alt="Good to Go book cover" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 bg-card">
              <h2 className="text-xl font-bold text-foreground">Good to Go</h2>
            </div>
          </a>

          <a 
            href="/book/mtt/mode-select" 
            className="group block bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            data-testid="link-mtt-book"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={mttCover} 
                alt="My Tiny Tiger book cover" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 bg-card">
              <h2 className="text-xl font-bold text-foreground">My Tiny Tiger</h2>
            </div>
          </a>

          <a 
            href="/book/here/mode-select" 
            className="group block bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            data-testid="link-here-book"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={hereCover} 
                alt="Here book cover" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 bg-card">
              <h2 className="text-xl font-bold text-foreground">Here</h2>
            </div>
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
