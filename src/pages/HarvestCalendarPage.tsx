import { HARVEST_CALENDAR_ROWS, type RouteId } from '../data/catalog';
import { Footer } from '../components/Footer';

interface HarvestCalendarPageProps {
  onNavigate: (route: RouteId) => void;
}

const MONTHS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];

export function HarvestCalendarPage({ onNavigate }: HarvestCalendarPageProps) {
  return (
    <>
      <main className="flex-1">
        <section className="border-b border-outline-variant py-12 lg:py-14">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              Harvest &amp; Shipment Calendar
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface">
              Lịch thu hoạch &amp; Giao hàng FOB
            </h1>
            <p className="text-body-md lg:text-body-lg text-on-surface-variant max-w-prose">
              Kế hoạch thu hái quả chín, thời gian nghỉ (resting) trong bao GrainPro và cửa sổ xuất khẩu qua cảng Cát Lái (TP. HCM) cho các hợp đồng kỳ hạn.
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col gap-8">
            <div className="w-full border border-outline bg-surface-container rounded-sm overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-outline bg-surface-container-high">
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-primary-container">
                      Mặt hàng &amp; Vùng trồng
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                      Thu hái quả chín
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                      Gửi mẫu Pre-ship
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-primary-container">
                      Cửa sổ giao hàng (FOB)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {HARVEST_CALENDAR_ROWS.map((row) => (
                    <tr
                      key={row.commodity}
                      className="hover:bg-surface-container-high transition-colors duration-150"
                    >
                      <td className="py-4 px-5 text-on-surface font-medium">{row.commodity}</td>
                      <td className="py-4 px-5 text-on-surface-variant tabular-nums">
                        {row.harvestMonths}
                      </td>
                      <td className="py-4 px-5 text-on-surface-variant tabular-nums">
                        {row.preShipMonths}
                      </td>
                      <td className="py-4 px-5 text-primary font-medium tabular-nums">
                        {row.fobWindow}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Annual Monthly Matrix */}
            <div className="border border-outline-variant bg-surface-container rounded-sm p-5 lg:p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary block">
                    Biểu đồ mùa vụ 12 tháng
                  </span>
                  <h2 className="font-headline text-headline-md uppercase text-on-surface mt-0.5">
                    Chu kỳ Thu hoạch — Pre-ship — Giao hàng FOB
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-body-sm text-on-surface-variant">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 bg-primary rounded-sm inline-block" aria-hidden="true" />
                    <span>Thu hái chính vụ</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 bg-success/75 rounded-sm inline-block" aria-hidden="true" />
                    <span>Cửa sổ giao hàng FOB</span>
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[680px] flex flex-col gap-3">
                  <div className="grid grid-cols-16 gap-1.5 items-center text-label-sm uppercase text-on-surface-variant pb-1">
                    <div className="col-span-4">Mặt hàng</div>
                    {MONTHS.map((m) => (
                      <div key={m} className="col-span-1 text-center tabular-nums">
                        {m}
                      </div>
                    ))}
                  </div>
                  {HARVEST_CALENDAR_ROWS.map((row) => (
                    <div
                      key={row.commodity}
                      className="grid grid-cols-16 gap-1.5 items-center py-2 border-t border-outline-variant"
                    >
                      <div className="col-span-4 text-body-sm text-on-surface font-medium pr-2">
                        {row.commodity.split('—')[0].trim()}
                      </div>
                      {MONTHS.map((m, idx) => {
                        const monthNum = idx + 1;
                        const isHarvest = row.harvestRange.includes(monthNum);
                        const isFob = row.fobRange.includes(monthNum);
                        return (
                          <div
                            key={m}
                            title={`${row.commodity} — ${m}: ${
                              isHarvest ? 'Thu hái' : isFob ? 'Giao FOB' : 'Nghỉ vụ'
                            }`}
                            className={`col-span-1 h-7 rounded-sm border flex items-center justify-center text-[10px] font-label uppercase ${
                              isHarvest
                                ? 'bg-primary border-primary text-on-primary font-semibold'
                                : isFob
                                ? 'bg-success/20 border-success/50 text-success'
                                : 'bg-surface border-outline-variant text-on-surface-variant/40'
                            }`}
                          >
                            {isHarvest ? 'H' : isFob ? 'F' : '–'}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
