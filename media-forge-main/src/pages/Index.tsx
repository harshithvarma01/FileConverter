import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import DropZone from '@/components/DropZone';
import FormatSelector from '@/components/FormatSelector';
import ConvertButton from '@/components/ConvertButton';
import ProgressBar from '@/components/ProgressBar';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [outputFormat, setOutputFormat] = useState('mp4');
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    setIsComplete(false);
    setProgress(0);
  };

  const handleConvert = async () => {
    if (!selectedFile) return;

    setIsConverting(true);
    setProgress(0);
    setIsComplete(false);

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('format', outputFormat);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + Math.random() * 20, 95));
      }, 500);

      const response = await fetch('http://localhost:5000/convert', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Conversion failed');
      }

      // Download the file
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `converted.${outputFormat}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setProgress(100);
      setIsComplete(true);
      toast({
        title: "Conversion Complete!",
        description: `Your file has been converted to ${outputFormat.toUpperCase()}.`,
      });
    } catch (error) {
      toast({
        title: "Conversion Failed",
        description: error instanceof Error ? error.message : "An error occurred during conversion",
        variant: "destructive",
      });
    } finally {
      setIsConverting(false);
    }
  };

  const handleDownload = () => {
    // Reset state
    setSelectedFile(null);
    setIsComplete(false);
    setProgress(0);
  };

  return (
    <div className="min-h-screen gradient-dark">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute -bottom-40 left-1/4 h-60 w-60 rounded-full bg-accent/5 blur-[80px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-12">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Media Converter
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Convert Your Media
          </h1>
          <p className="mt-3 text-muted-foreground">
            Fast, simple, and secure file conversion
          </p>
        </div>

        {/* Main Card */}
        <div className="w-full space-y-6 rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-sm sm:p-8">
          {/* Drop Zone */}
          <DropZone 
            onFileSelect={handleFileSelect} 
            selectedFile={selectedFile} 
          />

          {/* Format Selector */}
          <FormatSelector 
            value={outputFormat} 
            onValueChange={setOutputFormat} 
          />

          {/* Progress Bar - Show during conversion or when complete */}
          {(isConverting || isComplete) && (
            <ProgressBar progress={progress} isComplete={isComplete} />
          )}

          {/* Convert/Download Button */}
          <ConvertButton
            onClick={isComplete ? handleDownload : handleConvert}
            disabled={!selectedFile}
            isConverting={isConverting}
            isComplete={isComplete}
          />
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-xs text-muted-foreground/60">
          Your files are processed locally and never leave your device
        </p>
      </div>
    </div>
  );
};

export default Index;
