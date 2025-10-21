import { pitches } from '@/lib/placeholder-data';
import { PitchCard } from '@/components/pitch-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { MapPin, Calendar as CalendarIcon, Clock, Search as SearchIcon } from 'lucide-react';

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-card p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-2xl font-bold font-headline mb-4">Encuentra tu cancha ideal</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-sm font-medium">Ubicación</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Buenos Aires, Argentina" className="pl-10" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Fecha</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  <span>Seleccionar fecha</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" initialFocus />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Hora</label>
             <Select>
              <SelectTrigger className="w-full">
                <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Cualquier hora" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Mañana (9-12hs)</SelectItem>
                <SelectItem value="afternoon">Tarde (12-18hs)</SelectItem>
                <SelectItem value="evening">Noche (18-23hs)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full font-bold">
            <SearchIcon className="mr-2 h-4 w-4" />
            Buscar
          </Button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-6">Resultados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pitches.map((pitch) => (
            <PitchCard key={pitch.id} pitch={pitch} />
          ))}
        </div>
      </div>
    </div>
  );
}
