import { useState } from 'react';
import { COFFEE_LOTS, type CoffeeLot, type RouteId } from '../data/catalog';
import { Footer } from '../components/Footer';

interface GreenCoffeePageProps {
  onNavigate: (route: RouteId) => void;
  onInspectLot: (lot: CoffeeLot) => void;
  onOrderSampleForLot: (lot: CoffeeLot) => void;
}

export function GreenCoffeePage({
  onNavigate,
  onInspectLot,
  onOrderSampleForLot,
}: GreenCoffeePageProps) {
  const [filter, setFilter] = useState<'all' | 'arabica' | 'robusta'>('all');

  const visibleLots = COFFEE_LOTS.filter((lot) =>
    filter === 'all' ? true : lot.category === filter
  );

  return (
    <>
      <main className="flex-1">
        <section className="border-b border-outline-variant py-12 lg:py-14">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Green Coffee Portfolio • Vụ mùa 2025 – 2026
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface">
                Danh mục Cà phê Nhân xanh
              </h1>
              <p className="text-body-md lg:text-body-lg text-on-surface-variant max-w-prose">
                Toàn bộ các lô hàng đều đạt độ ẩm chuẩn xuất khẩu 11.5% – 12.5%, hoạt độ nước (Aw) ≤ 0.58 và được đánh giá bởi Q-Grader &amp; R-Grader được cấp chứng chỉ CQI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0" role="tablist" aria-label="Lọc danh mục lô hàng">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                onClick={() => setFilter('all')}
                className={`px-4 py-2 border font-label text-label-md uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  filter === 'all'
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface'
                }`}
              >
                Tất cả ({COFFEE_LOTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'arabica'}
                onClick={() => setFilter('arabica')}
                className={`px-4 py-2 border font-label text-label-md uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  filter === 'arabica'
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface'
                }`}
              >
                Specialty Arabica
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'robusta'}
                onClick={() => setFilter('robusta')}
                className={`px-4 py-2 border font-label text-label-md uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  filter === 'robusta'
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface'
                }`}
              >
                Fine Robusta
              </button>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-14">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleLots.map((lot) => (
              <article
                key={lot.id}
                className="bg-surface-container border border-outline p-6 rounded-sm flex flex-col justify-between gap-6 hover:border-primary transition-colors duration-150"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                      {lot.id}
                    </span>
                    <span className="font-headline text-headline-sm text-primary tabular-nums">
                      {lot.cuppingScore.toFixed(1)} PTS
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md uppercase text-on-surface">
                    {lot.shortOrigin.split(',')[0]} — {lot.varietal}
                  </h2>
                  <p className="text-body-sm text-on-surface-variant">
                    Độ cao {lot.altitude} • Sơ chế {lot.process} • Sàng {lot.screenSize}. {lot.tastingNotes}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="text-body-sm text-on-surface-variant tabular-nums">
                    Tồn kho: {lot.inventoryMT}
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onInspectLot(lot)}
                      className="text-on-surface-variant font-label text-label-sm uppercase tracking-wider hover:text-on-surface transition-colors whitespace-nowrap"
                    >
                      Thông số
                    </button>
                    <button
                      type="button"
                      onClick={() => onOrderSampleForLot(lot)}
                      className="text-primary font-label text-label-md uppercase tracking-wider hover:text-secondary transition-colors whitespace-nowrap"
                    >
                      Đặt mẫu thử
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {filter === 'all' && (
              <article className="bg-surface-container border border-outline-variant p-6 rounded-sm flex flex-col justify-between gap-6 hover:border-primary transition-colors duration-150">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      Nông sản bổ sung
                    </span>
                    <span className="font-headline text-headline-sm text-primary uppercase">
                      AFI W240
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md uppercase text-on-surface">
                    Hạt điều nhân trắng W240
                  </h2>
                  <p className="text-body-sm text-on-surface-variant">
                    Bình Phước • 220–240 hạt/lb • Độ ẩm ≤ 5.0%. Đóng gói hút chân không 22.68kg hoặc hộp thiếc xuất khẩu.
                  </p>
                </div>
                <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                  <span className="text-body-sm text-on-surface-variant tabular-nums">
                    MOQ: 16 MT / 20ft
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('cashew-w240')}
                    className="text-primary font-label text-label-md uppercase tracking-wider hover:text-secondary transition-colors whitespace-nowrap"
                  >
                    Xem chi tiết &amp; RFQ
                  </button>
                </div>
              </article>
            )}
          </div>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
