import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RouteId } from '../data/catalog';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'green-coffee', label: 'Cà phê nhân xanh' },
  { id: 'origins', label: 'Nguồn gốc' },
  { id: 'processing', label: 'Quy trình chế biến' },
  { id: 'harvest-calendar', label: 'Lịch thu hoạch' },
  { id: 'cashew-w240', label: 'Hạt điều W240' },
  { id: 'contact', label: 'Liên hệ' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: RouteId, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const handleSampleCta = () => {
    setMobileMenuOpen(false);
    if (currentRoute === 'home') {
      const el = document.getElementById('sample-form') || document.getElementById('mobile-sample-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (currentRoute === 'cashew-w240') {
      const el = document.getElementById('cashew-rfq');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigate('contact', 'sample-form');
  };

  return (
    <header className="border-b border-outline-variant bg-surface sticky top-0 z-30">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-6">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 lg:gap-3.5 shrink-0 group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          <div className="w-9 h-9 lg:w-11 lg:h-11 border border-primary bg-surface-container flex items-center justify-center rounded-sm text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-150 shrink-0">
            <svg viewBox="0 0 44 44" fill="none" className="w-7 h-7 lg:w-8 lg:h-8" aria-hidden="true">
              <circle cx="22" cy="22" r="18" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
              <path
                d="M22 8.5C18.2 11.4 18.2 17.6 22 20.5C25.8 17.6 25.8 11.4 22 8.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M22 10C20.9 13.2 23.1 15.8 22 19"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M8.5 31L17.5 21.5L23.5 27.5L29 22.5L35.5 31"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M10.5 34.5H33.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="13.5" cy="15.5" r="1" fill="currentColor" />
              <circle cx="30.5" cy="15.5" r="1" fill="currentColor" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm uppercase tracking-wider lg:tracking-widest text-on-surface leading-none whitespace-nowrap">
              Highland Roastery <span className="text-primary">Trade</span>
            </span>
            <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest mt-0.5 lg:mt-1 whitespace-nowrap">
              Specialty Green Coffee • Vietnam
            </span>
          </div>
        </button>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`font-label text-label-md uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 pb-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary border-b border-primary'
                    : 'text-on-surface-variant hover:text-primary border-b border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSampleCta}
            className="inline-flex items-center justify-center gap-2 bg-transparent text-primary border border-primary px-3 py-1.5 lg:px-5 lg:py-2.5 rounded-sm font-label text-label-sm lg:text-label-lg uppercase tracking-wider hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="lg:hidden">Mẫu thử</span>
            <span className="hidden lg:inline">Yêu cầu mẫu thử</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 border border-outline-variant bg-surface-container flex items-center justify-center rounded-sm text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="lg:hidden border-t border-outline-variant bg-surface-container px-4 py-4 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`py-2.5 text-left font-label text-label-md uppercase tracking-wider border-b border-outline-variant ${
              currentRoute === 'home' ? 'text-primary' : 'text-on-surface'
            }`}
          >
            Trang chủ
          </button>
          {NAV_ITEMS.map((item, idx) => {
            const isActive = currentRoute === item.id;
            const isLast = idx === NAV_ITEMS.length - 1;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`py-2.5 text-left font-label text-label-md uppercase tracking-wider ${
                  !isLast ? 'border-b border-outline-variant' : ''
                } ${isActive ? 'text-primary' : 'text-on-surface'}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
