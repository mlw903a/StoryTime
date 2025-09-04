import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Book, BookPage } from '@shared/schema';
import { useAudio } from '@/hooks/useAudio';
import { useGestures } from '@/hooks/useGestures';
import { BookHeader } from './BookHeader';
import { AudioControls } from './AudioControls';
import { SettingsPanel } from './SettingsPanel';
import { Skeleton } from '@/components/ui/skeleton';
import page1Image from '@assets/Good to go Draft format 5 single pages_Page_04_1757014070841.jpg';
import page2Image from '@assets/Good to go Draft format 5 single pages_Page_05_1757014070834.jpg';
import page3Image from '@assets/Good to go Draft format 5 single pages_Page_06_1757014070831.jpg';

interface BookViewerProps {
  bookSlug: string;
}

// Placeholder audio URLs - in production these would be real audio files
const placeholderAudioUrls = [
  'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmIZBSWK3vLNeSgKJ37J8N2QOQkUXrDpzkdFCgeZ4PTuhDYJGWWy5dCUQAoYZ7zr3EZCCD2HwOF8HwgmZcT',
  'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmIZBSWK3vLNeSgKJ37J8N2QOQkUXrDpzkdFCgeZ4PTuhDYJGWWy5dCUQAoYZ7zr3EZCCD2HwOF8HwgmZcT',
  'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmIZBSWK3vLNeSgKJ37J8N2QOQkUXrDpzkdFCgeZ4PTuhDYJGWWy5dCUQAoYZ7zr3EZCCD2HwOF8HwgmZcT',
];

// Map uploaded images to pages
const pageImages = [page1Image, page2Image, page3Image];

export function BookViewer({ bookSlug }: BookViewerProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [showText, setShowText] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [lastInteraction, setLastInteraction] = useState(Date.now());

  // Fetch book data
  const { data: book, isLoading: bookLoading } = useQuery<Book>({
    queryKey: ['/api/books', bookSlug],
  });

  const { data: pages = [], isLoading: pagesLoading } = useQuery<BookPage[]>({
    queryKey: ['/api/books/slug', bookSlug, 'pages'],
    enabled: !!book,
  });

  const isLoading = bookLoading || pagesLoading;
  const currentPageData = pages[currentPage - 1];
  const currentAudioUrl = currentPageData ? placeholderAudioUrls[currentPage - 1] : undefined;

  // Audio hook
  const audioState = useAudio(currentAudioUrl);

  // Auto-hide controls
  useEffect(() => {
    const timer = setTimeout(() => {
      if (Date.now() - lastInteraction > 3000) {
        setControlsVisible(false);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [lastInteraction]);

  // Handle interaction
  const handleInteraction = useCallback(() => {
    setLastInteraction(Date.now());
    if (!controlsVisible) {
      setControlsVisible(true);
    }
  }, [controlsVisible]);

  // Auto-advance when audio ends
  useEffect(() => {
    if (!audioState.isPlaying && audioState.progress === 1 && autoAdvance && currentPage < pages.length) {
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
      }, 1000);
    }
  }, [audioState.isPlaying, audioState.progress, autoAdvance, currentPage, pages.length]);

  // Page navigation
  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= pages.length) {
      setCurrentPage(page);
      audioState.pause();
    }
  }, [pages.length, audioState]);

  const prevPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const nextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  // Gesture handlers
  const { handleTouchStart, handleTouchEnd, handleTouchCancel } = useGestures({
    onSwipeLeft: nextPage,
    onSwipeRight: prevPage,
    onTap: handleInteraction,
  });

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          prevPage();
          break;
        case 'ArrowRight':
          e.preventDefault();
          nextPage();
          break;
        case ' ':
          e.preventDefault();
          audioState.togglePlayPause();
          break;
        case 'Escape':
          if (settingsVisible) {
            setSettingsVisible(false);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [prevPage, nextPage, audioState, settingsVisible]);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading your book...</p>
        </div>
      </div>
    );
  }

  if (!book || pages.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Book not found</h2>
          <p className="text-muted-foreground">The requested book could not be loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full flex flex-col bg-background overflow-hidden">
      
      {/* Header */}
      <BookHeader
        title={book.title}
        currentPage={currentPage}
        totalPages={pages.length}
        onBack={() => window.history.back()}
        onSettings={() => setSettingsVisible(true)}
        visible={controlsVisible}
      />

      {/* Main book content */}
      <div 
        className="flex-1 relative overflow-hidden bg-background"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        onClick={handleInteraction}
        data-testid="book-content"
      >
        {/* Book page */}
        <div className="relative w-full h-full flex items-center justify-center p-4">
          <div className="max-w-4xl w-full aspect-[4/3] bg-card rounded-2xl shadow-2xl overflow-hidden">
            {currentPageData ? (
              <img 
                src={pageImages[currentPage - 1]}
                alt={currentPageData.altText || `Page ${currentPage}`}
                className="w-full h-full object-contain"
                data-testid={`img-page-${currentPage}`}
                style={{ userSelect: 'none', WebkitUserDrag: 'none' }}
              />
            ) : (
              <Skeleton className="w-full h-full" />
            )}
          </div>
        </div>

        {/* Page text overlay (if enabled) */}
        {showText && currentPageData?.text && (
          <div className="absolute bottom-20 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
            <p className="text-sm leading-relaxed text-foreground">{currentPageData.text}</p>
          </div>
        )}

        {/* Touch areas for navigation */}
        <div 
          className="absolute left-0 top-0 w-1/4 h-full z-10 cursor-pointer"
          onClick={prevPage}
          data-testid="touch-area-prev"
        />
        <div 
          className="absolute right-0 top-0 w-1/4 h-full z-10 cursor-pointer"
          onClick={nextPage}
          data-testid="touch-area-next"
        />
      </div>

      {/* Audio Controls */}
      <AudioControls
        audioState={audioState}
        currentPage={currentPage}
        totalPages={pages.length}
        autoAdvance={autoAdvance}
        visible={controlsVisible}
        onTogglePlayPause={audioState.togglePlayPause}
        onSeek={audioState.seekByProgress}
        onSkipTime={audioState.skipTime}
        onToggleMute={audioState.toggleMute}
        onPrevPage={prevPage}
        onNextPage={nextPage}
        onToggleAutoAdvance={() => setAutoAdvance(!autoAdvance)}
      />

      {/* Settings Panel */}
      <SettingsPanel
        visible={settingsVisible}
        autoAdvance={autoAdvance}
        showText={showText}
        playbackSpeed={playbackSpeed}
        onClose={() => setSettingsVisible(false)}
        onToggleAutoAdvance={() => setAutoAdvance(!autoAdvance)}
        onToggleShowText={() => setShowText(!showText)}
        onPlaybackSpeedChange={setPlaybackSpeed}
      />
    </div>
  );
}
