import { HeroSection } from './components/marketing/sections/HeroSection';
import { DesignShopAreaSection } from './components/marketing/sections/DesignShopAreaSection';
import { BookNowSection } from './components/marketing/sections/BookNowSection';
import { ContactSection } from './components/marketing/sections/ContactSection';
import { TopNav } from './components/marketing/TopNav';
import { MarketingLayout } from './components/marketing/MarketingLayout';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  return (
    <MarketingLayout>
      <Toaster />
      <TopNav />
      <main>
        <HeroSection />
        <DesignShopAreaSection />
        <BookNowSection />
        <ContactSection />
      </main>
    </MarketingLayout>
  );
}
