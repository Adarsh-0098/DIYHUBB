'use client';
import type { AnalyzeUploadedFurnitureOutput } from '@/ai/flows/analyze-uploaded-furniture';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

type ResultsDisplayProps = {
  result: AnalyzeUploadedFurnitureOutput;
};

const ResultsDisplay = ({ result }: ResultsDisplayProps) => {
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (resultsRef.current) {
      anime({
        targets: resultsRef.current.querySelectorAll('.result-card'),
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(150),
        duration: 800,
        easing: 'easeOutExpo',
      });
    }
  }, [result]);

  return (
    <div ref={resultsRef} className="mt-12">
      <h2 className="text-center font-headline text-3xl font-bold text-primary mb-8">
        Your Upcycling Blueprints
      </h2>
      <div className="space-y-6">
        {result.recommendations.map((rec, index) => (
          <Card key={index} className="result-card bg-card/80 backdrop-blur-sm shadow-md hover:shadow-xl transition-shadow opacity-0">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{rec.idea}</CardTitle>
              <CardDescription>{rec.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                <AccordionItem value={`item-${index}`}>
                  <AccordionTrigger className={cn(buttonVariants({ variant: "outline" }), "justify-start gap-2")}>
                      View Steps
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                  </AccordionTrigger>
                  <AccordionContent className="pt-4">
                    <ul className="space-y-3">
                      {rec.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ResultsDisplay;
