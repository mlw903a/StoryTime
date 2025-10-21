import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Volume2, BookOpen, ChevronLeft, LogOut } from 'lucide-react';

export type ReadingMode = 'listen-and-read' | 'read-by-myself';

interface ReadingModeSelectorProps {
  onModeSelect: (mode: ReadingMode) => void;
  bookTitle: string;
  bookSlug?: string;
}

export function ReadingModeSelector({ onModeSelect, bookTitle, bookSlug }: ReadingModeSelectorProps) {
  // Books without audio (only read-by-myself mode available)
  const audioOnlyBooks = ['here'];
  const hasAudio = !audioOnlyBooks.includes(bookSlug || '');
  
  const handleLogout = () => {
    window.location.href = '/api/logout';
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-cream-50 flex items-center justify-center p-4 relative">
      {/* Back button for all books - with edge buffer */}
      <div className="absolute top-8 left-8 z-30">
        <Button
          variant="outline"
          size="icon"
          onClick={() => window.history.back()}
          className="w-10 h-10 rounded-full bg-white/90 shadow-lg hover:scale-105 transition-transform backdrop-blur-sm"
          data-testid="button-back-mode-select"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
      </div>
      
      {/* Logout button */}
      <div className="absolute top-8 right-8 z-30">
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="bg-white/90 shadow-lg backdrop-blur-sm"
          data-testid="button-logout-mode-select"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
      
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-primary mb-2">{bookTitle}</h1>
          <p className="text-xl text-muted-foreground">How would you like to read this book?</p>
        </div>

        {/* Mode Selection Cards */}
        <div className={`grid ${hasAudio ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-md mx-auto'} gap-6`}>
          {/* Listen & Read Mode - Only show for books with audio */}
          {hasAudio && (
            <Card 
              className="hover:scale-105 transition-transform cursor-pointer border-2 hover:border-primary"
              onClick={() => onModeSelect('listen-and-read')}
              data-testid="button-listen-and-read"
            >
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <Volume2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-primary">🔊 Listen & Read</h3>
              <p className="text-muted-foreground">
                Hear the story narrated as you follow along. Perfect for bedtime stories and learning to read.
              </p>
              <Button 
                size="lg" 
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  onModeSelect('listen-and-read');
                }}
              >
                Start Listening
              </Button>
            </CardContent>
          </Card>
          )}

          {/* Read by Myself Mode */}
          <Card 
            className="hover:scale-105 transition-transform cursor-pointer border-2 hover:border-primary"
            onClick={() => onModeSelect('read-by-myself')}
            data-testid="button-read-by-myself"
          >
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-semibold text-secondary">📖 Read by Myself</h3>
              <p className="text-muted-foreground">
                Read silently at your own pace. Great for independent reading and quiet time.
              </p>
              <Button 
                size="lg" 
                variant="secondary" 
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  onModeSelect('read-by-myself');
                }}
              >
                Start Reading
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <p className="text-sm text-muted-foreground mt-8">
          You can always change your reading mode by going back to the beginning.
        </p>
      </div>
    </div>
  );
}