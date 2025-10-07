import type { AnalyzeUploadedFurnitureOutput } from '@/ai/flows/analyze-uploaded-furniture';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wrench, DollarSign, BarChart3, Palette } from 'lucide-react';

type ResultsDisplayProps = {
  result: AnalyzeUploadedFurnitureOutput;
};

const DifficultyBadge = ({ difficulty }: { difficulty: 'easy' | 'medium' | 'hard' }) => {
  const variant = {
    easy: 'default',
    medium: 'secondary',
    hard: 'destructive',
  }[difficulty];

  return <Badge variant={variant as any}>{difficulty}</Badge>;
};

const ResultsDisplay = ({ result }: ResultsDisplayProps) => {
  return (
    <div className="mt-12">
      <h2 className="text-center font-headline text-3xl font-bold text-primary mb-8">
        Your Upcycling Blueprints
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {result.recommendations.map((rec, index) => (
          <Card key={index} className="flex flex-col shadow-md hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{rec.idea}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Palette className="h-4 w-4 text-primary" />
                <span>Style: <span className="font-semibold text-foreground">{rec.style}</span></span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <BarChart3 className="h-4 w-4 text-primary" />
                <span>Difficulty:</span>
                <DifficultyBadge difficulty={rec.difficulty} />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <DollarSign className="h-4 w-4 text-primary" />
                <span>Est. Cost: <span className="font-semibold text-foreground">{rec.estimatedCost}</span></span>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Wrench className="h-4 w-4 text-primary" />
                  <span>Tools Needed:</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {rec.toolsNeeded.map((tool, i) => (
                    <Badge key={i} variant="outline">{tool}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ResultsDisplay;
