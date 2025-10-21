import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Book, BookPage } from '@shared/schema';
import { useAudio } from '@/hooks/useAudio';
import { useGestures } from '@/hooks/useGestures';
import { useIsMobile } from '@/hooks/use-mobile';
import { BookHeader } from './BookHeader';
import { AudioControls } from './AudioControls';
import { SettingsPanel } from './SettingsPanel';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ReadingMode } from './ReadingModeSelector';
import { RotateCcw, Play, Pause, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { PageTurnViewer } from './PageTurnViewer';
// Good to Go Images - using GTG spreads
import gtg0CoverImage from '@assets/G2G Image/GTG 0.jpg';
import gtg11and12Image from '@assets/G2G Image/GTG 11-12.jpg';
import gtg13and14Image from '@assets/G2G Image/GTG 13-14.jpg';
import gtg15and16Image from '@assets/G2G Image/GTG 15-16.jpg';
import gtg17and18Image from '@assets/G2G Image/GTG 17-18.jpg';
import gtg19and20Image from '@assets/G2G Image/GTG 19-20.jpg';
import gtg21and22Image from '@assets/G2G Image/GTG 21-22.jpg';
import gtg23and24Image from '@assets/G2G Image/GTG 23-24.jpg';
import gtg25and26Image from '@assets/G2G Image/GTG 25-26.jpg';
import gtg27and28Image from '@assets/G2G Image/GTG 27-28.jpg';
import gtg29and30Image from '@assets/G2G Image/GTG 29-30.jpg';
import gtg31and32Image from '@assets/G2G Image/GTG 31-32.jpg';
import gtg33and34Image from '@assets/G2G Image/GTG 33-34.jpg';
import gtg35and36Image from '@assets/G2G Image/GTG 35-36.jpg';
import gtg37and38Image from '@assets/G2G Image/GTG 37-38.jpg';
// Good to Go Audio - using actual available G2G audio files
import g2g0Audio from '@assets/G2G Audio/G2G 0.wav';
import g2g11Audio from '@assets/G2G Audio/G2G 11.wav';
import g2g12Audio from '@assets/G2G Audio/G2G 12.wav';
import g2g13Audio from '@assets/G2G Audio/G2G 13.wav';
import g2g14Audio from '@assets/G2G Audio/G2G 14.wav';
import g2g15Audio from '@assets/G2G Audio/G2G 15.wav';
import g2g16Audio from '@assets/G2G Audio/G2G 16.wav';
import g2g17Audio from '@assets/G2G Audio/G2G 17.wav';
import g2g18Audio from '@assets/G2G Audio/G2G 18.wav';
import g2g19Audio from '@assets/G2G Audio/G2G 19.wav';
import g2g20Audio from '@assets/G2G Audio/G2G 20.wav';
import g2g22Audio from '@assets/G2G Audio/G2G 22.wav';
import g2g23Audio from '@assets/G2G Audio/G2G 23.wav';
import g2g24Audio from '@assets/G2G Audio/G2G 24.wav';
import g2g25Audio from '@assets/G2G Audio/G2G 25.wav';
import g2g26Audio from '@assets/G2G Audio/G2G 26.wav';
import g2g27Audio from '@assets/G2G Audio/G2G 27.wav';
import g2g28Audio from '@assets/G2G Audio/G2G 28.wav';
import g2g29Audio from '@assets/G2G Audio/G2G 29.wav';
import g2g30Audio from '@assets/G2G Audio/G2G 30.wav';
import g2g31Audio from '@assets/G2G Audio/G2G 31.wav';
import g2g32Audio from '@assets/G2G Audio/G2G 32.wav';
import g2g33Audio from '@assets/G2G Audio/G2G 33.wav';
import g2g34Audio from '@assets/G2G Audio/G2G 34.wav';
import g2g35Audio from '@assets/G2G Audio/G2G 35.wav';
import g2g36Audio from '@assets/G2G Audio/G2G 36.wav';
import g2g37Audio from '@assets/G2G Audio/G2G 37.wav';

// MTT Images - using actual available files
import mtt0QRImage from '@assets/MTT Image/MTT 0 QR.jpg';
import mtt1TitleImage from '@assets/MTT Image/MTT 1 Title.jpg';
import mtt4and5Image from '@assets/MTT Image/MTT Spreads/MTT 4 and 5.jpg';
import mtt6and7Image from '@assets/MTT Image/MTT Spreads/MTT 6 and 7.jpg';
import mtt8and9Image from '@assets/MTT Image/MTT Spreads/MTT 8 and 9.jpg';
import mtt10and11Image from '@assets/MTT Image/MTT Spreads/MTT 10 and 11.jpg';
import mtt12and13Image from '@assets/MTT Image/MTT Spreads/MTT 12 and 13.jpg';
import mtt14and15Image from '@assets/MTT Image/MTT Spreads/MTT 14 and 15.jpg';
import mtt16and17Image from '@assets/MTT Image/MTT Spreads/MTT 16 and 17.jpg';
import mtt18and19Image from '@assets/MTT Image/MTT Spreads/MTT 18 and 19.jpg';
import mtt20and21Image from '@assets/MTT Image/MTT Spreads/MTT 20 and 21.jpg';
import mtt22and23Image from '@assets/MTT Image/MTT Spreads/MTT 22 and 23.jpg';
import mtt24and25Image from '@assets/MTT Image/MTT Spreads/MTT 24 and 25.jpg';
import mtt26and27Image from '@assets/MTT Image/MTT Spreads/MTT 26 and 27.jpg';
import mtt28and29Image from '@assets/MTT Image/MTT Spreads/MTT 28 and 29.jpg';
import mtt30and31Image from '@assets/MTT Image/MTT Spreads/MTT 30 and 31.jpg';
import mtt32and33Image from '@assets/MTT Image/MTT Spreads/MTT 32 and 33.jpg';
import mtt34and35Image from '@assets/MTT Image/MTT Spreads/MTT 34 and 35.jpg';
import mtt36and37Image from '@assets/MTT Image/MTT Spreads/MTT 36 and 37.jpg';
import mtt38and39Image from '@assets/MTT Image/MTT Spreads/MTT 38 and 39.jpg';
import mtt40and41Image from '@assets/MTT Image/MTT Spreads/MTT 40 and 41.jpg';
import mtt42GlossaryImage from '@assets/MTT Image/MTT 42 Glossary.jpg';
import mtt43InfoImage from '@assets/MTT Image/MTT 43 Info.jpg';

// Here Images
import here0CoverImage from '@assets/H Image/H 0 C.jpg';
import here1Image from '@assets/H Image/H 1.jpg';
import here2Image from '@assets/H Image/H 2.jpg';
import here3Image from '@assets/H Image/H 3.jpg';
import here4and5Image from '@assets/H Image/H 4-5.jpg';
import here6and7Image from '@assets/H Image/H 6-7.jpg';
import here8and9Image from '@assets/H Image/H 8-9.jpg';
import here10and11Image from '@assets/H Image/H 10-11.jpg';
import here12and13Image from '@assets/H Image/H 12-13.jpg';
import here14and15Image from '@assets/H Image/H 14-15.jpg';
import here16and17Image from '@assets/H Image/H 16-17.jpg';
import here18and19Image from '@assets/H Image/H 18-19.jpg';
import here20and21Image from '@assets/H Image/H 20-21.jpg';
import here22and23Image from '@assets/H Image/H 22-23.jpg';
import here24and25Image from '@assets/H Image/H 24-25.jpg';
import here26and27Image from '@assets/H Image/H 26-27.jpg';
import here28and29Image from '@assets/H Image/H 28-29.jpg';
import here30and31Image from '@assets/H Image/H 30-31.jpg';
import here32and33Image from '@assets/H Image/H 32-33.jpg';
import here34and35Image from '@assets/H Image/H 34-35.jpg';
import here36and37Image from '@assets/H Image/H 36-37.jpg';
import here38and39Image from '@assets/H Image/H 38-39.jpg';
import here40and41Image from '@assets/H Image/H 40-41.jpg';

// MTT Audio files - using public directory paths for reliable web serving
const mtt1PrologueAudio = '/audio/MTT Audio/MTT 1 Prologue.wav';
const mtt2TitleAudio = '/audio/MTT Audio/MTT 2 Title.wav';
const mtt4Audio = '/audio/MTT Audio/MTT 4.wav';
const mtt5Audio = '/audio/MTT Audio/MTT 5.wav';
const mtt6Audio = '/audio/MTT Audio/MTT 6.wav';
const mtt7Audio = '/audio/MTT Audio/MTT 7.wav';
const mtt8Audio = '/audio/MTT Audio/MTT 8.wav';
const mtt9Audio = '/audio/MTT Audio/MTT 9.wav';
const mtt10Audio = '/audio/MTT Audio/MTT 10.wav';
const mtt11Audio = '/audio/MTT Audio/MTT 11.wav';
const mtt12Audio = '/audio/MTT Audio/MTT 12.wav';
const mtt13Audio = '/audio/MTT Audio/MTT 13.wav';
const mtt14Audio = '/audio/MTT Audio/MTT 14.wav';
const mtt15Audio = '/audio/MTT Audio/MTT 15.wav';
const mtt16Audio = '/audio/MTT Audio/MTT 16.wav';
const mtt17Audio = '/audio/MTT Audio/MTT 17.wav';
const mtt18Audio = '/audio/MTT Audio/MTT 18.wav';
const mtt19Audio = '/audio/MTT Audio/MTT 19.wav';
const mtt20Audio = '/audio/MTT Audio/MTT 20.wav';
const mtt21Audio = '/audio/MTT Audio/MTT 21.wav';
const mtt22Audio = '/audio/MTT Audio/MTT 22.wav';
const mtt23Audio = '/audio/MTT Audio/MTT 23.wav';
const mtt24Audio = '/audio/MTT Audio/MTT 24.wav';
const mtt25Audio = '/audio/MTT Audio/MTT 25.wav';
const mtt26Audio = '/audio/MTT Audio/MTT 26.wav';
const mtt27Audio = '/audio/MTT Audio/MTT 27.wav';
const mtt28Audio = '/audio/MTT Audio/MTT 28.wav';
const mtt29Audio = '/audio/MTT Audio/MTT 29.wav';
const mtt30Audio = '/audio/MTT Audio/MTT 30.wav';
const mtt32Audio = '/audio/MTT Audio/MTT 32.wav';
const mtt33Audio = '/audio/MTT Audio/MTT 33.wav';
const mtt34Audio = '/audio/MTT Audio/MTT 34.wav';
const mtt35Audio = '/audio/MTT Audio/MTT 35.wav';
const mtt36Audio = '/audio/MTT Audio/MTT 36.wav';
const mtt37Audio = '/audio/MTT Audio/MTT 37.wav';
const mtt38Audio = '/audio/MTT Audio/MTT 38.wav';
const mtt39Audio = '/audio/MTT Audio/MTT 39.wav';
const mtt40Audio = '/audio/MTT Audio/MTT 40.wav';
const mtt41Audio = '/audio/MTT Audio/MTT 41.wav';

interface BookViewerProps {
  bookSlug: string;
  readingMode: ReadingMode;
}

// Book asset mappings
const bookAssets = {
  'good-to-go': {
    images: [
      gtg0CoverImage,        // GTG 0 Cover page
      gtg11and12Image,       // GTG 11-12 spread
      gtg13and14Image,       // GTG 13-14 spread  
      gtg15and16Image,       // GTG 15-16 spread
      gtg17and18Image,       // GTG 17-18 spread
      gtg19and20Image,       // GTG 19-20 spread
      gtg21and22Image,       // GTG 21-22 spread
      gtg23and24Image,       // GTG 23-24 spread
      gtg25and26Image,       // GTG 25-26 spread
      gtg27and28Image,       // GTG 27-28 spread
      gtg29and30Image,       // GTG 29-30 spread
      gtg31and32Image,       // GTG 31-32 spread
      gtg33and34Image,       // GTG 33-34 spread
      gtg35and36Image,       // GTG 35-36 spread
      gtg37and38Image        // GTG 37-38 spread
    ],
    audio: [
      [g2g0Audio],                    // GTG 0 Cover page (single audio)
      [g2g11Audio, g2g12Audio],       // GTG 11-12 spread (two audio files)
      [g2g13Audio, g2g14Audio],       // GTG 13-14 spread (two audio files)
      [g2g15Audio, g2g16Audio],       // GTG 15-16 spread (two audio files)
      [g2g17Audio, g2g18Audio],       // GTG 17-18 spread (two audio files)
      [g2g19Audio, g2g20Audio],       // GTG 19-20 spread (two audio files)
      [g2g22Audio],                   // GTG 21-22 spread (single audio, G2G 21.wav missing)
      [g2g23Audio, g2g24Audio],       // GTG 23-24 spread (two audio files)
      [g2g25Audio, g2g26Audio],       // GTG 25-26 spread (two audio files)
      [g2g27Audio, g2g28Audio],       // GTG 27-28 spread (two audio files)
      [g2g29Audio, g2g30Audio],       // GTG 29-30 spread (two audio files)
      [g2g31Audio, g2g32Audio],       // GTG 31-32 spread (two audio files)
      [g2g33Audio, g2g34Audio],       // GTG 33-34 spread (two audio files)
      [g2g35Audio, g2g36Audio],       // GTG 35-36 spread (two audio files)
      [g2g37Audio]                    // GTG 37-38 spread (single audio, G2G 38.wav missing)
    ]
  },
  'mtt': {
    images: [
      mtt0QRImage, mtt1TitleImage, mtt4and5Image, mtt6and7Image, mtt8and9Image, mtt10and11Image,
      mtt12and13Image, mtt14and15Image, mtt16and17Image, mtt18and19Image, mtt20and21Image,
      mtt22and23Image, mtt24and25Image, mtt26and27Image, mtt28and29Image, mtt30and31Image,
      mtt32and33Image, mtt34and35Image, mtt36and37Image, mtt38and39Image, mtt40and41Image,
      mtt42GlossaryImage, mtt43InfoImage
    ],
    audio: [
      [mtt1PrologueAudio],                    // MTT 0 QR page (single audio)
      [mtt2TitleAudio],                       // MTT 1 Title page (single audio)
      [mtt4Audio, mtt5Audio],                 // MTT 4 and 5 spread (two audio files)
      [mtt6Audio, mtt7Audio],                 // MTT 6 and 7 spread (two audio files)
      [mtt8Audio, mtt9Audio],                 // MTT 8 and 9 spread (two audio files)
      [mtt10Audio, mtt11Audio],               // MTT 10 and 11 spread (two audio files)
      [mtt12Audio, mtt13Audio],               // MTT 12 and 13 spread (two audio files)
      [mtt14Audio, mtt15Audio],               // MTT 14 and 15 spread (two audio files)
      [mtt16Audio, mtt17Audio],               // MTT 16 and 17 spread (two audio files)
      [mtt18Audio, mtt19Audio],               // MTT 18 and 19 spread (two audio files)
      [mtt20Audio, mtt21Audio],               // MTT 20 and 21 spread (two audio files)
      [mtt22Audio, mtt23Audio],               // MTT 22 and 23 spread (two audio files)
      [mtt24Audio, mtt25Audio],               // MTT 24 and 25 spread (two audio files)
      [mtt26Audio, mtt27Audio],               // MTT 26 and 27 spread (two audio files)
      [mtt28Audio, mtt29Audio],               // MTT 28 and 29 spread (two audio files)
      [mtt30Audio, null],                     // MTT 30 and 31 spread (MTT 31 audio missing)
      [mtt32Audio, mtt33Audio],               // MTT 32 and 33 spread (two audio files)
      [mtt34Audio, mtt35Audio],               // MTT 34 and 35 spread (two audio files)
      [mtt36Audio, mtt37Audio],               // MTT 36 and 37 spread (two audio files)
      [mtt38Audio, mtt39Audio],               // MTT 38 and 39 spread (two audio files)
      [mtt40Audio, mtt41Audio],               // MTT 40 and 41 spread (two audio files)
      [null],                                 // MTT 42 Glossary (no audio)
      [null]                                  // MTT 43 Info (no audio)
    ]
  },
  'here': {
    images: [
      here0CoverImage, here1Image, here2Image, here3Image, here4and5Image, here6and7Image,
      here8and9Image, here10and11Image, here12and13Image, here14and15Image, here16and17Image,
      here18and19Image, here20and21Image, here22and23Image, here24and25Image, here26and27Image,
      here28and29Image, here30and31Image, here32and33Image, here34and35Image, here36and37Image,
      here38and39Image, here40and41Image
    ],
    audio: [] // No audio for Here book
  }
};

export function BookViewer({ bookSlug, readingMode }: BookViewerProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(readingMode === 'read-by-myself');
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [showText, setShowText] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [lastInteraction, setLastInteraction] = useState(Date.now());
  const [audioFinished, setAudioFinished] = useState(false);
  const [hasPlayedOnThisPage, setHasPlayedOnThisPage] = useState(false);
  const [currentAudioIndex, setCurrentAudioIndex] = useState(0);
  const [animationTrigger, setAnimationTrigger] = useState<{ direction: 'next' | 'prev'; timestamp: number } | null>(null);

  // Logout handler
  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  // Mobile detection
  const isMobile = useIsMobile();
  
  // Landscape orientation detection
  const [isLandscape, setIsLandscape] = useState(false);
  
  useEffect(() => {
    const checkOrientation = () => {
      setIsLandscape(window.innerWidth > window.innerHeight);
    };
    
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);
  
  // Detect if current page is a spread (has multiple content areas)
  const isSpread = (() => {
    if (bookSlug === 'mtt') {
      // MTT spreads start from page 2 (index 2: MTT 4&5)
      return currentPage >= 2 && currentPage <= 20; // Up to MTT 40&41
    }
    if (bookSlug === 'here') {
      // Here spreads start from page 4 (index 4: H 4-5)
      return currentPage >= 4 && currentPage <= 22; // Up to H 40-41
    }
    return false;
  })();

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
  
  // Prepare page data for PageTurnViewer
  const pageDataForViewer = pages.map((page, index) => ({
    image: pageImages[index] || '',
    altText: page.altText || `Page ${index + 1}`
  }));
  
  // Handle multiple audio files per page/spread
  const currentPageAudio = audioUrls[currentPage];
  const hasMultipleAudio = Array.isArray(currentPageAudio) && currentPageAudio.length > 1;
  const currentAudioUrl = (() => {
    if (readingMode === 'listen-and-read' && currentPageData && currentPageAudio) {
      if (Array.isArray(currentPageAudio)) {
        const audioFile = currentPageAudio[currentAudioIndex] || currentPageAudio[0];
        return audioFile || undefined;
      }
      return currentPageAudio || undefined;
    }
    return undefined;
  })();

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
  const handleInteraction = useCallback((event?: React.MouseEvent | React.TouchEvent) => {
    setLastInteraction(Date.now());
    if (!controlsVisible) {
      setControlsVisible(true);
    }
    
    // On mobile, tap center area to toggle audio play/pause when in listen-and-read mode
    if (isMobile && readingMode === 'listen-and-read' && currentAudioUrl && event) {
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const clientX = 'touches' in event ? event.touches[0]?.clientX : (event as React.MouseEvent).clientX;
      const clientY = 'touches' in event ? event.touches[0]?.clientY : (event as React.MouseEvent).clientY;
      
      // Check if tap is within the center 50% of the screen area
      const centerThreshold = 0.25; // 25% margin from each edge = 50% center area
      const isInCenterX = Math.abs(clientX - centerX) < rect.width * centerThreshold;
      const isInCenterY = Math.abs(clientY - centerY) < rect.height * centerThreshold;
      
      if (isInCenterX && isInCenterY) {
        if (audioState.isPlaying) {
          audioState.pause();
        } else {
          audioState.play();
          setHasPlayedOnThisPage(true);
        }
      }
    }
  }, [controlsVisible, isMobile, readingMode, currentAudioUrl, audioState]);

  // Auto-play audio when page changes or audio file switches in listen-and-read mode
  useEffect(() => {
    if (readingMode === 'listen-and-read' && currentAudioUrl && !hasPlayedOnThisPage) {
      // Wait for page turn animation to complete before starting audio
      // Animation duration is 600ms, add small buffer for smooth experience
      const timer = setTimeout(async () => {
        try {
          await audioState.play();
          setAudioFinished(false);
          setHasPlayedOnThisPage(true);
        } catch (error) {
          // Auto-play failed (likely browser policy) - user can manually start
        }
      }, 700); // 600ms animation + 100ms buffer

      return () => clearTimeout(timer);
    }
  }, [readingMode, currentPage, currentAudioUrl, hasPlayedOnThisPage, currentAudioIndex]);

  // Reset audio state when page changes
  useEffect(() => {
    setAudioFinished(false);
    setHasPlayedOnThisPage(false);
    setCurrentAudioIndex(0); // Reset to first audio file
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
    if (currentPage > 0) {
      setAnimationTrigger({ direction: 'prev', timestamp: Date.now() });
      // Change page at animation midpoint for smooth visual transition
      setTimeout(() => {
        goToPage(currentPage - 1);
      }, 300); // 300ms = midpoint of 600ms animation
    }
  }, [currentPage, goToPage]);

  const nextPage = useCallback(() => {
    if (currentPage < pages.length - 1) {
      setAnimationTrigger({ direction: 'next', timestamp: Date.now() });
      // Change page at animation midpoint for smooth visual transition
      setTimeout(() => {
        goToPage(currentPage + 1);
      }, 300); // 300ms = midpoint of 600ms animation
    }
  }, [currentPage, goToPage, pages.length]);

  // Track when audio finishes and handle auto-advance
  useEffect(() => {
    if (readingMode === 'listen-and-read' && !audioState.isPlaying && hasPlayedOnThisPage && audioState.duration > 0) {
      setAudioFinished(true);
      
      if (autoAdvance && currentPage < pages.length - 1) {
        setTimeout(() => {
          // Use nextPage to ensure consistent page turn animation
          nextPage();
        }, 1000);
      }
    }
  }, [audioState.isPlaying, audioState.duration, autoAdvance, currentPage, pages.length, readingMode, hasPlayedOnThisPage, nextPage]);

  // Play again functionality for listen-and-read mode
  const playAgain = useCallback(() => {
    console.log('🔊 PLAY AGAIN DEBUG:');
    console.log('- currentAudioUrl:', currentAudioUrl);
    console.log('- audioState:', audioState);
    console.log('- readingMode:', readingMode);
    
    if (currentAudioUrl) {
      console.log('🔊 Attempting to play audio:', currentAudioUrl);
      audioState.seek(0);
      audioState.play().then(() => {
        console.log('🔊 Audio play successful');
        setAudioFinished(false);
      }).catch(error => {
        console.error('🔊 Audio play failed:', error);
      });
    } else {
      console.warn('🔊 No currentAudioUrl available for playback');
    }
  }, [currentAudioUrl, audioState, readingMode]);

  // Switch between audio files for spreads with multiple audio
  const switchAudio = useCallback(async (index: number) => {
    if (Array.isArray(currentPageAudio) && index < currentPageAudio.length && currentPageAudio[index]) {
      console.log('DEBUG AUDIO MAPPING:');
      console.log('- currentPage (0-based):', currentPage);
      console.log('- currentPageData:', currentPageData);
      console.log('- currentPageAudio:', currentPageAudio);
      console.log('- Switching to audio index:', index, 'URL:', currentPageAudio[index]);
      setCurrentAudioIndex(index);
      setAudioFinished(false);
      setHasPlayedOnThisPage(false);
    }
  }, [currentPageAudio, currentPage, currentPageData]);

  // Get audio labels for UI
  const getAudioLabel = useCallback((index: number) => {
    if (bookSlug === 'mtt' && Array.isArray(currentPageAudio) && currentPageAudio.length > 1) {
      // For MTT spreads, extract actual page numbers from the audio URLs
      const leftAudio = currentPageAudio[0];
      const rightAudio = currentPageAudio[1];
      
      // Extract page numbers from audio filenames (e.g., "MTT 4.wav" -> 4)
      const leftPageMatch = leftAudio?.match(/MTT\s+(\d+)/);
      const rightPageMatch = rightAudio?.match(/MTT\s+(\d+)/);
      
      const leftPageNum = leftPageMatch ? parseInt(leftPageMatch[1]) : 4;
      const rightPageNum = rightPageMatch ? parseInt(rightPageMatch[1]) : 5;
      
      return index === 0 ? leftPageNum.toString() : rightPageNum.toString();
    }
    if (bookSlug === 'good-to-go' && Array.isArray(currentPageAudio) && currentPageAudio.length > 1) {
      // For Good to Go spreads, extract actual page numbers from the audio URLs
      const leftAudio = currentPageAudio[0];
      const rightAudio = currentPageAudio[1];
      
      // Extract page numbers from audio filenames (e.g., "G2G 11.wav" -> 11)
      const leftPageMatch = leftAudio?.match(/G2G\s+(\d+)/);
      const rightPageMatch = rightAudio?.match(/G2G\s+(\d+)/);
      
      // Calculate fallback values based on current page index
      // Page 0 is cover, page 1 is 11-12, page 2 is 13-14, etc.
      const fallbackLeftPageNum = currentPage > 0 ? 11 + (currentPage - 1) * 2 : 11;
      const fallbackRightPageNum = fallbackLeftPageNum + 1;
      
      const leftPageNum = leftPageMatch ? parseInt(leftPageMatch[1]) : fallbackLeftPageNum;
      const rightPageNum = rightPageMatch ? parseInt(rightPageMatch[1]) : fallbackRightPageNum;
      
      return index === 0 ? leftPageNum.toString() : rightPageNum.toString();
    }
    return (index + 1).toString();
  }, [bookSlug, currentPageAudio]);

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
      
      {/* Header - Hidden for Here book */}
      {bookSlug !== 'here' && (
        <BookHeader
          title={book.title}
          currentPage={currentPage + 1}
          totalPages={pages.length}
          onBack={() => window.history.back()}
          onSettings={readingMode === 'read-by-myself' ? () => setSettingsVisible(true) : undefined}
          visible={controlsVisible || readingMode === 'listen-and-read'}
        />
      )}

      {/* Back and logout buttons for Here book only - positioned within padding area */}
      {bookSlug === 'here' && (
        <>
          <div className="absolute top-2 left-6 z-30">
            <Button
              variant="outline"
              size="icon"
              onClick={() => window.history.back()}
              className="w-10 h-10 rounded-full bg-white/90 shadow-lg hover:scale-105 transition-transform backdrop-blur-sm"
              data-testid="button-back-here"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </div>
          <div className="absolute top-2 right-6 z-30">
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="bg-white/90 shadow-lg backdrop-blur-sm"
              data-testid="button-logout-book-here"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </>
      )}
      
      {/* Logout button for other books */}
      {bookSlug !== 'here' && (
        <div className="absolute top-4 right-4 z-30">
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="bg-white/90 shadow-lg backdrop-blur-sm"
            data-testid="button-logout-book"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      )}

      {/* Main book content */}
      <div 
        className={`flex-1 relative overflow-hidden bg-background transition-all duration-300 ${
          bookSlug === 'here' 
            ? 'p-6' // Minimal even padding across entire spread for Here book
            : bookSlug !== 'here' && (controlsVisible || readingMode === 'listen-and-read') 
              ? 'pt-20 sm:pt-16 landscape:pt-14' 
              : 'pt-0'
        }`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        onClick={handleInteraction}
        data-testid="book-content"
      >
        {/* Book page with page turning animation */}
        <PageTurnViewer
          pages={pageDataForViewer}
          currentPage={currentPage}
          onPageChange={goToPage}
          isSpread={isSpread}
          isLandscape={isLandscape}
          className="w-full h-full"
          triggerAnimation={animationTrigger}
        />

        {/* Manual play button for listen-and-read mode when audio is available but not playing */}
        {readingMode === 'listen-and-read' && currentAudioUrl && !audioState.isPlaying && !audioFinished && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <Button 
              onClick={() => {
                audioState.play();
                setHasPlayedOnThisPage(true);
              }}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
              data-testid="button-start-audio"
            >
              ▶ Start Audio
            </Button>
          </div>
        )}

        {/* Control buttons for listen-and-read mode after audio finishes */}
        {readingMode === 'listen-and-read' && audioFinished && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="space-y-4">
              {/* Audio Selection for spreads with multiple audio files */}
              {hasMultipleAudio && Array.isArray(currentPageAudio) && (
                <div className="flex items-center gap-2 bg-background/95 backdrop-blur-sm p-3 rounded-xl shadow-xl border">
                  <span className="text-sm font-medium text-muted-foreground">Choose Audio:</span>
                  {currentPageAudio.map((audio, index) => (
                    audio && (
                      <Button
                        key={index}
                        onClick={() => switchAudio(index)}
                        size="sm"
                        variant={currentAudioIndex === index ? "default" : "outline"}
                        className="shadow-sm"
                        data-testid={`button-audio-${index}`}
                      >
                        {getAudioLabel(index)}
                      </Button>
                    )
                  ))}
                </div>
              )}
              
              {/* Main controls */}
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
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                
                {/* Play Again Button */}
                <Button 
                  onClick={playAgain}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                  data-testid="button-play-again"
                >
                  <RotateCcw className="w-5 h-5" />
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
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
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

      {/* Audio Controls - Hidden for Here book */}
      {readingMode === 'read-by-myself' && bookSlug !== 'here' && (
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

      {/* Settings Panel - Hidden for Here book */}
      {readingMode === 'read-by-myself' && bookSlug !== 'here' && (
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

      {/* Small floating play/pause button - Always visible in listen-and-read mode when audio is available */}
      {readingMode === 'listen-and-read' && currentAudioUrl && (
        <div className="fixed bottom-4 right-4 z-30">
          <Button
            onClick={() => {
              if (audioState.isPlaying) {
                audioState.pause();
              } else {
                audioState.play();
                setHasPlayedOnThisPage(true);
              }
            }}
            size="icon"
            className={`w-12 h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
              audioState.isPlaying 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-green-500 hover:bg-green-600'
            } text-white border-2 border-white/20`}
            data-testid="button-floating-play-pause"
          >
            {audioState.isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
