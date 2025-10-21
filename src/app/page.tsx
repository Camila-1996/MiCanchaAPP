'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PitchCard } from '@/components/pitch-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Cancha } from '@/lib/types';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';


export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const firestore = useFirestore();
  
  const popularPitchesQuery = useMemoFirebase(() => collection(firestore, 'canchas'), [firestore]);
  const { data: popularPitches, isLoading } = useCollection<Cancha>(popularPitchesQuery);

  return (
    <div className="flex flex-col items-center">
      <section className="relative w-full h-[60vh] flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
           <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover z-0"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="z-20 p-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
            Tu Cancha, Tu Momento
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
            Encuentra y reserva las mejores canchas de fútbol en tu ciudad. Fácil, rápido y seguro.
          </p>
          <Button asChild size="lg" className="mt-8 font-bold text-lg">
            <Link href="/search">
              ¡A Jugar!
              <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h2 className="text-3xl font-bold font-headline text-center mb-10 text-foreground">
          Canchas Populares
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading && Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
          {popularPitches?.slice(0, 3).map((pitch) => (
            <PitchCard key={pitch.id} pitch={pitch} />
          ))}
        </div>
      </section>
    </div>
  );
}
