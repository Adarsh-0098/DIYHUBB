'use client';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

type FormValues = {
  description: string;
  photo: FileList;
};

type UploadFormProps = {
  onSubmit: (formData: FormData) => Promise<void>;
  isLoading: boolean;
};

const UploadForm = ({ onSubmit, isLoading }: UploadFormProps) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormValues>();
  const [preview, setPreview] = useState<string | null>(null);

  const photoFiles = watch('photo');

  if (photoFiles && photoFiles.length > 0) {
    const file = photoFiles[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  } else if (preview && (!photoFiles || photoFiles.length === 0)) {
    setPreview(null);
  }

  const handleFormSubmit: SubmitHandler<FormValues> = (data) => {
    const formData = new FormData();
    formData.append('description', data.description);
    if (data.photo.length > 0) {
      formData.append('photo', data.photo[0]);
    }
    onSubmit(formData);
  };

  return (
    <Card className="shadow-lg">
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Analyze Your Furniture</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="description">Furniture Description</Label>
            <Textarea
              id="description"
              placeholder="e.g., An old wooden chair with some scratches on the legs. The seat is fabric but worn out."
              {...register('description', { required: 'Description is required', minLength: { value: 10, message: 'Description must be at least 10 characters long.' } })}
              className={errors.description ? 'border-destructive' : ''}
              rows={4}
            />
            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="photo">Upload Photo</Label>
            <Input
              id="photo"
              type="file"
              accept="image/*"
              {...register('photo', { required: 'A photo of the furniture is required' })}
              className={errors.photo ? 'border-destructive' : ''}
            />
            {errors.photo && <p className="text-sm text-destructive">{errors.photo.message}</p>}
          </div>
          {preview && (
            <div className="border rounded-md p-2">
                <Image src={preview} alt="Furniture preview" width={200} height={200} className="rounded-md object-contain mx-auto" />
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Get Upcycling Ideas'
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default UploadForm;
