'use client';

import React, { useState } from 'react';
import Desktop from '@/components/os/Desktop';
import IOSMobile from '@/components/os/IOSMobile';
import BootSequence from '@/components/os/BootSequence';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useOSStore } from '@/store/useOSStore';

function PortfolioOS() {
  const [isBooted, setIsBooted] = useState(false);
  const [showDesktop, setShowDesktop] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');

  const handleBootComplete = () => {
    setIsBooted(true);
    setTimeout(() => {
      setShowDesktop(true);
    }, 100);
  };

  return (
    <main className="h-full w-full bg-black">
      {!isBooted && <BootSequence onComplete={handleBootComplete} />}

      <div
        className="w-full h-full transition-opacity duration-1000 ease-in-out"
        style={{ opacity: showDesktop ? 1 : 0, pointerEvents: showDesktop ? 'auto' : 'none' }}
      >
        {isMobile ? <IOSMobile /> : <Desktop />}
      </div>
    </main>
  );
}

export default function Home() {
  const bootCycle = useOSStore((s) => s.bootCycle);
  return <PortfolioOS key={bootCycle} />;
}
