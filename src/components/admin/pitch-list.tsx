'use client';
import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Cancha } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PitchForm } from './pitch-form';
import { collection, doc } from 'firebase/firestore';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Skeleton } from '../ui/skeleton';

export function PitchList() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPitch, setSelectedPitch] = useState<Cancha | undefined>(
    undefined
  );
  const firestore = useFirestore();
  const { toast } = useToast();

  const canchasQuery = useMemoFirebase(
    () => collection(firestore, 'canchas'),
    [firestore]
  );
  const { data: canchas, isLoading } = useCollection<Cancha>(canchasQuery);

  const handleEdit = (pitch: Cancha) => {
    setSelectedPitch(pitch);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta cancha?')) {
      const pitchRef = doc(firestore, 'canchas', id);
      deleteDocumentNonBlocking(pitchRef);
      toast({ title: 'Cancha eliminada' });
    }
  };

  const handleAddNew = () => {
    setSelectedPitch(undefined);
    setIsFormOpen(true);
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setSelectedPitch(undefined);
  };

  return (
    <Dialog
      open={isFormOpen}
      onOpenChange={(open) => {
        setIsFormOpen(open);
        if (!open) setSelectedPitch(undefined);
      }}
    >
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Canchas</CardTitle>
            <CardDescription>
              Administra las canchas disponibles para alquilar.
            </CardDescription>
          </div>
          <DialogTrigger asChild>
            <Button onClick={handleAddNew}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Nueva Cancha
            </Button>
          </DialogTrigger>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          )}
          {!isLoading && canchas && canchas.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {canchas.map((cancha) => (
                <Card key={cancha.id} className="overflow-hidden">
                  <div className="relative h-40 w-full">
                    <Image
                      src={cancha.imageUrl}
                      alt={cancha.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold">{cancha.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {cancha.location}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(cancha)}
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(cancha.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            !isLoading && (
              <p className="text-center text-muted-foreground">
                No hay canchas creadas.
              </p>
            )
          )}
        </CardContent>
      </Card>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {selectedPitch ? 'Editar Cancha' : 'Nueva Cancha'}
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <PitchForm pitch={selectedPitch} onSuccess={handleFormSuccess} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
