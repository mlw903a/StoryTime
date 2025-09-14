import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Book, BookPage } from '@shared/schema';
import { useAudio } from '@/hooks/useAudio';
import { useGestures } from '@/hooks/useGestures';
import { BookHeader } from './BookHeader';
import { AudioControls } from './AudioControls';
import { SettingsPanel } from './SettingsPanel';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ReadingMode } from './ReadingModeSelector';
import { RotateCcw } from 'lucide-react';
import page0Image from '@assets/G2G Image/G2G 0.jpg';
import page1Image from '@assets/G2G Image/G2G 1.jpg';
import page2Image from '@assets/G2G Image/G2G 2.jpg';
import page3Image from '@assets/G2G Image/G2G 3.jpg';
import page4Image from '@assets/G2G Image/G2G 4.jpg';
import page5Image from '@assets/G2G Image/G2G 5.jpg';
import page6Image from '@assets/G2G Image/G2G 6.jpg';
import page7Image from '@assets/G2G Image/G2G 7.jpg';
import page8Image from '@assets/G2G Image/G2G 8.jpg';
import page9Image from '@assets/G2G Image/G2G 9.jpg';
import page10Image from '@assets/G2G Image/G2G 10.jpg';
import page11Image from '@assets/G2G Image/G2G 11.jpg';
import page12Image from '@assets/G2G Image/G2G 12.jpg';
import page13Image from '@assets/G2G Image/G2G 13.jpg';
import page14Image from '@assets/G2G Image/G2G 14.jpg';
import page15Image from '@assets/G2G Image/G2G 15.jpg';
import page16Image from '@assets/G2G Image/G2G 16.jpg';
import page17Image from '@assets/G2G Image/G2G 17.jpg';
import page18Image from '@assets/G2G Image/G2G 18.jpg';
import page19Image from '@assets/G2G Image/G2G 19.jpg';
import page20Image from '@assets/G2G Image/G2G 20.jpg';
import page21Image from '@assets/G2G Image/G2G 21.jpg';
import page22Image from '@assets/G2G Image/G2G 22.jpg';
import page23Image from '@assets/G2G Image/G2G 23.jpg';
import page24Image from '@assets/G2G Image/G2G 24.jpg';
import page25Image from '@assets/G2G Image/G2G 25.jpg';
import page26Image from '@assets/G2G Image/G2G 26.jpg';
import page0Audio from '@assets/G2G Audio/G2G 0.wav';
import page1Audio from '@assets/G2G Audio/G2G 1.wav';
import page2Audio from '@assets/G2G Audio/G2G 2.wav';
import page3Audio from '@assets/G2G Audio/G2G 3.wav';
import page4Audio from '@assets/G2G Audio/G2G 4.wav';
import page5Audio from '@assets/G2G Audio/G2G 5.wav';
import page6Audio from '@assets/G2G Audio/G2G 6.wav';
import page7Audio from '@assets/G2G Audio/G2G 7.wav';
import page8Audio from '@assets/G2G Audio/G2G 8.wav';
import page9Audio from '@assets/G2G Audio/G2G 9.wav';
import page10Audio from '@assets/G2G Audio/G2G 10.wav';
import page11Audio from '@assets/G2G Audio/G2G 11.wav';
import page12Audio from '@assets/G2G Audio/G2G 12.wav';
import page13Audio from '@assets/G2G Audio/G2G 13.wav';
import page14Audio from '@assets/G2G Audio/G2G 14.wav';
import page15Audio from '@assets/G2G Audio/G2G 15.wav';
import page16Audio from '@assets/G2G Audio/G2G 16.wav';
import page17Audio from '@assets/G2G Audio/G2G 17.wav';
import page18Audio from '@assets/G2G Audio/G2G 18.wav';
import page19Audio from '@assets/G2G Audio/G2G 19.wav';
import page20Audio from '@assets/G2G Audio/G2G 20.wav';
import page21Audio from '@assets/G2G Audio/G2G 21.wav';
import page22Audio from '@assets/G2G Audio/G2G 22.wav';
import page23Audio from '@assets/G2G Audio/G2G 23.wav';
import page24Audio from '@assets/G2G Audio/G2G 24.wav';
import page25Audio from '@assets/G2G Audio/G2G 25.wav';
import page26Audio from '@assets/G2G Audio/G2G 26.wav';

// MTT Images - pages 1-39
import mtt1Image from '@assets/MTT Image/MTT 1.jpg';
import mtt2Image from '@assets/MTT Image/MTT 2.jpg';
import mtt3Image from '@assets/MTT Image/MTT 3.jpg';
import mtt4Image from '@assets/MTT Image/MTT 4.jpg';
import mtt5Image from '@assets/MTT Image/MTT 5.jpg';
import mtt6Image from '@assets/MTT Image/MTT 6.jpg';
import mtt7Image from '@assets/MTT Image/MTT 7.jpg';
import mtt8Image from '@assets/MTT Image/MTT 8.jpg';
import mtt9Image from '@assets/MTT Image/MTT 9.jpg';
import mtt10Image from '@assets/MTT Image/MTT 10.jpg';
import mtt11Image from '@assets/MTT Image/MTT 11.jpg';
import mtt12Image from '@assets/MTT Image/MTT 12.jpg';
import mtt13Image from '@assets/MTT Image/MTT 13.jpg';
import mtt14Image from '@assets/MTT Image/MTT 14.jpg';
import mtt15Image from '@assets/MTT Image/MTT 15.jpg';
import mtt16Image from '@assets/MTT Image/MTT 16.jpg';
import mtt17Image from '@assets/MTT Image/MTT 17.jpg';
import mtt18Image from '@assets/MTT Image/MTT 18.jpg';
import mtt19Image from '@assets/MTT Image/MTT 19.jpg';
import mtt20Image from '@assets/MTT Image/MTT 20.jpg';
import mtt21Image from '@assets/MTT Image/MTT 21.jpg';
import mtt22Image from '@assets/MTT Image/MTT 22.jpg';
import mtt23Image from '@assets/MTT Image/MTT 23.jpg';
import mtt24Image from '@assets/MTT Image/MTT 24.jpg';
import mtt25Image from '@assets/MTT Image/MTT 25.jpg';
import mtt26Image from '@assets/MTT Image/MTT 26.jpg';
import mtt27Image from '@assets/MTT Image/MTT 27.jpg';
import mtt28Image from '@assets/MTT Image/MTT 28.jpg';
import mtt29Image from '@assets/MTT Image/MTT 29.jpg';
import mtt30Image from '@assets/MTT Image/MTT 30.jpg';
import mtt31Image from '@assets/MTT Image/MTT 31.jpg';
import mtt32Image from '@assets/MTT Image/MTT 32.jpg';
import mtt33Image from '@assets/MTT Image/MTT 33.jpg';
import mtt34Image from '@assets/MTT Image/MTT 34.jpg';
import mtt35Image from '@assets/MTT Image/MTT 35.jpg';
import mtt36Image from '@assets/MTT Image/MTT 36.jpg';
import mtt37Image from '@assets/MTT Image/MTT 37.jpg';
import mtt38Image from '@assets/MTT Image/MTT 38.jpg';

// MTT Audio files
import mtt1Audio from '@assets/MTT Audio/MTT 1.wav';
import mtt2Audio from '@assets/MTT Audio/MTT 2.wav';
import mtt3Audio from '@assets/MTT Audio/MTT 3.wav';
import mtt4Audio from '@assets/MTT Audio/MTT 4.wav';
import mtt5Audio from '@assets/MTT Audio/MTT 5.wav';
import mtt6Audio from '@assets/MTT Audio/MTT 6.wav';
import mtt7Audio from '@assets/MTT Audio/MTT 7.wav';
import mtt8Audio from '@assets/MTT Audio/MTT 8.wav';
import mtt9Audio from '@assets/MTT Audio/MTT 9.wav';
import mtt10Audio from '@assets/MTT Audio/MTT 10.wav';
import mtt11Audio from '@assets/MTT Audio/MTT 11.wav';
import mtt12Audio from '@assets/MTT Audio/MTT 12.wav';
import mtt13Audio from '@assets/MTT Audio/MTT 13.wav';
import mtt14Audio from '@assets/MTT Audio/MTT 14.wav';
import mtt15Audio from '@assets/MTT Audio/MTT 15.wav';
import mtt16Audio from '@assets/MTT Audio/MTT 16.wav';
import mtt17Audio from '@assets/MTT Audio/MTT 17.wav';
import mtt18Audio from '@assets/MTT Audio/MTT 18.wav';
import mtt20Audio from '@assets/MTT Audio/MTT 20.wav';
import mtt21Audio from '@assets/MTT Audio/MTT 21.wav';
import mtt22Audio from '@assets/MTT Audio/MTT 22.wav';
import mtt23Audio from '@assets/MTT Audio/MTT 23.wav';
import mtt24Audio from '@assets/MTT Audio/MTT 24.wav';
import mtt25Audio from '@assets/MTT Audio/MTT 25.wav';
import mtt26Audio from '@assets/MTT Audio/MTT 26.wav';
import mtt27Audio from '@assets/MTT Audio/MTT 27.wav';
import mtt29Audio from '@assets/MTT Audio/MTT 29.wav';
import mtt30Audio from '@assets/MTT Audio/MTT 30.wav';
import mtt31Audio from '@assets/MTT Audio/MTT 31.wav';
import mtt32Audio from '@assets/MTT Audio/MTT 32.wav';
import mtt33Audio from '@assets/MTT Audio/MTT 33.wav';
import mtt34Audio from '@assets/MTT Audio/MTT 34.wav';
import mtt35Audio from '@assets/MTT Audio/MTT 35.wav';
import mtt36Audio from '@assets/MTT Audio/MTT 36.wav';
import mtt37Audio from '@assets/MTT Audio/MTT 37.wav';
import mtt38Audio from '@assets/MTT Audio/MTT 38.wav';

interface BookViewerProps {
  bookSlug: string;
  readingMode: ReadingMode;
}

// Book asset mappings
const bookAssets = {
  'good-to-go': {
    images: [
      page0Image, page1Image, page2Image, page3Image, page4Image, page5Image, page6Image, page7Image, page8Image, page9Image, page10Image,
      page11Image, page12Image, page13Image, page14Image, page15Image, page16Image, page17Image, page18Image, page19Image, page20Image,
      page21Image, page22Image, page23Image, page24Image, page25Image, page26Image
    ],
    audio: [
      page0Audio, page1Audio, page2Audio, page3Audio, page4Audio, page5Audio, page6Audio, page7Audio, page8Audio, page9Audio, page10Audio,
      page11Audio, page12Audio, page13Audio, page14Audio, page15Audio, page16Audio, page17Audio, page18Audio, page19Audio, page20Audio,
      page21Audio, page22Audio, page23Audio, page24Audio, page25Audio, page26Audio
    ]
  },
  'mtt': {
    images: [
      mtt1Image, mtt2Image, mtt3Image, mtt4Image, mtt5Image, mtt6Image, mtt7Image, mtt8Image, mtt9Image, mtt10Image,
      mtt11Image, mtt12Image, mtt13Image, mtt14Image, mtt15Image, mtt16Image, mtt17Image, mtt18Image, mtt19Image, mtt20Image,
      mtt21Image, mtt22Image, mtt23Image, mtt24Image, mtt25Image, mtt26Image, mtt27Image, mtt28Image, mtt29Image, mtt30Image,
      mtt31Image, mtt32Image, mtt33Image, mtt34Image, mtt35Image, mtt36Image, mtt37Image, mtt38Image
    ],
    audio: [
      mtt1Audio, mtt2Audio, mtt3Audio, mtt4Audio, mtt5Audio, mtt6Audio, mtt7Audio, mtt8Audio, mtt9Audio, mtt10Audio,
      mtt11Audio, mtt12Audio, mtt13Audio, mtt14Audio, mtt15Audio, mtt16Audio, mtt17Audio, mtt18Audio, null, mtt20Audio,
      mtt21Audio, mtt22Audio, mtt23Audio, mtt24Audio, mtt25Audio, mtt26Audio, mtt27Audio, null, mtt29Audio, mtt30Audio,
      mtt31Audio, mtt32Audio, mtt33Audio, mtt34Audio, mtt35Audio, mtt36Audio, mtt37Audio, mtt38Audio
    ]
  }
};

export function BookViewer({ bookSlug, readingMode }: BookViewerProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(readingMode === 'read-by-myself');
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(readingMode === 'listen-and-read');
  const [showText, setShowText] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [lastInteraction, setLastInteraction] = useState(Date.now());
  const [audioFinished, setAudioFinished] = useState(false);
  const [hasPlayedOnThisPage, setHasPlayedOnThisPage] = useState(false);

  // Fetch book data
  const { data: book, isLoading: bookLoading } = useQuery<Book>({
    queryKey: ['/api/books', bookSlug],
  });

  const { data: pages = [], isLoading: pagesLoading } = useQuery<BookPage[]>({
    queryKey: ['/api/books/slug', bookSlug, 'pages'],
    enabled: !!book,
  });

  const isLoading = bookLoading || pagesLoading;
  const currentPageData = pages[currentPage];
  // Get book assets based on slug
  const currentBookAssets = bookAssets[bookSlug as keyof typeof bookAssets] || bookAssets['good-to-go'];
  const pageImages = currentBookAssets.images;
  const audioUrls = currentBookAssets.audio;
  
  const currentAudioUrl = (readingMode === 'listen-and-read' && currentPageData && audioUrls[currentPage]) ? audioUrls[currentPage] : undefined;

  // Audio hook
  const audioState = useAudio(currentAudioUrl);

  // Auto-hide controls (only for read-by-myself mode)
  useEffect(() => {
    if (readingMode === 'read-by-myself') {
      const timer = setTimeout(() => {
        if (Date.now() - lastInteraction > 3000) {
          setControlsVisible(false);
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [lastInteraction, readingMode]);

  // Handle interaction
  const handleInteraction = useCallback(() => {
    setLastInteraction(Date.now());
    if (!controlsVisible) {
      setControlsVisible(true);
    }
  }, [controlsVisible]);

  // Auto-play audio when page changes in listen-and-read mode
  useEffect(() => {
    if (readingMode === 'listen-and-read' && currentAudioUrl && !hasPlayedOnThisPage) {
      // Small delay to ensure audio is ready
      const timer = setTimeout(() => {
        audioState.play();
        setAudioFinished(false);
        setHasPlayedOnThisPage(true);
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [readingMode, currentPage, currentAudioUrl, hasPlayedOnThisPage]);

  // Track when audio finishes and handle auto-advance
  useEffect(() => {
    if (readingMode === 'listen-and-read' && !audioState.isPlaying && audioState.progress === 1 && hasPlayedOnThisPage) {
      setAudioFinished(true);
      
      if (autoAdvance && currentPage < pages.length - 1) {
        setTimeout(() => {
          setCurrentPage(prev => prev + 1);
        }, 1000);
      }
    }
  }, [audioState.isPlaying, audioState.progress, autoAdvance, currentPage, pages.length, readingMode, hasPlayedOnThisPage]);

  // Reset audio state when page changes
  useEffect(() => {
    setAudioFinished(false);
    setHasPlayedOnThisPage(false);
  }, [currentPage]);

  // Page navigation
  const goToPage = useCallback((page: number) => {
    if (page >= 0 && page < pages.length) {
      setCurrentPage(page);
      if (readingMode === 'listen-and-read') {
        audioState.pause();
        setAudioFinished(false);
        setHasPlayedOnThisPage(false);
      }
    }
  }, [pages.length, audioState, readingMode]);

  const prevPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const nextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  // Play again functionality for listen-and-read mode
  const playAgain = useCallback(() => {
    if (currentAudioUrl) {
      audioState.seek(0);
      audioState.play();
      setAudioFinished(false);
    }
  }, [currentAudioUrl, audioState]);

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
        currentPage={currentPage + 1}
        totalPages={pages.length}
        onBack={() => window.history.back()}
        onSettings={readingMode === 'read-by-myself' ? () => setSettingsVisible(true) : undefined}
        visible={controlsVisible || readingMode === 'listen-and-read'}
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
        <div className="relative w-full h-full flex items-center justify-center p-2">
          <div className="w-full h-full max-w-none bg-card rounded-xl shadow-2xl overflow-hidden">
            {currentPageData && pageImages[currentPage] ? (
              <img 
                key={currentPage}
                src={pageImages[currentPage]}
                alt={currentPageData.altText || `Page ${currentPage}`}
                className="w-full h-full object-contain"
                data-testid={`img-page-${currentPage}`}
                style={{ userSelect: 'none', WebkitUserDrag: 'none' } as React.CSSProperties}
              />
            ) : (
              <Skeleton className="w-full h-full" />
            )}
          </div>
        </div>

        {/* Control buttons for listen-and-read mode after audio finishes */}
        {readingMode === 'listen-and-read' && audioFinished && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex items-center gap-4 bg-background/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl border">
              {/* Previous Page Button */}
              <Button 
                onClick={prevPage}
                size="lg"
                variant="outline"
                disabled={currentPage === 0}
                className="shadow-lg disabled:opacity-50"
                data-testid="button-prev-page"
              >
                ← Previous
              </Button>
              
              {/* Play Again Button */}
              <Button 
                onClick={playAgain}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                data-testid="button-play-again"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Play Again
              </Button>
              
              {/* Next Page Button */}
              <Button 
                onClick={nextPage}
                size="lg"
                variant="outline"
                disabled={currentPage >= pages.length - 1}
                className="shadow-lg disabled:opacity-50"
                data-testid="button-next-page"
              >
                Next →
              </Button>
            </div>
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

      {/* Audio Controls - Only show for read-by-myself mode */}
      {readingMode === 'read-by-myself' && (
        <AudioControls
          audioState={audioState}
          currentPage={currentPage + 1}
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
      )}

      {/* Settings Panel - Only show for read-by-myself mode */}
      {readingMode === 'read-by-myself' && (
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
      )}
    </div>
  );
}
