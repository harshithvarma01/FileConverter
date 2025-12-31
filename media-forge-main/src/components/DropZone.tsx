import { useState, useCallback } from 'react';
import { Upload, FileVideo, FileAudio, X } from 'lucide-react';

interface DropZoneProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

const DropZone = ({ onFileSelect, selectedFile }: DropZoneProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type.startsWith('video/') || file.type.startsWith('audio/'))) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const clearFile = useCallback(() => {
    onFileSelect(null);
  }, [onFileSelect]);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isVideo = selectedFile?.type.startsWith('video/');

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative w-full rounded-xl border-2 border-dashed transition-all duration-300 ease-out
        ${isDragOver 
          ? 'border-primary bg-primary/5 glow-primary scale-[1.02]' 
          : selectedFile 
            ? 'border-primary/50 bg-card' 
            : 'border-border bg-card/50 hover:border-muted-foreground hover:bg-card'
        }
      `}
    >
      {selectedFile ? (
        <div className="p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
              {isVideo ? (
                <FileVideo className="h-7 w-7 text-primary" />
              ) : (
                <FileAudio className="h-7 w-7 text-primary" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{selectedFile.name}</p>
              <p className="text-sm text-muted-foreground">{formatFileSize(selectedFile.size)}</p>
            </div>
            <button
              onClick={clearFile}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-destructive/20 hover:text-destructive"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center gap-4 p-12">
          <div className={`
            flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary transition-all duration-300
            ${isDragOver ? 'scale-110 bg-primary/20' : ''}
          `}>
            <Upload className={`h-8 w-8 transition-colors ${isDragOver ? 'text-primary' : 'text-muted-foreground'}`} />
          </div>
          <div className="text-center">
            <p className="font-medium text-foreground">
              {isDragOver ? 'Drop your file here' : 'Drag & drop your file here'}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              or <span className="text-primary hover:underline">browse</span> to upload
            </p>
            <p className="mt-3 text-xs text-muted-foreground/70">
              Supports video and audio files
            </p>
          </div>
          <input
            type="file"
            accept="video/*,audio/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
};

export default DropZone;
