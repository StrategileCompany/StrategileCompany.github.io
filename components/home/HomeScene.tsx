'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { PocketScene } from '@/components/vitrine/PocketScene';
import { StudioHero } from '@/components/vitrine/StudioHero';

/**
 * A cena do computador (celular 3D, Three.js, telas dos apps) só é baixada em
 * telas de 1024 px ou mais. O celular nunca recebe esse código.
 */
const StudioScene = dynamic(() => import('@/components/vitrine/StudioScene').then((mod) => mod.StudioScene), {
  ssr: false,
  loading: () => <StudioPlaceholder />,
});

export function HomeScene() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (isDesktop) return <StudioScene />;
  if (isDesktop === false) return <PocketScene />;

  // HTML estático: o CSS escolhe qual das duas aparece antes da hidratação
  return (
    <>
      <div className="lg:hidden">
        <PocketScene />
      </div>
      <div className="hidden lg:block">
        <StudioPlaceholder />
      </div>
    </>
  );
}

function StudioPlaceholder() {
  return (
    <div className="bg-ink-950">
      <StudioHero placeholder />
    </div>
  );
}
