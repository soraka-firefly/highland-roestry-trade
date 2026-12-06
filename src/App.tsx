import { useEffect, useState } from 'react';
import type { CoffeeLot, RouteId } from './data/catalog';
import { Header } from './components/Header';
import { LotSpecModal } from './components/LotSpecModal';
import { HomePage } from './pages/HomePage';
import { GreenCoffeePage } from './pages/GreenCoffeePage';
import { OriginsPage } from './pages/OriginsPage';
import { ProcessingPage } from './pages/ProcessingPage';
import { HarvestCalendarPage } from './pages/HarvestCalendarPage';
import { CashewW240Page } from './pages/CashewW240Page';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: RouteId[] = [
  'home',
  'green-coffee',
  'origins',
  'processing',
  'harvest-calendar',
  'cashew-w240',
  'contact',
];

function getInitialRoute(): RouteId {
  const hash = window.location.hash.replace('#', '').split('/')[0] as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteId>(getInitialRoute);
  const [inspectedLot, setInspectedLot] = useState<CoffeeLot | null>(null);
  const [preselectedLot, setPreselectedLot] = useState<CoffeeLot | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setCurrentRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (route: RouteId, targetAnchor?: string) => {
    setCurrentRoute(route);
    window.history.replaceState(null, '', route === 'home' ? '#home' : `#${route}`);
    requestAnimationFrame(() => {
      if (targetAnchor) {
        const el = document.getElementById(targetAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const handleOrderSampleForLot = (lot: CoffeeLot) => {
    setInspectedLot(null);
    setPreselectedLot(lot);
    handleNavigate('contact', 'sample-form');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      {currentRoute === 'home' && (
        <HomePage onNavigate={handleNavigate} onInspectLot={setInspectedLot} />
      )}
      {currentRoute === 'green-coffee' && (
        <GreenCoffeePage
          onNavigate={handleNavigate}
          onInspectLot={setInspectedLot}
          onOrderSampleForLot={handleOrderSampleForLot}
        />
      )}
      {currentRoute === 'origins' && <OriginsPage onNavigate={handleNavigate} />}
      {currentRoute === 'processing' && <ProcessingPage onNavigate={handleNavigate} />}
      {currentRoute === 'harvest-calendar' && (
        <HarvestCalendarPage onNavigate={handleNavigate} />
      )}
      {currentRoute === 'cashew-w240' && <CashewW240Page onNavigate={handleNavigate} />}
      {currentRoute === 'contact' && (
        <ContactPage onNavigate={handleNavigate} preselectedLot={preselectedLot} />
      )}

      <LotSpecModal
        lot={inspectedLot}
        onClose={() => setInspectedLot(null)}
        onRequestSample={handleOrderSampleForLot}
      />
    </div>
  );
}
