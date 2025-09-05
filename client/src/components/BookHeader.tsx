import { ArrowLeft, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BookHeaderProps {
  title: string;
  currentPage: number;
  totalPages: number;
  onBack: () => void;
  onSettings?: () => void;
  visible: boolean;
}

export function BookHeader({ 
  title, 
  currentPage, 
  totalPages, 
  onBack, 
  onSettings, 
  visible 
}: BookHeaderProps) {
  return (
    <div 
      className={`absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-background/90 to-transparent p-4 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
      }`}
      data-testid="book-header"
    >
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-card shadow-lg hover:scale-105 transition-transform"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">{title}</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm font-medium text-muted-foreground bg-card px-3 py-1 rounded-full shadow-sm">
            <span data-testid="text-page-current">{currentPage}</span> / <span data-testid="text-page-total">{totalPages}</span>
          </div>
          {onSettings && (
            <Button
              variant="outline"
              size="icon"
              onClick={onSettings}
              className="w-10 h-10 rounded-full bg-card shadow-lg hover:scale-105 transition-transform"
              data-testid="button-settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
