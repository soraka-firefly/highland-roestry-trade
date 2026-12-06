import type { RouteId } from '../data/catalog';

interface FooterProps {
  onNavigate?: (route: RouteId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-container border-t border-outline py-10">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-body-sm text-on-surface-variant">
        <span>© 2026 Highland Roastery Trade — Xuất khẩu Cà phê Nhân xanh &amp; Nông sản Việt Nam</span>
        {onNavigate && (
          <div className="flex flex-wrap items-center justify-center gap-5 text-label-sm uppercase tracking-wider">
            <button
              type="button"
              onClick={() => onNavigate('green-coffee')}
              className="hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              Cà phê nhân xanh
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cashew-w240')}
              className="hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              Hạt điều W240
            </button>
            <button
              type="button"
              onClick={() => onNavigate('harvest-calendar')}
              className="hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              Lịch thu hoạch
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-primary transition-colors duration-150 whitespace-nowrap"
            >
              Liên hệ
            </button>
          </div>
        )}
        <span className="text-primary whitespace-nowrap">export@highlandroastery.vn • +84 28 3822 4910</span>
      </div>
    </footer>
  );
}
