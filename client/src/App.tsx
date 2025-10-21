import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import BookReader from "@/pages/book-reader";
import ModeSelect from "./pages/mode-select";
import NotFound from "@/pages/not-found";
import Subscribe from "@/pages/subscribe";
import Landing from "@/pages/landing";
import { AccessControl } from "@/components/AccessControl";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import gtgCover from '@assets/G2G Image/GTG 0.jpg';
import mttCover from '@assets/MTT Image/MTT 1 Title.jpg';
import hereCover from '@assets/H Image/H 3.jpg';

function LibraryContent() {
  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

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
        {/* Header with logout */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-3 text-white text-center drop-shadow-lg">Kids Interactive Books</h1>
            <p className="text-orange-100 text-center drop-shadow">Beautiful read-aloud children's books with interactive features</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="bg-white/10 hover:bg-white/20 text-white border-white/30"
            data-testid="button-logout-library"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
        
        {/* Bookshelf container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mt-12">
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

// Smart home route that shows appropriate page based on auth state
function Home() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    const checkUserAccess = async () => {
      if (isLoading) return;

      // Not logged in - show landing
      if (!user) {
        setHasAccess(null);
        return;
      }

      // Logged in - check if they have access
      try {
        const response = await fetch('/api/check-access');
        const data = await response.json();
        
        if (data.hasAccess) {
          // Has access - redirect to library
          setLocation('/library');
        } else {
          // No access - show subscribe page
          setHasAccess(false);
        }
      } catch (error) {
        console.error('Access check error:', error);
        setHasAccess(false);
      }
    };

    checkUserAccess();
  }, [user, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-book-cream to-amber-50">
        <Loader2 className="w-8 h-8 animate-spin text-book-blue" />
      </div>
    );
  }

  // Not logged in - show landing
  if (!user) {
    return <Landing />;
  }

  // Logged in but no access - show subscribe
  if (hasAccess === false) {
    return <Subscribe />;
  }

  // Checking access
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-book-cream to-amber-50">
      <Loader2 className="w-8 h-8 animate-spin text-book-blue" />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/subscribe" component={Subscribe} />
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
