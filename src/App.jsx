import { useRef, useState } from 'react';
import { Experience } from '@/three/Experience';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Preloader } from '@/components/ui/Preloader';
import { ChapterIndicator } from '@/components/ui/ChapterIndicator';
import { HeroSection } from '@/components/sections/HeroSection';
import { ArchitectureSection } from '@/components/sections/ArchitectureSection';
import { LivingSpaceSection } from '@/components/sections/LivingSpaceSection';
import { MaterialitySection } from '@/components/sections/MaterialitySection';
import { ConsultationSection } from '@/components/sections/ConsultationSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export function App() {
  const scrollContainerRef = useRef(null);
  const [sceneReady, setSceneReady] = useState(false);
  const { progressRef, activeChapter } = useScrollProgress(scrollContainerRef);

  return (
    <div ref={scrollContainerRef} className="relative min-h-screen">
      <Preloader ready={sceneReady} />
      <Experience
        progressRef={progressRef}
        onReady={() => setSceneReady(true)}
      />

      <Navbar />
      <ChapterIndicator activeChapter={activeChapter} />

      <main className="relative z-10">
        <HeroSection />
        <ArchitectureSection />
        <LivingSpaceSection />
        <MaterialitySection />
        <ConsultationSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
