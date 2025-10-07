'use server';

import { analyzeUploadedFurniture, type AnalyzeUploadedFurnitureOutput } from '@/ai/flows/analyze-uploaded-furniture';
import { z } from 'zod';

const formSchema = z.object({
  description: z.string().min(10, 'Please provide a more detailed description.'),
  photo: z.instanceof(File).refine(file => file.size > 0, 'A photo is required.'),
});

function fileToDataUri(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result);
            } else {
                reject(new Error('Failed to read file as a data URI.'));
            }
        };
        reader.onerror = (error) => {
            reject(error);
        };
        reader.readAsDataURL(file);
    });
}
// Hack to get Buffer on client for fileToDataUri.
// In a real app, this should be handled by a proper build process.
if (typeof window !== 'undefined') {
    (window as any).Buffer = (window as any).Buffer || { from: (str: string, enc: string) => str };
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
    const photoDataUri = await new Promise<string>((resolve, reject) => {
      const reader = new (require('stream').Readable)();
      const chunks: any[] = [];
      reader._read = () => {};
      reader.push(Buffer.from(await photo.arrayBuffer()));
      reader.push(null);
      reader.on('data', chunk => chunks.push(chunk));
      reader.on('end', () => {
        const buffer = Buffer.concat(chunks);
        resolve(`data:${photo.type};base64,${buffer.toString('base64')}`);
      });
      reader.on('error', reject);
    });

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
