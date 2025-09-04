import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Repeat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { AudioState } from '@/hooks/useAudio';

interface AudioControlsProps {
  audioState: AudioState;
  currentPage: number;
  totalPages: number;
  autoAdvance: boolean;
  visible: boolean;
  onTogglePlayPause: () => void;
  onSeek: (progress: number) => void;
  onSkipTime: (seconds: number) => void;
  onToggleMute: () => void;
  onPrevPage: () => void;
  onNextPage: () => void;
  onToggleAutoAdvance: () => void;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AudioControls({
  audioState,
  currentPage,
  totalPages,
  autoAdvance,
  visible,
  onTogglePlayPause,
  onSeek,
  onSkipTime,
  onToggleMute,
  onPrevPage,
  onNextPage,
  onToggleAutoAdvance,
}: AudioControlsProps) {
  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  return (
    <div 
      className={`absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-background/95 to-transparent p-4 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
      }`}
      data-testid="audio-controls"
    >
      <div className="max-w-4xl mx-auto">
        
        {/* Audio progress bar */}
        <div className="mb-4">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-sm text-muted-foreground font-medium" data-testid="text-current-time">
              {formatTime(audioState.currentTime)}
            </span>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-100" 
                style={{ width: `${audioState.progress * 100}%` }}
                data-testid="progress-bar"
              />
            </div>
            <span className="text-sm text-muted-foreground font-medium" data-testid="text-total-time">
              {formatTime(audioState.duration)}
            </span>
          </div>
          
          {/* Interactive progress slider */}
          <Slider
            value={[audioState.progress * 100]}
            max={100}
            step={1}
            onValueChange={([value]) => onSeek(value / 100)}
            className="w-full"
            data-testid="slider-audio-progress"
          />
        </div>

        {/* Main controls */}
        <div className="flex items-center justify-between">
          
          {/* Left side - Page navigation */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={onPrevPage}
              disabled={!canGoPrev}
              className="w-12 h-12 rounded-full bg-card shadow-lg hover:scale-105 transition-transform disabled:opacity-50"
              data-testid="button-prev-page"
            >
              <SkipBack className="w-6 h-6" />
            </Button>
            
            <div className="text-sm font-medium text-muted-foreground px-3 py-2">
              Page <span data-testid="text-page-indicator">{currentPage}</span>
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={onNextPage}
              disabled={!canGoNext}
              className="w-12 h-12 rounded-full bg-card shadow-lg hover:scale-105 transition-transform disabled:opacity-50"
              data-testid="button-next-page"
            >
              <SkipForward className="w-6 h-6" />
            </Button>
          </div>

          {/* Center - Audio controls */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onSkipTime(-15)}
              className="w-12 h-12 rounded-full bg-card shadow-lg hover:scale-105 transition-transform"
              data-testid="button-rewind-15"
            >
              <div className="relative">
                <SkipBack className="w-5 h-5" />
                <span className="absolute -bottom-1 -right-1 text-xs font-bold">15</span>
              </div>
            </Button>
            
            <Button
              variant="default"
              size="icon"
              onClick={onTogglePlayPause}
              disabled={audioState.isLoading}
              className="w-16 h-16 rounded-full bg-primary shadow-lg hover:scale-105 transition-transform"
              data-testid="button-play-pause"
            >
              {audioState.isLoading ? (
                <div className="w-6 h-6 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
              ) : audioState.isPlaying ? (
                <Pause className="w-8 h-8" />
              ) : (
                <Play className="w-8 h-8" />
              )}
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => onSkipTime(15)}
              className="w-12 h-12 rounded-full bg-card shadow-lg hover:scale-105 transition-transform"
              data-testid="button-forward-15"
            >
              <div className="relative">
                <SkipForward className="w-5 h-5" />
                <span className="absolute -bottom-1 -right-1 text-xs font-bold">15</span>
              </div>
            </Button>
          </div>

          {/* Right side - Additional controls */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleAutoAdvance}
              className={`w-12 h-12 rounded-full shadow-lg hover:scale-105 transition-transform ${
                autoAdvance ? 'bg-primary text-primary-foreground' : 'bg-card'
              }`}
              data-testid="button-auto-advance"
            >
              <Repeat className="w-5 h-5" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleMute}
              className="w-12 h-12 rounded-full bg-card shadow-lg hover:scale-105 transition-transform"
              data-testid="button-volume"
            >
              {audioState.isMuted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
