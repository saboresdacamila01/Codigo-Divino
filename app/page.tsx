import Hero from '@/components/Hero';
import ForYou from '@/components/ForYou';
import WhatIsIncluded from '@/components/WhatIsIncluded';
import Advantages from '@/components/Advantages';
import WhoCanUse from '@/components/WhoCanUse';
import Bonuses from '@/components/Bonuses';
import CallToAction from '@/components/CallToAction';
import FAQ from '@/components/FAQ';
import Guarantee from '@/components/Guarantee';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden">
      <Hero />
      <ForYou />
      <WhatIsIncluded />
      <Advantages />
      <WhoCanUse />
      <Bonuses />
      <CallToAction />
      <FAQ />
      <Guarantee />
      
      {/* Footer minimal as seen on site */}
      <footer className="bg-black text-white text-center py-8 text-sm">
        <p>© {new Date().getFullYear()} Código Divino. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
