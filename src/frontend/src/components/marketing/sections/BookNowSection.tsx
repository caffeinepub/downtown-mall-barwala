import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { useState } from 'react';
import { BookingInquiryDialog } from '@/components/booking/BookingInquiryDialog';

export function BookNowSection() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <section id="book-now" className="py-20 md:py-32 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Ready to Visit?
            </h2>
            <p className="text-lg text-muted-foreground">
              Book your visit to Downtown Mall Barwala and experience our premium design shop area. 
              Let us know your preferred date and time, and we'll make sure everything is ready for you.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 text-left">
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">Choose Your Date</h3>
                <p className="text-sm text-muted-foreground mt-1">Pick a convenient time</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">Flexible Hours</h3>
                <p className="text-sm text-muted-foreground mt-1">We accommodate your schedule</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">Prime Location</h3>
                <p className="text-sm text-muted-foreground mt-1">Easy to find and access</p>
              </div>
            </div>
          </div>

          <Button
            size="lg"
            onClick={() => setDialogOpen(true)}
            className="text-base font-semibold px-8"
          >
            Book Your Visit Now
          </Button>
        </div>
      </div>

      <BookingInquiryDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </section>
  );
}
