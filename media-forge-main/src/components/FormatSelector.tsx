import { ChevronDown, Music, Video, Film } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FormatSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
}

const formats = [
  { value: 'mp3', label: 'MP3', icon: Music, description: 'Audio format' },
  { value: 'mp4', label: 'MP4', icon: Video, description: 'Video format' },
  { value: 'mkv', label: 'MKV', icon: Film, description: 'Matroska video' },
];

const FormatSelector = ({ value, onValueChange }: FormatSelectorProps) => {
  const selectedFormat = formats.find(f => f.value === value);

  return (
    <div className="w-full">
      <label className="mb-2 block text-sm font-medium text-muted-foreground">
        Output Format
      </label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="h-14 w-full rounded-xl border-border bg-card text-foreground transition-all hover:border-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary">
          <SelectValue>
            {selectedFormat && (
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <selectedFormat.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium">{selectedFormat.label}</p>
                </div>
              </div>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="rounded-xl border-border bg-popover">
          {formats.map((format) => (
            <SelectItem
              key={format.value}
              value={format.value}
              className="cursor-pointer rounded-lg p-3 transition-colors focus:bg-secondary focus:text-foreground"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <format.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{format.label}</p>
                  <p className="text-xs text-muted-foreground">{format.description}</p>
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default FormatSelector;
