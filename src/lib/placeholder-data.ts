import type { Pitch, Booking } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
    const imageData = PlaceHolderImages.find(p => p.id === id);
    return {
        url: imageData?.imageUrl ?? 'https://picsum.photos/seed/default/600/400',
        hint: imageData?.imageHint ?? 'image'
    };
}

export const pitches: Pitch[] = [
  {
    id: 'p1',
    name: 'Cancha "El Campeón"',
    location: 'Av. Libertador 123, Buenos Aires',
    pricePerHour: 25,
    imageUrl: getImage('pitch-1').url,
    imageHint: getImage('pitch-1').hint,
    amenities: ['Luces', 'Estacionamiento', 'Vestuarios'],
    description: 'Moderna cancha de césped sintético ideal para partidos con amigos. Cuenta con excelente iluminación para juegos nocturnos.',
    size: '5-a-side',
  },
  {
    id: 'p2',
    name: 'Fútbol Indoor Center',
    location: 'Calle Falsa 456, Córdoba',
    pricePerHour: 30,
    imageUrl: getImage('pitch-2').url,
    imageHint: getImage('pitch-2').hint,
    amenities: ['Techado', 'Cafetería', 'Wi-Fi'],
    description: 'Juega sin importar el clima en nuestras canchas techadas de última generación. Perfectas para torneos y eventos.',
    size: '7-a-side',
  },
  {
    id: 'p3',
    name: 'Estadio "La Bombonera"',
    location: 'Brandsen 805, Buenos Aires',
    pricePerHour: 50,
    imageUrl: getImage('pitch-3').url,
    imageHint: getImage('pitch-3').hint,
    amenities: ['Gradas', 'Puntuación Electrónica', 'Vestuarios Pro'],
    description: 'Siente la emoción de jugar en un campo de tamaño profesional. Césped natural mantenido a la perfección.',
    size: '11-a-side',
  },
  {
    id: 'p4',
    name: 'Complejo Deportivo Oeste',
    location: 'Ruta 20 Km 15, Rosario',
    pricePerHour: 20,
    imageUrl: getImage('pitch-4').url,
    imageHint: getImage('pitch-4').hint,
    amenities: ['Parrilla', 'Área de Niños', 'Estacionamiento'],
    description: 'El lugar perfecto para un día de fútbol en familia. Disfruta de nuestras instalaciones y haz un asado después del partido.',
    size: '5-a-side',
  },
  {
    id: 'p5',
    name: 'Rooftop Soccer Baires',
    location: 'Corrientes 3000, Buenos Aires',
    pricePerHour: 40,
    imageUrl: getImage('pitch-5').url,
    imageHint: getImage('pitch-5').hint,
    amenities: ['Vistas a la Ciudad', 'Bar', 'Música'],
    description: 'Una experiencia única: juega al fútbol en las alturas con una vista panorámica increíble de la ciudad.',
    size: '5-a-side',
  },
  {
    id: 'p6',
    name: 'Futsal Park',
    location: 'Av. Colón 500, Mendoza',
    pricePerHour: 28,
    imageUrl: getImage('pitch-6').url,
    imageHint: getImage('pitch-6').hint,
    amenities: ['Suelo de Parquet', 'Aire Acondicionado', 'Vestuarios'],
    description: 'Cancha de futsal profesional con suelo de parquet de alta calidad. Ideal para los amantes del fútbol rápido y técnico.',
    size: '5-a-side',
  },
];

export const popularPitches = pitches.slice(0, 3);

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 7);
const lastWeek = new Date(today);
lastWeek.setDate(lastWeek.getDate() - 7);


export const bookings: Booking[] = [
  {
    id: 'b1',
    pitchId: 'p1',
    pitchName: 'Cancha "El Campeón"',
    pitchImage: getImage('pitch-1').url,
    pitchImageHint: getImage('pitch-1').hint,
    userId: 'u1',
    date: tomorrow,
    startTime: '19:00',
    endTime: '20:00',
    status: 'confirmed',
  },
  {
    id: 'b2',
    pitchId: 'p5',
    pitchName: 'Rooftop Soccer Baires',
    pitchImage: getImage('pitch-5').url,
    pitchImageHint: getImage('pitch-5').hint,
    userId: 'u1',
    date: nextWeek,
    startTime: '21:00',
    endTime: '22:00',
    status: 'confirmed',
  },
  {
    id: 'b3',
    pitchId: 'p2',
    pitchName: 'Fútbol Indoor Center',
    pitchImage: getImage('pitch-2').url,
    pitchImageHint: getImage('pitch-2').hint,
    userId: 'u1',
    date: lastWeek,
    startTime: '18:00',
    endTime: '19:00',
    status: 'past',
  },
    {
    id: 'b4',
    pitchId: 'p4',
    pitchName: 'Complejo Deportivo Oeste',
    pitchImage: getImage('pitch-4').url,
    pitchImageHint: getImage('pitch-4').hint,
    userId: 'u1',
    date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    startTime: '15:00',
    endTime: '16:00',
    status: 'cancelled',
  },
];

export const upcomingBookings = bookings.filter(b => b.status === 'confirmed');
export const pastBookings = bookings.filter(b => b.status === 'past' || b.status === 'cancelled');

export const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', 
  '17:00', '18:00', '19:00', '20:00', '21:00', '22:00',
];
