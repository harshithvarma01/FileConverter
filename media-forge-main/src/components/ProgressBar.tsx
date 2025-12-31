import { Check } from 'lucide-react';

interface ProgressBarProps {
  progress: number;
  isComplete: boolean;
}

const ProgressBar = ({ progress, isComplete }: ProgressBarProps) => {
  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {isComplete ? 'Conversion complete!' : 'Converting...'}
        </span>
        <span className="text-sm font-semibold text-primary">
          {Math.round(progress)}%
        </span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className={`
            absolute inset-y-0 left-0 rounded-full transition-all duration-300 ease-out
            ${isComplete 
              ? 'bg-green-500' 
              : 'bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-shimmer'
            }
          `}
          style={{ width: `${progress}%` }}
        />
        {isComplete && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-1">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-green-500">
              <Check className="h-2.5 w-2.5 text-background" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressBar;
