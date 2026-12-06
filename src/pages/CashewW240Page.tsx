import { useState, type FormEvent } from 'react';
import { ArrowRight, Send, CheckCircle2 } from 'lucide-react';
import {
  CASHEW_PACKAGING_OPTIONS,
  CASHEW_SPECS,
  DESIGN_IMAGES,
  type RouteId,
} from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

interface CashewW240PageProps {
  onNavigate: (route: RouteId) => void;
}

export function CashewW240Page({ onNavigate }: CashewW240PageProps) {
  const [selectedPkg, setSelectedPkg] = useState(CASHEW_PACKAGING_OPTIONS[0].value);
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [quantity, setQuantity] = useState('1 x 20ft Container (16 MT)');
  const [incoterms, setIncoterms] = useState('FOB Cảng Cát Lái (TP. HCM)');
  const [portDocs, setPortDocs] = useState('');
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  const handleRfqSubmit = (e: FormEvent) => {
    e.preventDefault();
    setRfqSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <main className="flex-1">
        {/* Product Hero */}
        <section className="border-b border-outline-variant py-10 lg:py-14">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <figure className="border border-outline p-2 bg-surface-container rounded-sm">
                <ResilientImage
                  src={DESIGN_IMAGES.cashewW240}
                  alt="Hạt điều nhân trắng nguyên hạt W240 Bình Phước xuất khẩu"
                  fallbackTitle="Hạt điều nhân trắng W240 — Bình Phước"
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
                <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between text-body-sm text-on-surface-variant">
                  <span>Nhân điều trắng nguyên hạt — Chuẩn AFI</span>
                  <span className="text-primary tabular-nums">220 – 240 hạt/lb</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-1 border border-primary text-primary font-label text-label-sm uppercase rounded-sm whitespace-nowrap">
                  Nông sản xuất khẩu
                </span>
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  Xuất xứ: Bình Phước, Việt Nam
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface text-balance">
                Hạt điều nhân trắng W240
              </h1>

              <p className="text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                Thu hoạch từ vùng đất đỏ Bình Phước, chế biến bằng công nghệ bóc lụa hơi nước không hóa chất, phân loại màu bằng máy bắn màu quang học đạt tiêu chuẩn xuất khẩu AFI và BRCGS.
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-outline-variant py-4">
                <div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    Kích cỡ (Count)
                  </span>
                  <span className="font-headline text-headline-sm lg:text-headline-md text-primary tabular-nums">
                    220–240 / LB
                  </span>
                </div>
                <div className="border-l border-outline-variant pl-4">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    Độ ẩm tối đa
                  </span>
                  <span className="font-headline text-headline-sm lg:text-headline-md text-on-surface tabular-nums">
                    ≤ 5.0%
                  </span>
                </div>
                <div className="border-l border-outline-variant pl-4">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                    MOQ Xuất khẩu
                  </span>
                  <span className="font-headline text-headline-sm lg:text-headline-md text-on-surface tabular-nums">
                    16 MT / 20FT
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('cashew-rfq')}
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Yêu cầu báo giá (RFQ)</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('cashew-specs')}
                  className="inline-flex items-center gap-2 border border-outline text-on-surface px-5 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Xem bảng thông số</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Specifications Table & Packaging Options */}
        <section id="cashew-specs" className="border-b border-outline-variant py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-primary">
                  AFI Standard Specifications
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface mt-1">
                  Bảng thông số kỹ thuật W240
                </h2>
              </div>

              <div className="w-full border border-outline bg-surface-container rounded-sm overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline bg-surface-container-high">
                      <th scope="col" className="py-3.5 px-5 font-label text-label-md uppercase tracking-wider text-on-primary-container">
                        Chỉ tiêu kiểm định
                      </th>
                      <th scope="col" className="py-3.5 px-5 font-label text-label-md uppercase tracking-wider text-on-primary-container">
                        Tiêu chuẩn xuất khẩu (AFI)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {CASHEW_SPECS.map((spec) => (
                      <tr
                        key={spec.label}
                        className="hover:bg-surface-container-high transition-colors duration-150"
                      >
                        <td className="py-3.5 px-5 text-on-surface-variant text-body-md">
                          {spec.label}
                        </td>
                        <td
                          className={`py-3.5 px-5 text-on-surface font-medium text-body-md ${
                            spec.tabular ? 'tabular-nums' : ''
                          }`}
                        >
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Packaging Options */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-primary">
                  Export Packaging
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface mt-1">
                  Tùy chọn đóng gói
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {CASHEW_PACKAGING_OPTIONS.map((pkg) => {
                  const isSelected = selectedPkg === pkg.value;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkg(pkg.value)}
                      className={`text-left border bg-surface-container p-5 rounded-sm transition-colors duration-150 ${
                        isSelected
                          ? 'border-primary'
                          : 'border-outline-variant hover:border-primary'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="font-headline text-headline-sm uppercase text-on-surface">
                          {pkg.title}
                        </h3>
                        <span
                          className={`text-label-sm uppercase shrink-0 ${
                            isSelected || pkg.badgeHighlighted
                              ? 'text-primary border border-primary px-2 py-0.5 rounded-sm'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      </div>
                      <p className="text-body-sm text-on-surface-variant">{pkg.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Integrated RFQ Form */}
        <section id="cashew-rfq" className="py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
            <div className="bg-surface-container border border-outline p-6 lg:p-10 rounded-sm">
              <div className="max-w-2xl mb-8">
                <span className="font-label text-label-md uppercase tracking-widest text-primary">
                  Request For Quotation (RFQ)
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface mt-1">
                  Yêu cầu báo giá Hạt điều W240
                </h2>
                <p className="text-body-md text-on-surface-variant mt-2">
                  Nhận báo giá FOB Cảng Cát Lái hoặc CIF chi tiết kèm lịch tàu trong vòng 12 giờ làm việc.
                </p>
              </div>

              <form onSubmit={handleRfqSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-on-surface uppercase tracking-wider">
                    Tên doanh nghiệp
                  </span>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Tên công ty nhập khẩu"
                    className="w-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-on-surface uppercase tracking-wider">
                    Email liên hệ
                  </span>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-on-surface uppercase tracking-wider">
                    Số lượng dự kiến
                  </span>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full bg-surface border border-outline-variant text-on-surface px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option>1 x 20ft Container (16 MT)</option>
                    <option>2 – 5 x 20ft Containers (32 – 80 MT)</option>
                    <option>1 x 40ft Container (26 MT)</option>
                    <option>Đơn hàng thử nghiệm (LCL 1 – 5 MT)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-on-surface uppercase tracking-wider">
                    Quy cách đóng gói
                  </span>
                  <select
                    value={selectedPkg}
                    onChange={(e) => setSelectedPkg(e.target.value)}
                    className="w-full bg-surface border border-outline-variant text-on-surface px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {CASHEW_PACKAGING_OPTIONS.map((pkg) => (
                      <option key={pkg.id} value={pkg.value}>
                        {pkg.value}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-on-surface uppercase tracking-wider">
                    Điều kiện giao hàng (Incoterms)
                  </span>
                  <select
                    value={incoterms}
                    onChange={(e) => setIncoterms(e.target.value)}
                    className="w-full bg-surface border border-outline-variant text-on-surface px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option>FOB Cảng Cát Lái (TP. HCM)</option>
                    <option>CIF Cảng đích (Ghi rõ tên cảng)</option>
                    <option>CNF / CFR</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-on-surface uppercase tracking-wider">
                    Cảng đích &amp; Yêu cầu chứng từ
                  </span>
                  <input
                    type="text"
                    value={portDocs}
                    onChange={(e) => setPortDocs(e.target.value)}
                    placeholder="Ví dụ: Rotterdam, C/O EUR.1"
                    className="w-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant px-4 py-2.5 rounded-sm text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>

                <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-outline-variant">
                  {rfqSubmitted && (
                    <span className="text-body-md text-success flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>
                        Đã tiếp nhận yêu cầu báo giá (RFQ) cho {companyName || 'đối tác'} ({quantity}, {selectedPkg}). Bộ phận xuất khẩu sẽ gửi Proforma Invoice &amp; COA qua email.
                      </span>
                    </span>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-primary text-on-primary px-7 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-150 ml-auto whitespace-nowrap"
                  >
                    <span>Gửi yêu cầu báo giá (RFQ)</span>
                    <Send className="w-[18px] h-[18px]" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
