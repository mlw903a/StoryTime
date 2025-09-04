import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';

interface SettingsPanelProps {
  visible: boolean;
  autoAdvance: boolean;
  showText: boolean;
  playbackSpeed: number;
  onClose: () => void;
  onToggleAutoAdvance: () => void;
  onToggleShowText: () => void;
  onPlaybackSpeedChange: (speed: number) => void;
}

export function SettingsPanel({
  visible,
  autoAdvance,
  showText,
  playbackSpeed,
  onClose,
  onToggleAutoAdvance,
  onToggleShowText,
  onPlaybackSpeedChange,
}: SettingsPanelProps) {
  if (!visible) return null;

  return (
    <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-30 flex items-center justify-center p-4" data-testid="settings-panel">
      <Card className="max-w-md w-full">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Reading Settings</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="w-8 h-8 rounded-full"
              data-testid="button-close-settings"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Auto-advance pages</span>
              <Switch
                checked={autoAdvance}
                onCheckedChange={onToggleAutoAdvance}
                data-testid="switch-auto-advance"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Show page text</span>
              <Switch
                checked={showText}
                onCheckedChange={onToggleShowText}
                data-testid="switch-show-text"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium block mb-2">
                Reading speed: {playbackSpeed.toFixed(1)}x
              </label>
              <Slider
                value={[playbackSpeed]}
                min={0.5}
                max={1.5}
                step={0.1}
                onValueChange={([value]) => onPlaybackSpeedChange(value)}
                className="w-full"
                data-testid="slider-playback-speed"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Slow</span>
                <span>Normal</span>
                <span>Fast</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
