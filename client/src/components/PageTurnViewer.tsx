import { useState, useEffect, useRef } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface Page {
  image: string;
  altText?: string;
}

interface PageTurnViewerProps {
  pages: Page[];
  currentPage: number;
  onPageChange: (page: number) => void;
  isSpread?: boolean;
  isLandscape?: boolean;
  className?: string;
}

export function PageTurnViewer({
  pages,
  currentPage,
  onPageChange,
  isSpread = false,
  isLandscape = false,
  className = ""
}: PageTurnViewerProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward');
  const bookRef = useRef<HTMLDivElement>(null);

  const handlePageTurn = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setAnimationDirection(direction === 'next' ? 'forward' : 'backward');
    
    // Trigger page change after animation starts
    setTimeout(() => {
      if (direction === 'next' && currentPage < pages.length - 1) {
        onPageChange(currentPage + 1);
      } else if (direction === 'prev' && currentPage > 0) {
        onPageChange(currentPage - 1);
      }
    }, 150); // Start page change mid-animation
    
    // Reset animation state
    setTimeout(() => {
      setIsAnimating(false);
    }, 600); // Match CSS animation duration
  };

  const currentPageData = pages[currentPage];
  const nextPageData = pages[currentPage + 1];
  const prevPageData = pages[currentPage - 1];

  return (
    <div 
      ref={bookRef}
      className={`relative w-full h-full flex items-center justify-center ${className}`}
      style={{ perspective: '2000px' }}
    >
      {/* Book container with page-turning effect */}
      <div className={`relative w-full h-full max-w-none ${
        isSpread && isLandscape ? 'p-1' : 'p-2'
      }`}>
        
        {/* Current page (bottom layer) */}
        <div 
          className={`absolute inset-0 w-full h-full bg-card overflow-hidden ${
            isSpread && isLandscape 
              ? 'rounded-lg shadow-lg' 
              : 'rounded-xl shadow-2xl'
          }`}
          style={{ zIndex: 1 }}
        >
          {currentPageData ? (
            <img 
              src={currentPageData.image}
              alt={currentPageData.altText || `Page ${currentPage}`}
              className={`w-full h-full ${
                isSpread && isLandscape 
                  ? 'object-cover' 
                  : 'object-contain'
              }`}
              style={{ 
                userSelect: 'none', 
                WebkitUserDrag: 'none',
                ...(isSpread && isLandscape && {
                  objectPosition: 'center center',
                  minHeight: '100%'
                })
              } as React.CSSProperties}
              data-testid={`img-page-${currentPage}`}
            />
          ) : (
            <Skeleton className="w-full h-full" />
          )}
        </div>

        {/* Turning page (top layer with animation) */}
        {isAnimating && (
          <div 
            className={`absolute inset-0 w-full h-full bg-card overflow-hidden ${
              isSpread && isLandscape 
                ? 'rounded-lg shadow-lg' 
                : 'rounded-xl shadow-2xl'
            } page-turn-animation ${animationDirection === 'forward' ? 'turn-forward' : 'turn-backward'}`}
            style={{ 
              zIndex: 2,
              transformOrigin: animationDirection === 'forward' ? 'right center' : 'left center',
              backfaceVisibility: 'hidden'
            }}
          >
            {animationDirection === 'forward' && nextPageData ? (
              <img 
                src={nextPageData.image}
                alt={nextPageData.altText || `Page ${currentPage + 1}`}
                className={`w-full h-full ${
                  isSpread && isLandscape 
                    ? 'object-cover' 
                    : 'object-contain'
                }`}
                style={{ 
                  userSelect: 'none', 
                  WebkitUserDrag: 'none',
                  ...(isSpread && isLandscape && {
                    objectPosition: 'center center',
                    minHeight: '100%'
                  })
                } as React.CSSProperties}
              />
            ) : animationDirection === 'backward' && prevPageData ? (
              <img 
                src={prevPageData.image}
                alt={prevPageData.altText || `Page ${currentPage - 1}`}
                className={`w-full h-full ${
                  isSpread && isLandscape 
                    ? 'object-cover' 
                    : 'object-contain'
                }`}
                style={{ 
                  userSelect: 'none', 
                  WebkitUserDrag: 'none',
                  ...(isSpread && isLandscape && {
                    objectPosition: 'center center',
                    minHeight: '100%'
                  })
                } as React.CSSProperties}
              />
            ) : null}
          </div>
        )}

        {/* Invisible navigation areas */}
        <div 
          className="absolute left-0 top-0 w-1/3 h-full cursor-pointer z-10"
          onClick={() => handlePageTurn('prev')}
          data-testid="page-turn-prev-area"
        />
        <div 
          className="absolute right-0 top-0 w-1/3 h-full cursor-pointer z-10"
          onClick={() => handlePageTurn('next')}
          data-testid="page-turn-next-area"
        />
      </div>

    </div>
  );
}