'use client';
import { useState } from 'react';
import UploadForm from './components/UploadForm';
import ResultsDisplay from './components/ResultsDisplay';
import type { AnalyzeUploadedFurnitureOutput } from '@/ai/flows/analyze-uploaded-furniture';
import { runAnalysis } from './actions';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default function UploadPageContent() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeUploadedFurnitureOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async (formData: FormData) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    const result = await runAnalysis(formData);
    
    if (result.success && result.data) {
      setAnalysisResult(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Get Inspired</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Upload a picture of your furniture and let our AI provide you with creative upcycling ideas.
          </p>
        </div>

        <UploadForm onSubmit={handleAnalysis} isLoading={isLoading} />

        {error && (
          <Alert variant="destructive" className="mt-8">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Analysis Failed</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {isLoading && (
          <div className="mt-12 space-y-8">
            <h2 className="text-center font-headline text-3xl font-bold text-primary mb-8">
              Analyzing your furniture...
            </h2>
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-4 p-6 border rounded-lg">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-10 w-32" />
                </div>
              ))}
            </div>
          </div>
        )}

        {analysisResult && <ResultsDisplay result={analysisResult} />}
      </div>
    </div>
  );
}
