import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { BookingInquiryDialog } from '@/components/booking/BookingInquiryDialog';
import { getGeneratedAssetUrl } from '@/utils/generatedAssets';

export function HeroSection() {
  const [dialogOpen, setDialogOpen] = useState(false);

  const scrollToDesignShop = () => {
    const element = document.getElementById('design-shop');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Downtown Mall
                <span className="block text-primary mt-2">Barwala</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl max-w-2xl">
                Experience premium shopping and exceptional design in the heart of Barwala. 
                Discover our curated design shop area featuring the finest selections for your lifestyle.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => setDialogOpen(true)}
                className="text-base font-semibold"
              >
                Book Your Visit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToDesignShop}
                className="text-base font-semibold"
              >
                Explore Design Shop
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-video overflow-hidden rounded-2xl border border-border shadow-2xl">
              <img
                src={getGeneratedAssetUrl('downtown-mall-hero.dim_1920x1080.png')}
                alt="Downtown Mall Barwala - Modern shopping destination"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl bg-primary/10" />
          </div>
        </div>
      </div>

      <BookingInquiryDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </section>
  );
}
