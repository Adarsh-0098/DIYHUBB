'use server';

import { analyzeUploadedFurniture, type AnalyzeUploadedFurnitureOutput } from '@/ai/flows/analyze-uploaded-furniture';
import { z } from 'zod';

const formSchema = z.object({
  description: z.string().min(10, 'Please provide a more detailed description.'),
  photo: z.instanceof(File).refine(file => file.size > 0, 'A photo is required.'),
});

async function fileToDataUri(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
}

export async function runAnalysis(
  formData: FormData
): Promise<{ success: boolean; data?: AnalyzeUploadedFurnitureOutput, error?: string }> {
  const rawFormData = {
    description: formData.get('description'),
    photo: formData.get('photo'),
  };

  const validatedFields = formSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors.description?.[0] 
          || validatedFields.error.flatten().fieldErrors.photo?.[0]
          || "Validation failed."
    };
  }

  const { description, photo } = validatedFields.data;
  
  try {
    const photoDataUri = await fileToDataUri(photo);

    const result = await analyzeUploadedFurniture({
      furnitureDescription: description,
      photoDataUri,
    });
    return { success: true, data: result };
  } catch (e: any) {
    console.error('AI analysis failed:', e);
    return { success: false, error: e.message || 'An unexpected error occurred during analysis.' };
  }
}
