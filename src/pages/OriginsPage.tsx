import { ArrowRight } from 'lucide-react';
import { DESIGN_IMAGES, type RouteId } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

interface OriginsPageProps {
  onNavigate: (route: RouteId) => void;
}

export function OriginsPage({ onNavigate }: OriginsPageProps) {
  return (
    <>
      <main className="flex-1">
        <section className="border-b border-outline-variant py-12 lg:py-14">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              Terroir &amp; Direct Farmer Partnerships
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface">
              Hai vùng nguyên liệu trọng điểm
            </h1>
            <p className="text-body-md lg:text-body-lg text-on-surface-variant max-w-prose">
              Chúng tôi hợp tác trực tiếp với hơn 420 hộ nông dân và hợp tác xã tại Cầu Đất (Lâm Đồng) và Cư M&apos;gar (Đắk Lắk), cam kết thu hái 100% quả chín đỏ và truy xuất đến từng thửa vườn.
            </p>
          </div>
        </section>

        <section className="border-b border-outline-variant py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <ResilientImage
                src={DESIGN_IMAGES.originCauDat}
                alt="Vùng trồng Cầu Đất Đà Lạt"
                fallbackTitle="Cầu Đất, Đà Lạt — Specialty Arabica"
                className="w-full aspect-video object-cover rounded-sm border border-outline"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase text-primary tabular-nums">
                12°00&apos;N 108°32&apos;E • Độ cao 1,500m – 1,650m
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
                Cầu Đất, Đà Lạt — Specialty Arabica
              </h2>
              <p className="text-body-md text-on-surface-variant text-pretty">
                Nằm trên cao nguyên Lâm Viên với nhiệt độ trung bình 18°C và lượng mưa phân bổ đều, cây Arabica phát triển chậm, giúp hạt tích tụ hàm lượng đường và axit malic/citric cân bằng.
              </p>
              <div className="grid grid-cols-2 gap-4 border-t border-outline-variant pt-4">
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    Giống chủ lực
                  </span>
                  <span className="text-body-md text-on-surface font-medium">
                    Yellow Bourbon, Typica, Catimor
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    Vụ thu hoạch
                  </span>
                  <span className="text-body-md text-on-surface font-medium tabular-nums">
                    Tháng 11 – Tháng 2
                  </span>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('green-coffee')}
                  className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label text-label-md uppercase tracking-wider"
                >
                  <span>Xem các lô Arabica Cầu Đất</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5 order-2 lg:order-1">
              <span className="font-label text-label-md uppercase text-primary tabular-nums">
                12°48&apos;N 108°04&apos;E • Độ cao 750m – 850m
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
                Cư M&apos;gar, Đắk Lắk — Fine Robusta
              </h2>
              <p className="text-body-md text-on-surface-variant text-pretty">
                Tầng đất đỏ bazan dày giàu khoáng chất tại thủ phủ cà phê Buôn Ma Thuột mang lại hạt Robusta chắc khỏe, hàm lượng cafein và chất hòa tan cao, thích hợp cho cả Espresso Blend lẫn Single Origin Fine Robusta.
              </p>
              <div className="grid grid-cols-2 gap-4 border-t border-outline-variant pt-4">
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    Giống chủ lực
                  </span>
                  <span className="text-body-md text-on-surface font-medium">
                    TR4, Robusta Sẻ, Xanh Lùn
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    Vụ thu hoạch
                  </span>
                  <span className="text-body-md text-on-surface font-medium tabular-nums">
                    Tháng 12 – Tháng 3
                  </span>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('green-coffee')}
                  className="inline-flex items-center gap-2 text-primary hover:text-secondary font-label text-label-md uppercase tracking-wider"
                >
                  <span>Xem các lô Fine Robusta Đắk Lắk</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <ResilientImage
                src={DESIGN_IMAGES.originDakLak}
                alt="Vùng trồng Đắk Lắk"
                fallbackTitle="Cư M'gar, Đắk Lắk — Fine Robusta"
                className="w-full aspect-video object-cover rounded-sm border border-outline"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
