'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Cancha } from '@/lib/types';
import {
  addDocumentNonBlocking,
  setDocumentNonBlocking,
  useFirestore,
} from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'El nombre debe tener al menos 2 caracteres.',
  }),
  location: z.string().min(2, {
    message: 'La ubicación debe tener al menos 2 caracteres.',
  }),
  description: z.string().min(10, {
    message: 'La descripción debe tener al menos 10 caracteres.',
  }),
  type: z.enum(['5-a-side', '7-a-side', '11-a-side']),
  hourlyRate: z.coerce.number().min(1, {
    message: 'El precio debe ser mayor a 0.',
  }),
  imageUrl: z.string().url({
    message: 'Por favor, introduce una URL de imagen válida.',
  }),
});

interface PitchFormProps {
  pitch?: Cancha;
  onSuccess: () => void;
}

export function PitchForm({ pitch, onSuccess }: PitchFormProps) {
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: pitch
      ? { ...pitch, hourlyRate: pitch.hourlyRate }
      : {
          name: '',
          location: '',
          description: '',
          type: '5-a-side',
          hourlyRate: 25,
          imageUrl: '',
        },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      if (pitch) {
        const pitchRef = doc(firestore, 'canchas', pitch.id);
        await setDocumentNonBlocking(pitchRef, values, { merge: true });
        toast({ title: 'Cancha actualizada' });
      } else {
        const canchasCol = collection(firestore, 'canchas');
        await addDocumentNonBlocking(canchasCol, values);
        toast({ title: 'Cancha creada' });
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving pitch:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo guardar la cancha.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre</FormLabel>
              <FormControl>
                <Input placeholder="Cancha 'El Monumental'" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ubicación</FormLabel>
              <FormControl>
                <Input placeholder="Av. Figueroa Alcorta 7597" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descripción</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe la cancha..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipo de Cancha</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un tipo" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="5-a-side">Fútbol 5</SelectItem>
                    <SelectItem value="7-a-side">Fútbol 7</SelectItem>
                    <SelectItem value="11-a-side">Fútbol 11</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="hourlyRate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Precio por Hora</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="25" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL de la Imagen</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://example.com/image.jpg"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {pitch ? 'Guardar Cambios' : 'Crear Cancha'}
        </Button>
      </form>
    </Form>
  );
}
