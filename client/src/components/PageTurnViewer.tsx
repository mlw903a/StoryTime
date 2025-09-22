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
  triggerAnimation?: { direction: 'next' | 'prev'; timestamp: number } | null;
}

export function PageTurnViewer({
  pages,
  currentPage,
  onPageChange,
  isSpread = false,
  isLandscape = false,
  className = "",
  triggerAnimation = null
}: PageTurnViewerProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward');
  const bookRef = useRef<HTMLDivElement>(null);
  const [lastTrigger, setLastTrigger] = useState<number>(0);

  // React to external animation triggers
  useEffect(() => {
    if (triggerAnimation && triggerAnimation.timestamp !== lastTrigger && !isAnimating) {
      setLastTrigger(triggerAnimation.timestamp);
      setIsAnimating(true);
      setAnimationDirection(triggerAnimation.direction === 'next' ? 'forward' : 'backward');
      
      // Reset animation state after duration
      setTimeout(() => {
        setIsAnimating(false);
      }, 600); // Match CSS animation duration
    }
  }, [triggerAnimation, lastTrigger, isAnimating]);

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

      </div>

    </div>
  );
}