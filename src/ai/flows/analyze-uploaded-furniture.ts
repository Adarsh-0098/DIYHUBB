'use server';

/**
 * @fileOverview AI-powered upcycling recommendations for user-uploaded furniture images.
 *
 * - analyzeUploadedFurniture - Analyzes furniture images and provides upcycling recommendations.
 * - AnalyzeUploadedFurnitureInput - The input type for the analyzeUploadedFurniture function.
 * - AnalyzeUploadedFurnitureOutput - The return type for the analyzeUploadedFurniture function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUploadedFurnitureInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the furniture to be upcycled, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'." 
    ),
  furnitureDescription: z
    .string()
    .optional()
    .describe('A description of the furniture including type, condition, and any specific features.'),
});
export type AnalyzeUploadedFurnitureInput = z.infer<typeof AnalyzeUploadedFurnitureInputSchema>;

const AnalyzeUploadedFurnitureOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      idea: z.string().describe('A creative upcycling idea for the furniture.'),
      description: z.string().describe('A short, engaging description of the upcycling idea.'),
      steps: z.array(z.string()).describe('A list of clear, concise, step-by-step instructions for the project.'),
    })
  ).describe('A list of upcycling recommendations.'),
});
export type AnalyzeUploadedFurnitureOutput = z.infer<typeof AnalyzeUploadedFurnitureOutputSchema>;

export async function analyzeUploadedFurniture(
  input: AnalyzeUploadedFurnitureInput
): Promise<AnalyzeUploadedFurnitureOutput> {
  return analyzeUploadedFurnitureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUploadedFurniturePrompt',
  input: {schema: AnalyzeUploadedFurnitureInputSchema},
  output: {schema: AnalyzeUploadedFurnitureOutputSchema},
  prompt: `You are an AI assistant that specializes in providing creative and sustainable upcycling ideas for furniture.

  The user will provide a photo of their furniture, and may optionally provide a description. Analyze the furniture and provide a list of upcycling recommendations.

  {{#if furnitureDescription}}
  Furniture Description: {{{furnitureDescription}}}
  {{/if}}
  Furniture Photo: {{media url=photoDataUri}}

  Provide at least three distinct upcycling ideas.
  Each idea should be different to provide a range of options.
  For each idea, provide the following:
  - idea: A creative, descriptive title for the upcycling project.
  - description: A short, one or two-sentence summary of the transformation.
  - steps: A detailed, step-by-step list of instructions to complete the project. The steps should be clear and easy for a beginner to follow.
  `,
});

const analyzeUploadedFurnitureFlow = ai.defineFlow(
  {
    name: 'analyzeUploadedFurnitureFlow',
    inputSchema: AnalyzeUploadedFurnitureInputSchema,
    outputSchema: AnalyzeUploadedFurnitureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
