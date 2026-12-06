import { useState, type FormEvent } from 'react';
import { ArrowRight, Download, CheckCircle2, Package, Shield, Truck } from 'lucide-react';
import { COFFEE_LOTS, DESIGN_IMAGES, type CoffeeLot, type RouteId } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onInspectLot: (lot: CoffeeLot) => void;
}

export function HomePage({ onNavigate, onInspectLot }: HomePageProps) {
  const [lotFilter, setLotFilter] = useState<'all' | 'arabica' | 'robusta'>('all');
  const [toastLot, setToastLot] = useState<string | null>(null);

  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [sampleSet, setSampleSet] = useState('Bộ mẫu Specialty Arabica Cầu Đất (3x300g)');
  const [destinationPort, setDestinationPort] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredLots = COFFEE_LOTS.filter((lot) =>
    lotFilter === 'all' ? true : lot.category === lotFilter
  );

  const handleDownloadSpec = (lot: CoffeeLot) => {
    setToastLot(lot.id);
    onInspectLot(lot);
  };

  const handleSampleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const scrollToLots = () => {
    document.getElementById('current-lots')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <main className="flex-1">
        {/* Asymmetric Editorial Hero */}
        <section className="border-b border-outline-variant">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-8 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-6">
              <div className="inline-flex items-center gap-3 border-b border-outline pb-2 w-fit">
                <span className="font-label text-label-sm lg:text-label-md uppercase tracking-widest text-primary">
                  Vụ mùa 2025 – 2026 • Xuất khẩu Trực tiếp B2B
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface text-balance">
                Fine Robusta &amp; Specialty Arabica từ Đà Lạt &amp; Đắk Lắk
              </h1>

              <p className="text-body-md lg:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Kết nối trực tiếp các vùng nguyên liệu cao nguyên Việt Nam với nhà rang xay quốc tế. Truy xuất nguồn gốc từng lô hàng, kiểm định Cupping Score chuẩn SCA/CQI và đóng gói bảo quản kín GrainPro.
              </p>

              {/* Hero Image on Mobile (stacked cleanly as in Mobile Stitch design) */}
              <figure className="lg:hidden border border-outline p-1.5 bg-surface-container rounded-sm">
                <ResilientImage
                  src={DESIGN_IMAGES.heroGreenCoffee}
                  alt="Cận cảnh hạt cà phê nhân xanh và quả cà phê chín đỏ tại cao nguyên Việt Nam"
                  fallbackTitle="Hạt nhân xanh S18 & Quả chín 100%"
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
                <figcaption className="pt-2.5 pb-1 px-1 flex items-center justify-between text-body-sm text-on-surface-variant">
                  <span>Hạt nhân xanh S18 &amp; quả chín 100%</span>
                  <span className="text-primary tabular-nums">Độ ẩm ≤ 12.5%</span>
                </figcaption>
              </figure>

              {/* Editorial Key Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 lg:gap-4 border-y border-outline-variant py-4 lg:py-5">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Cupping Score
                  </span>
                  <span className="font-headline text-headline-sm lg:text-headline-md text-primary tabular-nums">
                    82.5 – 86.0 PTS
                  </span>
                </div>
                <div className="flex flex-col gap-1 border-l border-outline-variant pl-3 lg:pl-4">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Độ cao vùng trồng
                  </span>
                  <span className="font-headline text-headline-sm lg:text-headline-md text-on-surface tabular-nums">
                    750M – 1,650M
                  </span>
                </div>
                <div className="flex flex-col gap-1 border-l border-outline-variant pl-3 lg:pl-4">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Phương pháp sơ chế
                  </span>
                  <span className="font-headline text-headline-sm lg:text-headline-md text-on-surface">
                    WASHED / HONEY / NATURAL
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 lg:gap-4 pt-1 lg:pt-2">
                <button
                  type="button"
                  onClick={scrollToLots}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary border border-primary px-6 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary hover:border-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Xem các lô hàng hiện tại</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('cashew-w240')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-outline text-on-surface hover:border-primary hover:text-primary rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Nông sản khác: Hạt điều W240</span>
                </button>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5">
              <figure className="border border-outline p-2 bg-surface-container rounded-sm">
                <ResilientImage
                  src={DESIGN_IMAGES.heroGreenCoffee}
                  alt="Cận cảnh hạt cà phê nhân xanh và quả cà phê chín đỏ tại cao nguyên Việt Nam"
                  fallbackTitle="Hạt nhân xanh S18 & Quả chín 100%"
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
                <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between text-body-sm text-on-surface-variant">
                  <span>Hạt nhân xanh S18 &amp; quả chín 100%</span>
                  <span className="text-primary tabular-nums">Độ ẩm ≤ 12.5%</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Current Harvest Lots Interactive Table / Mobile Cards */}
        <section id="current-lots" className="border-b border-outline-variant py-10 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-5 lg:pb-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm lg:text-label-md uppercase tracking-widest text-primary">
                  Current Harvest Lots • Sẵn sàng giao FOB Cát Lái
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
                  Các lô hàng vụ mùa hiện tại
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Lọc theo giống cà phê">
                <button
                  type="button"
                  role="tab"
                  aria-selected={lotFilter === 'all'}
                  onClick={() => setLotFilter('all')}
                  className={`px-4 py-2 border font-label text-label-md uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    lotFilter === 'all'
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface'
                  }`}
                >
                  Tất cả ({COFFEE_LOTS.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lotFilter === 'arabica'}
                  onClick={() => setLotFilter('arabica')}
                  className={`px-4 py-2 border font-label text-label-md uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    lotFilter === 'arabica'
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface'
                  }`}
                >
                  Specialty Arabica
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lotFilter === 'robusta'}
                  onClick={() => setLotFilter('robusta')}
                  className={`px-4 py-2 border font-label text-label-md uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    lotFilter === 'robusta'
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface'
                  }`}
                >
                  Fine Robusta
                </button>
              </div>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block w-full border border-outline bg-surface-container rounded-sm overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[860px]">
                <thead>
                  <tr className="border-b border-outline bg-surface-container-high">
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-surface">
                      Nguồn gốc &amp; Mã lô
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-surface">
                      Giống cà phê
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-surface">
                      Phương pháp chế biến
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-surface">
                      Kích cỡ hạt
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-primary-container">
                      Cupping Score
                    </th>
                    <th scope="col" className="py-4 px-5 font-label text-label-md uppercase tracking-wider text-on-surface text-right">
                      Thông số kỹ thuật
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {filteredLots.map((lot) => (
                    <tr
                      key={lot.id}
                      className="hover:bg-surface-container-high transition-colors duration-150"
                    >
                      <td className="py-4 px-5">
                        <div className="flex flex-col">
                          <span className="text-body-md text-on-surface font-medium">{lot.origin}</span>
                          <span className="text-body-sm text-on-surface-variant tabular-nums">
                            LOT: {lot.id}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-body-md text-on-surface">{lot.varietal}</td>
                      <td className="py-4 px-5">
                        <span className="inline-block px-2.5 py-1 border border-outline text-on-surface text-label-sm uppercase rounded-sm whitespace-nowrap">
                          {lot.process}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-body-md text-on-surface tabular-nums">
                        {lot.screenSize}
                      </td>
                      <td className="py-4 px-5 text-primary font-headline text-headline-sm tabular-nums">
                        {lot.cuppingScore.toFixed(1)} pts
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDownloadSpec(lot)}
                          className="inline-flex items-center justify-center gap-2 bg-surface border border-outline text-on-surface px-3.5 py-2 rounded-sm font-label text-label-md font-medium hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>Tải thông số kỹ thuật</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card-Stacked Editorial List */}
            <div className="md:hidden flex flex-col gap-3">
              {filteredLots.map((lot, idx) => (
                <article
                  key={lot.id}
                  className={`bg-surface-container border p-4 rounded-sm flex flex-col gap-3 ${
                    idx === 0 ? 'border-outline' : 'border-outline-variant'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-title-md text-on-surface">{lot.shortOrigin}</h3>
                      <span className="text-body-sm text-on-surface-variant tabular-nums">
                        {lot.id} • {lot.varietal}
                      </span>
                    </div>
                    <span className="font-headline text-headline-sm text-primary tabular-nums shrink-0">
                      {lot.cuppingScore.toFixed(1)} pts
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm text-on-surface-variant border-t border-outline-variant pt-2.5">
                    <span>
                      {lot.process} • {lot.screenSize}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownloadSpec(lot)}
                      className="text-primary font-label text-label-sm uppercase tracking-wider inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tải Spec</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {toastLot && (
              <div className="border border-primary bg-surface-container px-5 py-3 rounded-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-body-md text-on-surface">
                    Đã mở hồ sơ thông số kỹ thuật lô {toastLot} (độ ẩm, sàng hạt, Cupping Sheet SCA).
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setToastLot(null)}
                  className="text-on-surface-variant hover:text-on-surface text-label-md uppercase whitespace-nowrap shrink-0"
                >
                  Đóng
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Origin Spotlight: Side-by-Side Comparison */}
        <section className="border-b border-outline-variant py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col gap-6 lg:gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm lg:text-label-md uppercase tracking-widest text-primary">
                  Origin Spotlight • Thổ nhưỡng &amp; Độ cao
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
                  Tiêu điểm nguồn gốc
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('origins')}
                className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label text-label-lg uppercase tracking-wider w-fit whitespace-nowrap"
              >
                <span>Khám phá chi tiết vùng trồng</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <article className="bg-surface-container border border-outline p-5 lg:p-6 rounded-sm flex flex-col justify-between gap-6 h-full">
                <div className="flex flex-col gap-5">
                  <ResilientImage
                    src={DESIGN_IMAGES.originDakLak}
                    alt="Vùng trồng cà phê Fine Robusta đất đỏ bazan tại Đắk Lắk"
                    fallbackTitle="Đắk Lắk — Fine Robusta"
                    className="w-full aspect-video object-cover rounded-sm border border-outline-variant"
                  />
                  <header className="flex items-center justify-between border-b border-outline-variant pb-3 gap-4">
                    <div>
                      <span className="font-label text-label-sm uppercase text-primary block">
                        Tây Nguyên
                      </span>
                      <h3 className="font-headline text-headline-md uppercase text-on-surface">
                        Đắk Lắk — Fine Robusta
                      </h3>
                    </div>
                    <span className="font-headline text-headline-sm text-primary tabular-nums shrink-0">
                      750m – 850m
                    </span>
                  </header>
                  <p className="text-body-md text-on-surface-variant text-pretty">
                    Thổ nhưỡng đất đỏ bazan phong hóa từ đá núi lửa kết hợp khí hậu hai mùa mưa nắng rõ rệt tại Cư M&apos;gar và Buôn Ma Thuột tạo ra hạt Robusta mật độ cao, vị socola đen đậm, độ ngọt hậu vị caramel sạch và độ dày (body) vượt trội.
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
                  <div>
                    <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                      Thổ nhưỡng
                    </dt>
                    <dd className="text-body-md text-on-surface font-medium mt-0.5">
                      Đất đỏ Bazan núi lửa
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                      Hương vị đặc trưng
                    </dt>
                    <dd className="text-body-md text-on-surface font-medium mt-0.5">
                      Cacao, hạt dẻ rang, đường nâu
                    </dd>
                  </div>
                </dl>
              </article>

              <article className="bg-surface-container border border-outline p-5 lg:p-6 rounded-sm flex flex-col justify-between gap-6 h-full">
                <div className="flex flex-col gap-5">
                  <ResilientImage
                    src={DESIGN_IMAGES.originCauDat}
                    alt="Đồi cà phê Specialty Arabica trong sương sớm tại Cầu Đất Đà Lạt"
                    fallbackTitle="Cầu Đất — Specialty Arabica"
                    className="w-full aspect-video object-cover rounded-sm border border-outline-variant"
                  />
                  <header className="flex items-center justify-between border-b border-outline-variant pb-3 gap-4">
                    <div>
                      <span className="font-label text-label-sm uppercase text-primary block">
                        Cao nguyên Lâm Viên
                      </span>
                      <h3 className="font-headline text-headline-md uppercase text-on-surface">
                        Cầu Đất — Specialty Arabica
                      </h3>
                    </div>
                    <span className="font-headline text-headline-sm text-primary tabular-nums shrink-0">
                      1,500m – 1,650m
                    </span>
                  </header>
                  <p className="text-body-md text-on-surface-variant text-pretty">
                    Khí hậu ôn đới quanh năm với biên độ nhiệt ngày-đêm lớn giúp quả cà phê Arabica chín chậm, tích tụ lượng đường tự nhiên và axit hữu cơ thanh khiết, mang nốt hương hoa trắng, cam quýt và hậu vị trà ô long.
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
                  <div>
                    <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                      Thổ nhưỡng
                    </dt>
                    <dd className="text-body-md text-on-surface font-medium mt-0.5">
                      Đất thịt pha sét giàu mùn
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                      Hương vị đặc trưng
                    </dt>
                    <dd className="text-body-md text-on-surface font-medium mt-0.5">
                      Hoa nhài, vỏ cam, mật ong
                    </dd>
                  </div>
                </dl>
              </article>
            </div>
          </div>
        </section>

        {/* Packaging & Logistics */}
        <section className="border-b border-outline-variant py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <ResilientImage
                src={DESIGN_IMAGES.logisticsGrainPro}
                alt="Kho bảo quản bao đay 60kg lót túi GrainPro sẵn sàng đóng container 20ft"
                fallbackTitle="Kho bảo quản GrainPro 60kg"
                className="w-full aspect-video object-cover rounded-sm border border-outline"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm lg:text-label-md uppercase tracking-widest text-primary">
                  Packaging &amp; Logistics
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
                  Đóng gói &amp; Năng lực vận chuyển
                </h2>
                <p className="text-body-md text-on-surface-variant text-pretty">
                  Mọi lô hàng xuất khẩu đều được kiểm soát độ ẩm trước khi đóng bao và niêm phong tại kho đạt chuẩn xuất khẩu, đảm bảo giữ nguyên hương vị tươi mới suốt hành trình đường biển.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-surface-container border border-outline-variant p-5 rounded-sm flex flex-col gap-2">
                  <Package className="w-6 h-6 text-primary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm uppercase text-on-surface">
                    Bao đay 60kg
                  </h3>
                  <p className="text-body-sm text-on-surface-variant">
                    Bao đay dệt mới 100% in mã lô truy xuất nguồn gốc và trọng lượng tịnh 60kg/bao.
                  </p>
                </div>
                <div className="bg-surface-container border border-outline-variant p-5 rounded-sm flex flex-col gap-2">
                  <Shield className="w-6 h-6 text-primary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm uppercase text-on-surface">
                    Túi lót GrainPro
                  </h3>
                  <p className="text-body-sm text-on-surface-variant">
                    Túi lót bảo quản kín khí đa lớp ngăn ẩm mốc và oxy hóa suốt 12 tháng.
                  </p>
                </div>
                <div className="bg-surface-container border border-outline-variant p-5 rounded-sm flex flex-col gap-2">
                  <Truck className="w-6 h-6 text-primary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm uppercase text-on-surface tabular-nums">
                    Container 20ft
                  </h3>
                  <p className="text-body-sm text-on-surface-variant tabular-nums">
                    Sức chứa chuẩn 320 bao (19.2 MT) giao FOB Cảng Cát Lái hoặc CIF toàn cầu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimalist Footer with Integrated B2B Sample Request Form */}
      <footer id="sample-form" className="bg-surface-container border-t border-outline">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-headline text-headline-md uppercase text-on-surface">
                Highland Roastery Trade
              </span>
              <p className="text-body-md text-on-surface-variant max-w-sm text-pretty">
                Đơn vị xuất khẩu cà phê nhân xanh đặc sản và nông sản B2B trực tiếp từ Tây Nguyên Việt Nam.
              </p>
              <div className="flex flex-col gap-2 pt-2 text-body-sm text-on-surface-variant">
                <span>Văn phòng giao dịch: Quận 1, TP. Hồ Chí Minh</span>
                <span>Kho kiểm định &amp; đóng gói: Buôn Ma Thuột &amp; Đà Lạt</span>
                <span className="text-primary">export@highlandroastery.vn • +84 28 3822 4910</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-label-sm uppercase tracking-wider text-on-surface-variant border-t border-outline-variant pt-4">
              <button type="button" onClick={() => onNavigate('green-coffee')} className="hover:text-primary">
                Cà phê nhân xanh
              </button>
              <button type="button" onClick={() => onNavigate('cashew-w240')} className="hover:text-primary">
                Hạt điều W240
              </button>
              <button type="button" onClick={() => onNavigate('harvest-calendar')} className="hover:text-primary">
                Lịch thu hoạch
              </button>
              <button type="button" onClick={() => onNavigate('contact')} className="hover:text-primary">
                Liên hệ
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface border border-outline p-6 lg:p-8 rounded-sm">
            <h2 className="font-headline text-headline-md uppercase text-on-surface mb-1">
              Yêu cầu mẫu thử B2B (Green Samples)
            </h2>
            <p className="text-body-sm text-on-surface-variant mb-6">
              Gửi mẫu 300g/lô qua DHL Express trong 48 giờ cho nhà rang xay và đơn vị nhập khẩu.
            </p>

            <form onSubmit={handleSampleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Tên doanh nghiệp
                </span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ví dụ: RoastCraft Europe"
                  className="w-full bg-surface-container border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Email công việc
                </span>
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="buying@roastery.com"
                  className="w-full bg-surface-container border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Lô hàng quan tâm
                </span>
                <select
                  value={sampleSet}
                  onChange={(e) => setSampleSet(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant text-on-surface px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option>Bộ mẫu Specialty Arabica Cầu Đất (3x300g)</option>
                  <option>Bộ mẫu Fine Robusta Đắk Lắk (3x300g)</option>
                  <option>Bộ mẫu tổng hợp Arabica &amp; Robusta (6x300g)</option>
                  <option>Mẫu Hạt điều nhân trắng W240 (500g)</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Quốc gia / Cảng đến
                </span>
                <input
                  type="text"
                  value={destinationPort}
                  onChange={(e) => setDestinationPort(e.target.value)}
                  placeholder="Ví dụ: Hamburg, Đức (FOB / CIF)"
                  className="w-full bg-surface-container border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                {formSubmitted && (
                  <span className="text-body-sm text-success flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Đã ghi nhận yêu cầu cho {companyName || 'quý đối tác'}! Bộ phận xuất khẩu sẽ phản hồi mã vận đơn mẫu trong 24h.
                    </span>
                  </span>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary border border-primary px-6 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary hover:border-secondary transition-colors duration-150 ml-auto whitespace-nowrap"
                >
                  <span>Gửi yêu cầu mẫu thử</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </footer>
    </>
  );
}
