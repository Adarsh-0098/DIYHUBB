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
      'A photo of the furniture to be upcycled, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  furnitureDescription: z
    .string()
    .describe('A description of the furniture including type, condition, and any specific features.'),
});
export type AnalyzeUploadedFurnitureInput = z.infer<typeof AnalyzeUploadedFurnitureInputSchema>;

const AnalyzeUploadedFurnitureOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      idea: z.string().describe('A creative upcycling idea for the furniture.'),
      style: z.string().describe('The design style of the upcycling idea (e.g., modern, rustic, minimalist).'),
      difficulty: z
        .enum(['easy', 'medium', 'hard'])
        .describe('The difficulty level of the upcycling project.'),
      estimatedCost: z.string().describe('The estimated cost for the upcycling project (e.g., $50-$100).'),
      toolsNeeded: z.array(z.string()).describe('A list of tools needed for the upcycling project.'),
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

  The user will provide a description of their furniture and a photo. Analyze the furniture and provide a list of upcycling recommendations. Each recommendation should include a creative idea, the design style, the difficulty level, estimated cost, and tools needed.

  Furniture Description: {{{furnitureDescription}}}
  Furniture Photo: {{media url=photoDataUri}}

  Provide at least three distinct upcycling ideas.
  Each idea should be different to provide a range of options.
  Each idea should include information such as:
  - idea: A creative upcycling idea for the furniture.
  - style: The design style of the upcycling idea (e.g., modern, rustic, minimalist).
  - difficulty: The difficulty level of the upcycling project.
  - estimatedCost: The estimated cost for the upcycling project (e.g., $50-$100).
  - toolsNeeded: A list of tools needed for the upcycling project.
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
