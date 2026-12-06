import { DESIGN_IMAGES, type RouteId } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

interface ProcessingPageProps {
  onNavigate: (route: RouteId) => void;
}

export function ProcessingPage({ onNavigate }: ProcessingPageProps) {
  return (
    <>
      <main className="flex-1">
        <section className="border-b border-outline-variant py-12 lg:py-14">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Post-Harvest Processing
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface">
                Quy trình sơ chế kiểm soát chặt chẽ
              </h1>
              <p className="text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                100% quả chín được tuyển lựa bằng phương pháp nổi thủy lực trước khi đưa vào bồn lên men kiểm soát nhiệt độ và phơi trên giàn nâng cao trong nhà kính.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ResilientImage
                src={DESIGN_IMAGES.processingRaisedBeds}
                alt="Phơi cà phê nhân trên giàn nâng cao trong nhà kính"
                fallbackTitle="Giàn phơi nâng cao nhà kính"
                className="w-full aspect-video object-cover rounded-sm border border-outline"
              />
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="bg-surface-container border border-outline p-6 rounded-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-primary">Sơ chế ướt</span>
                <h2 className="font-headline text-headline-md uppercase text-on-surface">
                  Full Washed
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Xát vỏ tươi, lên men khô 24–36 giờ để tách nhớt tự nhiên, rửa sạch và phơi giàn 14–16 ngày. Tôn vinh độ trong trẻo, axit thanh và nốt hương hoa.
                </p>
              </div>
              <div className="border-t border-outline-variant pt-4 flex justify-between text-body-sm">
                <span className="text-on-surface-variant">Độ ẩm mục tiêu</span>
                <span className="text-primary tabular-nums font-medium">11.8% – 12.2%</span>
              </div>
            </article>

            <article className="bg-surface-container border border-outline p-6 rounded-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-primary">
                  Sơ chế mật ong
                </span>
                <h2 className="font-headline text-headline-md uppercase text-on-surface">
                  Red &amp; Yellow Honey
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Giữ lại 50% – 100% lớp chất nhầy (mucilage) khi phơi đảo đều mỗi 2 giờ trên giàn lưới. Tạo vị ngọt đậm caramel, mật ong và độ dày cân bằng.
                </p>
              </div>
              <div className="border-t border-outline-variant pt-4 flex justify-between text-body-sm">
                <span className="text-on-surface-variant">Thời gian phơi</span>
                <span className="text-primary tabular-nums font-medium">18 – 22 ngày</span>
              </div>
            </article>

            <article className="bg-surface-container border border-outline p-6 rounded-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-primary">Sơ chế khô</span>
                <h2 className="font-headline text-headline-md uppercase text-on-surface">
                  Natural &amp; Anaerobic
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Phơi nguyên quả chín đỏ (hoặc lên men yếm khí trong bồn kín 72 giờ) giúp đường và hợp chất thơm thẩm thấu sâu vào nhân, tạo hương trái cây chín nổi bật.
                </p>
              </div>
              <div className="border-t border-outline-variant pt-4 flex justify-between text-body-sm">
                <span className="text-on-surface-variant">Thời gian phơi</span>
                <span className="text-primary tabular-nums font-medium">24 – 28 ngày</span>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
