import { useState } from 'react';

import { AppErrorBoundary } from '../components/AppErrorBoundary';
import { IntroSequence } from '../components/IntroSequence';
import { NotFoundFallback } from '../components/RouteFallback';
import Homepage from './Homepage';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const isHomepage = location.pathname === '/';
  const showIntroOverlay = isHomepage && showIntro;

  return (
    <AppErrorBoundary>
      <div
        data-testid="homepage-content"
        inert={showIntroOverlay ? true : undefined}
      >
        {isHomepage ? <Homepage /> : <NotFoundFallback />}
      </div>
      {showIntroOverlay ? (
        <IntroSequence
          onComplete={() => {
            setShowIntro(false);
          }}
        />
      ) : null}
    </AppErrorBoundary>
  );
}
