import { Header } from '@/components/layout/header';
import { Hero } from '@/components/sections/hero';
import { Stats } from '@/components/sections/stats';
import { Services } from '@/components/sections/services';
import { Timeline } from '@/components/sections/timeline';
import { Partners } from '@/components/sections/partners';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/layout/footer';
import Chatbot from '@/components/chatbot';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <Timeline />
        <Partners />
        <Contact />
      </main>
      <Chatbot />
      <Footer />
    </div>
  );
}
