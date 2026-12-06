export type RouteId =
  | 'home'
  | 'green-coffee'
  | 'origins'
  | 'processing'
  | 'harvest-calendar'
  | 'cashew-w240'
  | 'contact';

export interface CoffeeLot {
  id: string;
  category: 'arabica' | 'robusta';
  categoryLabel: string;
  origin: string;
  shortOrigin: string;
  altitude: string;
  varietal: string;
  process: string;
  screenSize: string;
  cuppingScore: number;
  inventoryMT: string;
  moisture: string;
  waterActivity: string;
  defects: string;
  density: string;
  tastingNotes: string;
  harvestWindow: string;
  fobPort: string;
  cuppingProfile: {
    fragrance: number;
    flavor: number;
    aftertaste: number;
    acidity: number;
    body: number;
    balance: number;
  };
}

export const DESIGN_IMAGES = {
  heroGreenCoffee: '/src/assets/images/hero_green_coffee_1796592946087.jpg',
  originDakLak: '/src/assets/images/origin_daklak_robusta_1796592938453.jpg',
  originCauDat: '/src/assets/images/origin_caudat_arabica_1796592936849.jpg',
  logisticsGrainPro: '/src/assets/images/logistics_grainpro_warehouse_1796592937229.jpg',
  cashewW240: '/src/assets/images/cashew_w240_kernels_1796592939241.jpg',
  processingRaisedBeds: '/src/assets/images/processing_raised_beds_1796592939351.jpg',
};

export const COFFEE_LOTS: CoffeeLot[] = [
  {
    id: 'HRT-CD-2601',
    category: 'arabica',
    categoryLabel: 'Specialty Arabica',
    origin: 'Cầu Đất, Đà Lạt (1,600m)',
    shortOrigin: 'Cầu Đất, Đà Lạt',
    altitude: '1,600m',
    varietal: 'Yellow Bourbon',
    process: 'Washed',
    screenSize: 'S18 (95%)',
    cuppingScore: 86.0,
    inventoryMT: '14.4 MT',
    moisture: '11.9%',
    waterActivity: '0.54 Aw',
    defects: '0 Cat.1 / 2 Cat.2 per 300g',
    density: '712 g/L',
    tastingNotes: 'Hương hoa nhài, cam bergamot, mật ong rừng và hậu vị sạch.',
    harvestWindow: 'Tháng 11 – Tháng 2',
    fobPort: 'FOB Cảng Cát Lái (TP. HCM)',
    cuppingProfile: {
      fragrance: 8.25,
      flavor: 8.25,
      aftertaste: 8.0,
      acidity: 8.25,
      body: 7.75,
      balance: 8.25,
    },
  },
  {
    id: 'HRT-LD-2604',
    category: 'arabica',
    categoryLabel: 'Specialty Arabica',
    origin: 'Lạc Dương, Đà Lạt (1,520m)',
    shortOrigin: 'Lạc Dương, Đà Lạt',
    altitude: '1,520m',
    varietal: 'Catimor Chọn lọc',
    process: 'Red Honey',
    screenSize: 'S18 (92%)',
    cuppingScore: 84.5,
    inventoryMT: '19.2 MT',
    moisture: '12.1%',
    waterActivity: '0.56 Aw',
    defects: '0 Cat.1 / 3 Cat.2 per 300g',
    density: '704 g/L',
    tastingNotes: 'Cân bằng giữa vị ngọt caramel, mơ chín và trà đen.',
    harvestWindow: 'Tháng 11 – Tháng 2',
    fobPort: 'FOB Cảng Cát Lái (TP. HCM)',
    cuppingProfile: {
      fragrance: 8.0,
      flavor: 8.0,
      aftertaste: 7.75,
      acidity: 7.75,
      body: 8.0,
      balance: 8.0,
    },
  },
  {
    id: 'HRT-DL-2608',
    category: 'robusta',
    categoryLabel: 'Fine Robusta',
    origin: "Cư M'gar, Đắk Lắk (820m)",
    shortOrigin: "Cư M'gar, Đắk Lắk",
    altitude: '820m',
    varietal: 'Fine Robusta TR4',
    process: 'Natural',
    screenSize: 'S18 (Clean)',
    cuppingScore: 83.5,
    inventoryMT: '38.4 MT',
    moisture: '12.2%',
    waterActivity: '0.55 Aw',
    defects: '0 Cat.1 / 4 Cat.2 per 300g',
    density: '698 g/L',
    tastingNotes: 'Crema dày, hương cacao đậm, hạt phỉ rang và hậu vị ngọt.',
    harvestWindow: 'Tháng 12 – Tháng 3',
    fobPort: 'FOB Cảng Cát Lái (TP. HCM)',
    cuppingProfile: {
      fragrance: 7.75,
      flavor: 8.0,
      aftertaste: 7.75,
      acidity: 7.5,
      body: 8.5,
      balance: 7.75,
    },
  },
  {
    id: 'HRT-DL-2611',
    category: 'robusta',
    categoryLabel: 'Fine Robusta',
    origin: "Ea H'leo, Đắk Lắk (780m)",
    shortOrigin: "Ea H'leo, Đắk Lắk",
    altitude: '780m',
    varietal: 'Robusta Sẻ',
    process: 'Honey',
    screenSize: 'S16 (94%)',
    cuppingScore: 82.5,
    inventoryMT: '24.0 MT',
    moisture: '12.0%',
    waterActivity: '0.55 Aw',
    defects: '0 Cat.1 / 5 Cat.2 per 300g',
    density: '692 g/L',
    tastingNotes: 'Vị đắng thanh, đường mía nâu, ít gắt, phù hợp phối trộn Espresso.',
    harvestWindow: 'Tháng 12 – Tháng 3',
    fobPort: 'FOB Cảng Cát Lái (TP. HCM)',
    cuppingProfile: {
      fragrance: 7.5,
      flavor: 7.75,
      aftertaste: 7.75,
      acidity: 7.25,
      body: 8.25,
      balance: 7.75,
    },
  },
  {
    id: 'HRT-CD-2615',
    category: 'arabica',
    categoryLabel: 'Specialty Arabica',
    origin: 'Cầu Đất, Đà Lạt (1,650m)',
    shortOrigin: 'Cầu Đất, Đà Lạt',
    altitude: '1,650m',
    varietal: 'Typica',
    process: 'Anaerobic Natural',
    screenSize: 'S16 / S18',
    cuppingScore: 85.5,
    inventoryMT: '8.4 MT',
    moisture: '11.8%',
    waterActivity: '0.53 Aw',
    defects: '0 Cat.1 / 2 Cat.2 per 300g',
    density: '716 g/L',
    tastingNotes: 'Hương quả mọng chín, rượu vang đỏ và socola sữa.',
    harvestWindow: 'Tháng 11 – Tháng 2',
    fobPort: 'FOB Cảng Cát Lái (TP. HCM)',
    cuppingProfile: {
      fragrance: 8.25,
      flavor: 8.25,
      aftertaste: 8.0,
      acidity: 8.0,
      body: 8.0,
      balance: 8.0,
    },
  },
];

export const CASHEW_SPECS = [
  { label: 'Phân loại kích cỡ (Grade)', value: 'W240 (White Whole • 220–240 hạt/lb)', tabular: true },
  { label: 'Độ ẩm (Moisture)', value: 'Tối đa 5.0%', tabular: true },
  { label: 'Tỷ lệ hạt vỡ (Broken)', value: '≤ 5.0%', tabular: true },
  { label: 'Hạt lỗi / Sâu / Đốm (Defects)', value: '≤ 1.0% (Không tạp chất lạ)', tabular: true },
  { label: 'Vỏ lụa sót (Adhering Testa)', value: '≤ 1.5% (Làm sạch bằng hơi nước)', tabular: true },
  { label: 'Chứng nhận an toàn', value: 'BRCGS, HACCP, Halal, Kosher, Phytosanitary', tabular: false },
];

export const CASHEW_PACKAGING_OPTIONS = [
  {
    id: 'flexi-22-68',
    value: 'Túi hút chân không Flexi-Pouch 22.68kg',
    title: 'Túi hút chân không 22.68 kg (50 lbs)',
    badge: 'Phổ biến',
    badgeHighlighted: true,
    description:
      'Bơm khí Nitơ bảo quản, đặt trong thùng carton 5 lớp chịu lực. Tải trọng 700 thùng / Container 20ft (15.88 MT).',
  },
  {
    id: 'tin-11-34',
    value: 'Hộp thiếc 2 x 11.34kg (Tin Cans)',
    title: 'Hộp thiếc 2 x 11.34 kg (Tin Cans)',
    badge: 'OEM / Retail',
    badgeHighlighted: false,
    description:
      '2 hộp thiếc hút chân không bơm CO2 trong 1 thùng carton 22.68kg, chống va đập tuyệt đối khi vận chuyển xa.',
  },
  {
    id: 'oem-custom',
    value: 'Bao Jumbo / Đóng gói theo yêu cầu OEM',
    title: 'Đóng gói OEM / Nhãn riêng',
    badge: 'Custom',
    badgeHighlighted: false,
    description:
      'Hỗ trợ in nhãn thùng, mã vạch GS1 và chứng từ C/O Form A/D/EUR.1 theo yêu cầu nhà nhập khẩu.',
  },
];

export const HARVEST_CALENDAR_ROWS = [
  {
    commodity: 'Specialty Arabica — Cầu Đất, Đà Lạt',
    harvestMonths: 'Tháng 11 – Tháng 2',
    preShipMonths: 'Tháng 1 – Tháng 3',
    fobWindow: 'Tháng 2 – Tháng 9 (GrainPro)',
    harvestRange: [11, 12, 1, 2],
    preShipRange: [1, 2, 3],
    fobRange: [2, 3, 4, 5, 6, 7, 8, 9],
  },
  {
    commodity: "Fine Robusta — Cư M'gar, Đắk Lắk",
    harvestMonths: 'Tháng 12 – Tháng 3',
    preShipMonths: 'Tháng 2 – Tháng 4',
    fobWindow: 'Tháng 3 – Tháng 11 (Quanh năm)',
    harvestRange: [12, 1, 2, 3],
    preShipRange: [2, 3, 4],
    fobRange: [3, 4, 5, 6, 7, 8, 9, 10, 11],
  },
  {
    commodity: 'Hạt điều nhân trắng W240 — Bình Phước',
    harvestMonths: 'Tháng 2 – Tháng 5',
    preShipMonths: 'Quanh năm (Hút chân không)',
    fobWindow: 'Quanh năm (15 ngày sau RFQ)',
    harvestRange: [2, 3, 4, 5],
    preShipRange: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    fobRange: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  },
];
