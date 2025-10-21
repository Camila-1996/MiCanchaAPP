'use client';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { AvailabilityCalendar } from '@/components/availability-calendar';
import { notFound } from 'next/navigation';
import { MapPin, CircleDollarSign, Users, Sparkles, ParkingCircle, Zap } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { Cancha } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function PitchDetailPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const pitchRef = useMemoFirebase(() => doc(firestore, 'canchas', params.id), [firestore, params.id]);
  const { data: pitch, isLoading } = useDoc<Cancha>(pitchRef);

  if (isLoading) {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3 space-y-6">
                    <Skeleton className="h-96 w-full rounded-lg" />
                    <Skeleton className="h-64 w-full rounded-lg" />
                </div>
                <div className="lg:col-span-2">
                    <Skeleton className="h-[500px] w-full" />
                </div>
            </div>
        </div>
    );
  }

  if (!pitch) {
    notFound();
  }
  
  // This is a placeholder, in a real app this would be dynamic per-pitch
  const amenitiesMap: { [key: string]: { icon: React.ElementType, text: string } } = {
    'Luces': { icon: Zap, text: 'Luces' },
    'Estacionamiento': { icon: ParkingCircle, text: 'Estacionamiento' },
    'Vestuarios': { icon: Sparkles, text: 'Vestuarios' },
  }

  const amenities = ['Luces', 'Estacionamiento', 'Vestuarios'];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
            <Carousel className="w-full rounded-lg overflow-hidden shadow-lg">
                <CarouselContent>
                    {Array.from({ length: 3 }).map((_, index) => (
                        <CarouselItem key={index}>
                        <div className="relative h-96">
                            <Image
                                src={pitch.imageUrl}
                                alt={`${pitch.name} - Vista ${index + 1}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
            </Carousel>

          <div className="mt-6 bg-card p-6 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold font-headline mb-2">{pitch.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <MapPin className="h-5 w-5" />
                <span>{pitch.location}</span>
            </div>
            <p className="text-foreground/80 mb-6">{pitch.description}</p>
            
            <h3 className="text-lg font-semibold mb-3">Características</h3>
            <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm">
                    <Users className="h-5 w-5 text-primary" />
                    <span>{pitch.type}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <CircleDollarSign className="h-5 w-5 text-primary" />
                    <span>${pitch.hourlyRate}/hora</span>
                </div>
            </div>

            <h3 className="text-lg font-semibold mb-3">Comodidades</h3>
            <div className="flex flex-wrap gap-2">
                {amenities.map((amenity) => {
                    const AmenityIcon = amenitiesMap[amenity]?.icon || Sparkles;
                    return (
                        <Badge key={amenity} variant="secondary" className="px-3 py-1 text-sm">
                            <AmenityIcon className="h-4 w-4 mr-1.5" />
                            {amenity}
                        </Badge>
                    );
                })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-20">
            <AvailabilityCalendar pitch={pitch} />
          </div>
        </div>
      </div>
    </div>
  );
}
