import { marketingCopy } from '../marketingCopy';
import { MallPhotoGallery } from '../components/MallPhotoGallery';
import { getGeneratedAssetUrl } from '@/utils/generatedAssets';

export function DesignShopAreaSection() {
  return (
    <section id="design-shop" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center mb-20">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-video overflow-hidden rounded-2xl border border-border shadow-xl">
                <img
                  src={getGeneratedAssetUrl('design-shop-area-1.dim_1600x900.png')}
                  alt={marketingCopy.designShop.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 -z-10 h-full w-full rounded-2xl bg-accent/20" />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                {marketingCopy.designShop.headline}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {marketingCopy.designShop.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {marketingCopy.designShop.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-bold text-primary">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="mt-20">
          <div className="mb-12 text-center">
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Explore Our Spaces
            </h3>
            <p className="mt-4 text-lg text-muted-foreground">
              Take a visual tour through our mall's distinctive areas
            </p>
          </div>
          <MallPhotoGallery />
        </div>
      </div>
    </section>
  );
}
