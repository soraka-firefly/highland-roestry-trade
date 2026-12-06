import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { CoffeeLot, RouteId } from '../data/catalog';
import { Footer } from '../components/Footer';

interface ContactPageProps {
  onNavigate: (route: RouteId) => void;
  preselectedLot: CoffeeLot | null;
}

export function ContactPage({ onNavigate, preselectedLot }: ContactPageProps) {
  const [fullNameRole, setFullNameRole] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [volumeDemand, setVolumeDemand] = useState('Mẫu thử Green Coffee (300g/lô)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedLot) {
      setVolumeDemand('Mẫu thử Green Coffee (300g/lô)');
      setNotes(
        `Yêu cầu gửi mẫu 300g lô ${preselectedLot.id} (${preselectedLot.shortOrigin} — ${preselectedLot.varietal}, ${preselectedLot.process}).`
      );
      setSubmitted(false);
    }
  }, [preselectedLot]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              B2B Export Desk
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface">
              Liên hệ Giao thương
            </h1>
            <p className="text-body-md text-on-surface-variant text-pretty">
              Đội ngũ kiểm định chất lượng và xuất khẩu của Highland Roastery Trade sẵn sàng hỗ trợ gửi mẫu thử, báo giá FOB/CIF và làm việc trực tiếp cùng nhà rang xay quốc tế.
            </p>

            <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant">
              <div className="bg-surface-container border border-outline-variant p-5 rounded-sm">
                <h2 className="font-headline text-headline-sm uppercase text-primary mb-1">
                  Văn phòng Xuất khẩu TP. HCM
                </h2>
                <p className="text-body-sm text-on-surface-variant">
                  Tầng 12, Tòa nhà Trade Center, Quận 1, TP. Hồ Chí Minh • export@highlandroastery.vn
                </p>
              </div>
              <div className="bg-surface-container border border-outline-variant p-5 rounded-sm">
                <h2 className="font-headline text-headline-sm uppercase text-primary mb-1">
                  Kho Đắk Lắk &amp; Phòng Lab Cầu Đất
                </h2>
                <p className="text-body-sm text-on-surface-variant">
                  KCN Tân An, Buôn Ma Thuột &amp; Xã Xuân Trường, Đà Lạt • +84 28 3822 4910
                </p>
              </div>
            </div>
          </div>

          <div
            id="sample-form"
            className="lg:col-span-7 bg-surface-container border border-outline p-6 lg:p-8 rounded-sm"
          >
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface mb-2">
              Gửi yêu cầu mẫu thử / Hợp đồng
            </h2>
            <p className="text-body-sm text-on-surface-variant mb-6">
              Điền thông tin để nhận bộ mẫu 300g qua DHL hoặc bảng giá hợp đồng Container 20ft.
            </p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Họ tên &amp; Chức vụ
                </span>
                <input
                  type="text"
                  required
                  value={fullNameRole}
                  onChange={(e) => setFullNameRole(e.target.value)}
                  placeholder="Head Roaster / Green Buyer"
                  className="w-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Tên doanh nghiệp
                </span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Tên xưởng rang / công ty"
                  className="w-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
                  className="w-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Nhu cầu sản lượng
                </span>
                <select
                  value={volumeDemand}
                  onChange={(e) => setVolumeDemand(e.target.value)}
                  className="w-full bg-surface border border-outline-variant text-on-surface px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <option>Mẫu thử Green Coffee (300g/lô)</option>
                  <option>1 – 3 x 20ft Container</option>
                  <option>Hợp đồng Hạt điều W240 (16 MT+)</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="text-label-md text-on-surface uppercase tracking-wider">
                  Ghi chú kỹ thuật &amp; Cảng đến
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ghi rõ mã lô, phương pháp sơ chế hoặc điều kiện FOB/CIF..."
                  className="w-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                {submitted && (
                  <span className="text-body-sm text-success flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Đã tiếp nhận yêu cầu B2B từ {companyName || 'đối tác'}. Bộ phận xuất khẩu sẽ phản hồi trong vòng 24 giờ.
                    </span>
                  </span>
                )}
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-7 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-150 ml-auto whitespace-nowrap"
                >
                  Gửi yêu cầu B2B
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
