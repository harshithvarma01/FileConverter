import { Zap, Loader2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ConvertButtonProps {
  onClick: () => void;
  disabled: boolean;
  isConverting: boolean;
  isComplete: boolean;
}

const ConvertButton = ({ onClick, disabled, isConverting, isComplete }: ConvertButtonProps) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || isConverting}
      className={`
        h-14 w-full rounded-xl text-base font-semibold transition-all duration-300
        ${isComplete 
          ? 'bg-green-500 text-background hover:bg-green-400' 
          : 'bg-primary text-primary-foreground hover:bg-primary/90 glow-primary hover:glow-accent disabled:bg-secondary disabled:text-muted-foreground disabled:shadow-none'
        }
      `}
    >
      {isConverting ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Converting...
        </>
      ) : isComplete ? (
        <>
          <Download className="mr-2 h-5 w-5" />
          Download File
        </>
      ) : (
        <>
          <Zap className="mr-2 h-5 w-5" />
          Convert Now
        </>
      )}
    </Button>
  );
};

export default ConvertButton;
