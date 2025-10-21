'use client';
import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Cancha, Horario } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { timeSlots } from '@/lib/placeholder-data';
import {
  collection,
  doc,
  query,
  where,
  writeBatch,
} from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Label } from '../ui/label';

const daysOfWeek = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo',
];

export function ScheduleEditor() {
  const [selectedCanchaId, setSelectedCanchaId] = useState<string | null>(null);
  const firestore = useFirestore();
  const { toast } = useToast();

  const canchasQuery = useMemoFirebase(
    () => collection(firestore, 'canchas'),
    [firestore]
  );
  const { data: canchas, isLoading: isLoadingCanchas } =
    useCollection<Cancha>(canchasQuery);

  const horariosQuery = useMemoFirebase(
    () =>
      selectedCanchaId
        ? query(
            collection(firestore, `canchas/${selectedCanchaId}/horarios`)
          )
        : null,
    [firestore, selectedCanchaId]
  );
  const { data: horarios, isLoading: isLoadingHorarios } =
    useCollection<Horario>(horariosQuery);

  const handleAvailabilityChange = async (
    day: string,
    time: string,
    isAvailable: boolean
  ) => {
    if (!selectedCanchaId) return;

    const batch = writeBatch(firestore);
    const horariosCollection = collection(
      firestore,
      `canchas/${selectedCanchaId}/horarios`
    );

    const existingHorario = horarios?.find(
      (h) => h.dayOfWeek === day && h.startTime === time
    );

    if (existingHorario) {
      const horarioRef = doc(horariosCollection, existingHorario.id);
      batch.update(horarioRef, { isAvailable });
    } else {
      const newHorarioRef = doc(horariosCollection);
      batch.set(newHorarioRef, {
        canchaId: selectedCanchaId,
        dayOfWeek: day,
        startTime: time,
        endTime: `${parseInt(time.split(':')[0]) + 1}:00`,
        isAvailable,
      });
    }

    try {
      await batch.commit();
      toast({ title: 'Horario actualizado' });
    } catch (error) {
      console.error('Error updating schedule: ', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo actualizar el horario.',
      });
    }
  };

  const horariosMap = new Map<string, boolean>();
  horarios?.forEach((h) => {
    horariosMap.set(`${h.dayOfWeek}-${h.startTime}`, h.isAvailable);
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Editor de Horarios</CardTitle>
        <CardDescription>
          Selecciona una cancha para ver y editar sus horarios disponibles.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="max-w-xs">
          <Select
            onValueChange={setSelectedCanchaId}
            disabled={isLoadingCanchas}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una cancha..." />
            </SelectTrigger>
            <SelectContent>
              {canchas?.map((cancha) => (
                <SelectItem key={cancha.id} value={cancha.id}>
                  {cancha.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedCanchaId && (
          <div>
            {isLoadingHorarios ? (
              <p>Cargando horarios...</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="p-2 text-left font-semibold">Hora</th>
                      {daysOfWeek.map((day) => (
                        <th
                          key={day}
                          className="p-2 text-center font-semibold"
                        >
                          {day.substring(0, 3)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlots.map((time) => (
                      <tr key={time} className="border-b">
                        <td className="p-2 font-medium">{time}</td>
                        {daysOfWeek.map((day) => (
                          <td key={day} className="p-2 text-center">
                            <Switch
                              checked={
                                horariosMap.get(`${day}-${time}`) ?? false
                              }
                              onCheckedChange={(checked) =>
                                handleAvailabilityChange(day, time, checked)
                              }
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
