import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import BookReader from "@/pages/book-reader";
import ModeSelect from "./pages/mode-select";
import NotFound from "@/pages/not-found";
import Subscribe from "@/pages/subscribe";
import { AccessControl } from "@/components/AccessControl";
import gtgCover from '@assets/G2G Image/GTG 0.jpg';
import mttCover from '@assets/MTT Image/MTT 1 Title.jpg';
import hereCover from '@assets/H Image/H 3.jpg';

function LibraryContent() {
  return (
    <div className="min-h-screen p-8 relative overflow-hidden" style={{
      background: 'linear-gradient(180deg, #8B4513 0%, #654321 50%, #4A3520 100%)',
    }}>
      {/* Wood grain texture overlay */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `repeating-linear-gradient(
          90deg,
          transparent,
          transparent 2px,
          rgba(139, 69, 19, 0.4) 2px,
          rgba(139, 69, 19, 0.4) 4px
        )`,
      }}></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h1 className="text-4xl font-bold mb-3 text-white text-center drop-shadow-lg">Kids Interactive Books</h1>
        <p className="text-orange-100 mb-12 text-center drop-shadow">Beautiful read-aloud children's books with interactive features</p>
        
        {/* Bookshelf container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {/* Good to Go book with shelf */}
          <div className="relative pb-8">
            <a 
              href="/book/good-to-go/mode-select" 
              className="group block rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 relative mb-2"
              style={{
                boxShadow: '0 8px 16px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))',
              }}
              data-testid="link-good-to-go-book"
            >
              <div className="aspect-[3/4] overflow-hidden bg-white">
                <img 
                  src={gtgCover} 
                  alt="Good to Go book cover" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </a>
            {/* Individual shelf */}
            <div className="absolute bottom-0 left-0 right-0 h-12" style={{
              background: 'linear-gradient(180deg, #6B4423 0%, #5A3A1F 50%, #4A2F18 100%)',
              boxShadow: '0 -2px 8px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
            }}></div>
          </div>

          {/* My Tiny Tiger book with shelf */}
          <div className="relative pb-8">
            <a 
              href="/book/mtt/mode-select" 
              className="group block rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 relative mb-2"
              style={{
                boxShadow: '0 8px 16px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))',
              }}
              data-testid="link-mtt-book"
            >
              <div className="aspect-[3/4] overflow-hidden bg-white">
                <img 
                  src={mttCover} 
                  alt="My Tiny Tiger book cover" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </a>
            {/* Individual shelf */}
            <div className="absolute bottom-0 left-0 right-0 h-12" style={{
              background: 'linear-gradient(180deg, #6B4423 0%, #5A3A1F 50%, #4A2F18 100%)',
              boxShadow: '0 -2px 8px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
            }}></div>
          </div>

          {/* Here book with shelf */}
          <div className="relative pb-8">
            <a 
              href="/book/here/mode-select" 
              className="group block rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 relative mb-2"
              style={{
                boxShadow: '0 8px 16px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))',
              }}
              data-testid="link-here-book"
            >
              <div className="aspect-[3/4] overflow-hidden bg-white">
                <img 
                  src={hereCover} 
                  alt="Here book cover" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </a>
            {/* Individual shelf */}
            <div className="absolute bottom-0 left-0 right-0 h-12" style={{
              background: 'linear-gradient(180deg, #6B4423 0%, #5A3A1F 50%, #4A2F18 100%)',
              boxShadow: '0 -2px 8px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
            }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Library() {
  return (
    <AccessControl>
      <LibraryContent />
    </AccessControl>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Subscribe} />
      <Route path="/library" component={Library} />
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
