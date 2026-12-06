import { useEffect } from 'react';
import { X, Download, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { CoffeeLot } from '../data/catalog';

interface LotSpecModalProps {
  lot: CoffeeLot | null;
  onClose: () => void;
  onRequestSample: (lot: CoffeeLot) => void;
}

export function LotSpecModal({ lot, onClose, onRequestSample }: LotSpecModalProps) {
  useEffect(() => {
    if (!lot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lot, onClose]);

  if (!lot) return null;

  const handleDownloadTextSpec = () => {
    const content = [
      `HIGHLAND ROASTERY TRADE — TECHNICAL SPECIFICATION & SCA/CQI CUPPING SHEET`,
      `=========================================================================`,
      `Lot Code:          ${lot.id}`,
      `Category:          ${lot.categoryLabel}`,
      `Origin:            ${lot.origin}`,
      `Varietal:          ${lot.varietal}`,
      `Processing:        ${lot.process}`,
      `Screen Size:       ${lot.screenSize}`,
      `Cupping Score:     ${lot.cuppingScore.toFixed(1)} pts`,
      `Moisture:          ${lot.moisture}`,
      `Water Activity:    ${lot.waterActivity}`,
      `Density:           ${lot.density}`,
      `Defect Count:      ${lot.defects}`,
      `Available Stock:   ${lot.inventoryMT}`,
      `Harvest Window:    ${lot.harvestWindow}`,
      `Incoterms / Port:  ${lot.fobPort}`,
      ``,
      `Sensory Notes:     ${lot.tastingNotes}`,
      ``,
      `Cupping Breakdown (SCA/CQI Protocol):`,
      `- Fragrance / Aroma: ${lot.cuppingProfile.fragrance.toFixed(2)}`,
      `- Flavor:            ${lot.cuppingProfile.flavor.toFixed(2)}`,
      `- Aftertaste:        ${lot.cuppingProfile.aftertaste.toFixed(2)}`,
      `- Acidity:           ${lot.cuppingProfile.acidity.toFixed(2)}`,
      `- Body:              ${lot.cuppingProfile.body.toFixed(2)}`,
      `- Balance:           ${lot.cuppingProfile.balance.toFixed(2)}`,
      ``,
      `Packaging:         60kg New Jute Bag + GrainPro Hermetic Liner (320 bags / 20ft FCL)`,
      `Export Contact:    export@highlandroastery.vn | +84 28 3822 4910`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lot.id}-Technical-Spec.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lot-spec-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface-container border border-outline rounded-sm overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-outline bg-surface-container-high">
          <div>
            <span className="font-label text-label-sm uppercase tracking-widest text-primary block">
              {lot.categoryLabel} · {lot.id}
            </span>
            <h2
              id="lot-spec-modal-title"
              className="font-headline text-headline-md uppercase text-on-surface mt-1"
            >
              {lot.shortOrigin} — {lot.varietal}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng thông số"
            className="w-9 h-9 border border-outline-variant bg-surface flex items-center justify-center rounded-sm text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-150 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-outline-variant pb-5">
            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                Cupping Score
              </span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                {lot.cuppingScore.toFixed(1)} PTS
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                Độ ẩm / Aw
              </span>
              <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                {lot.moisture} · {lot.waterActivity}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                Kích cỡ sàng
              </span>
              <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                {lot.screenSize}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                Tồn kho sẵn sàng
              </span>
              <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                {lot.inventoryMT}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-sm">
            <div className="border border-outline-variant bg-surface p-4 rounded-sm flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                Thông số vật lý (Physical Spec)
              </span>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Phương pháp sơ chế</span>
                <span className="text-on-surface font-medium">{lot.process}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Độ cao vùng trồng</span>
                <span className="text-on-surface font-medium tabular-nums">{lot.altitude}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Tỷ trọng nhân xanh</span>
                <span className="text-on-surface font-medium tabular-nums">{lot.density}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Lỗi nhân (300g)</span>
                <span className="text-on-surface font-medium tabular-nums text-right">{lot.defects}</span>
              </div>
            </div>

            <div className="border border-outline-variant bg-surface p-4 rounded-sm flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                Điểm thử nếm SCA / CQI
              </span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Hương khô/ướt</span>
                  <span className="text-on-surface font-medium">{lot.cuppingProfile.fragrance.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Hương vị</span>
                  <span className="text-on-surface font-medium">{lot.cuppingProfile.flavor.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Hậu vị</span>
                  <span className="text-on-surface font-medium">{lot.cuppingProfile.aftertaste.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Độ chua (Acidity)</span>
                  <span className="text-on-surface font-medium">{lot.cuppingProfile.acidity.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Độ dày (Body)</span>
                  <span className="text-on-surface font-medium">{lot.cuppingProfile.body.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Cân bằng</span>
                  <span className="text-on-surface font-medium">{lot.cuppingProfile.balance.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-outline-variant bg-surface p-4 rounded-sm flex flex-col gap-1.5">
            <span className="font-label text-label-sm uppercase tracking-wider text-primary">
              Ghi chú hương vị &amp; Logistics
            </span>
            <p className="text-body-md text-on-surface">{lot.tastingNotes}</p>
            <p className="text-body-sm text-on-surface-variant mt-1 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
              <span>Đóng bao đay 60kg lót GrainPro · {lot.fobPort}</span>
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-outline-variant bg-surface-container-high flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleDownloadTextSpec}
            className="inline-flex items-center gap-2 border border-outline bg-surface text-on-surface px-4 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Tải file Spec (.TXT)</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestSample(lot)}
            className="inline-flex items-center gap-2 bg-primary text-on-primary border border-primary px-5 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-secondary hover:border-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Đặt mẫu thử 300g lô này</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
