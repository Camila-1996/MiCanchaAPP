import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookingCard } from "@/components/booking-card";
import { upcomingBookings, pastBookings } from "@/lib/placeholder-data";
import { CalendarClock, History } from "lucide-react";

export default function BookingsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold font-headline mb-8">Mis Reservas</h1>
      <Tabs defaultValue="upcoming">
        <TabsList className="grid w-full grid-cols-2 md:w-96">
          <TabsTrigger value="upcoming">
            <CalendarClock className="mr-2 h-4 w-4" /> Próximas
          </TabsTrigger>
          <TabsTrigger value="past">
            <History className="mr-2 h-4 w-4" /> Anteriores
          </TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingBookings.length > 0 ? (
              upcomingBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground mt-8">
                No tienes ninguna reserva próxima.
              </p>
            )}
          </div>
        </TabsContent>
        <TabsContent value="past">
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastBookings.length > 0 ? (
              pastBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground mt-8">
                No tienes reservas anteriores.
              </p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
