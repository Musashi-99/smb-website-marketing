// Generates the website's product imagery from the authentic product screenshots.
// Run `npm run images` when the screenshots change; outputs are committed assets.
// Crops are [left, top, right, bottom] in source pixels. Nothing is ever redrawn or stretched.
import sharp from 'sharp';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve(process.argv[2] ?? '../SMBOPS_PRODUCT_INTELLIGENCE/CURRENT_FRONTEND_SCREENSHOTS');
const OUT = path.resolve('public/shots');

const CROPS = {
  dashboard: ['01-current-dashboard', [286, 81, 1414, 493]],
  session: ['61-current-session-detail', [284, 270, 952, 754]],
  pos: ['146-current-pos-cart-with-item', [0, 62, 1440, 900]],
  payment: ['169-current-pos-payment', [654, 166, 1338, 622]],
  'payment-full': ['169-current-pos-payment', [0, 62, 1440, 900]],
  inventory: ['20-current-inventory', [284, 76, 1420, 880]],
  'stock-moves': ['126-current-tab-inventory-transactions', [284, 76, 1416, 880]],
  'reorder-filters': ['21-current-reorder-suggestions', [276, 318, 1424, 668]],
  'stock-take': ['27-current-stock-take-detail', [284, 118, 1432, 890]],
  wastage: ['89-current-report-wastage', [284, 270, 1420, 872]],
  products: ['12-current-products', [276, 72, 1424, 890]],
  import: ['112-current-modal-bulk-import', [400, 54, 1040, 846]],
  requisition: ['38-current-requisition-detail', [284, 118, 1432, 846]],
  po: ['35-current-purchase-order-detail', [284, 118, 1432, 748]],
  invoice: ['46-current-vendor-invoice-detail', [284, 118, 1432, 688]],
  receipt: ['35-current-purchase-order-detail-full', [284, 1314, 1416, 1504]],
  'match-rules': ['44-current-vendor-invoices', [284, 330, 1432, 880]],
  'role-cashier': ['67-current-role-detail-cashier', [284, 100, 1432, 826]],
  roles: ['66-current-roles', [284, 112, 1432, 874]],
  audit: ['71-current-audit-log', [284, 76, 1432, 860]],
  branches: ['69-current-branches', [276, 72, 1424, 596]],
  transfer: ['30-current-transfer-detail', [284, 118, 1432, 846]],
  transfers: ['28-current-transfers', [284, 76, 1432, 860]],
  revenue: ['74-current-report-revenue', [284, 76, 1432, 790]],
  performance: ['76-current-report-product-performance', [284, 434, 1424, 806]],
  export: ['136-current-tab-accounting-export', [284, 268, 1416, 668]],
  loyalty: ['57-current-loyalty', [284, 76, 1416, 764]],
  tiers: ['143-current-tab-loyalty-tiers', [284, 360, 1416, 704]],
  discounts: ['19-current-discounts', [284, 76, 1432, 880]],
  'online-orders': ['63-current-online-store', [276, 400, 1424, 868]],
  'api-reference': ['142-current-tab-online-store-api-reference', [284, 622, 1416, 892]],
  templates: ['50-current-invoice-templates', [284, 288, 1432, 896]],
  vendors: ['31-current-vendors', [284, 76, 1432, 890]],
  attendance: ['68-current-attendance', [284, 76, 1432, 890]],
  'pm-board': ['72-current-pm-board', [284, 76, 1432, 890]],
  'unit-costs': ['22-current-unit-costs', [284, 76, 1432, 890]],
  'tax-rates': ['18-current-tax-rates', [284, 76, 1432, 890]],
};

// Phone crops: a tighter region of the same capture, so interface text stays readable.
// The Shot component picks up `<id>-mobile` automatically.
const PHONE = {
  dashboard: ['160-current-dashboard-mobile', [8, 116, 382, 574]],
  pos: ['146-current-pos-cart-with-item', [0, 330, 640, 790]],
  inventory: ['20-current-inventory', [296, 250, 864, 880]],
  'stock-moves': ['126-current-tab-inventory-transactions', [296, 240, 940, 880]],
  'reorder-filters': ['21-current-reorder-suggestions', [284, 318, 1000, 668]],
  'stock-take': ['27-current-stock-take-detail', [284, 118, 860, 650]],
  wastage: ['89-current-report-wastage', [284, 270, 860, 872]],
  products: ['12-current-products', [284, 380, 900, 890]],
  requisition: ['38-current-requisition-detail', [284, 118, 900, 500]],
  po: ['35-current-purchase-order-detail', [284, 118, 960, 560]],
  receipt: ['35-current-purchase-order-detail-full', [284, 1314, 980, 1504]],
  invoice: ['46-current-vendor-invoice-detail', [284, 118, 940, 688]],
  'match-rules': ['44-current-vendor-invoices', [284, 330, 900, 660]],
  'role-cashier': ['67-current-role-detail-cashier', [284, 100, 864, 460]],
  roles: ['66-current-roles', [284, 380, 1130, 874]],
  audit: ['71-current-audit-log', [284, 200, 1000, 640]],
  branches: ['69-current-branches', [284, 340, 960, 576]],
  transfer: ['30-current-transfer-detail', [284, 118, 864, 480]],
  transfers: ['28-current-transfers', [284, 300, 852, 860]],
  performance: ['76-current-report-product-performance', [284, 434, 1048, 806]],
  loyalty: ['57-current-loyalty', [284, 76, 860, 520]],
  tiers: ['143-current-tab-loyalty-tiers', [284, 360, 975, 704]],
  discounts: ['19-current-discounts', [284, 76, 864, 480]],
  'online-orders': ['63-current-online-store', [284, 400, 900, 660]],
  'api-reference': ['142-current-tab-online-store-api-reference', [284, 622, 900, 892]],
  templates: ['50-current-invoice-templates', [292, 572, 1048, 896]],
  vendors: ['31-current-vendors', [284, 76, 900, 640]],
  attendance: ['68-current-attendance', [284, 76, 900, 640]],
  'pm-board': ['72-current-pm-board', [284, 76, 900, 640]],
  'unit-costs': ['22-current-unit-costs', [284, 76, 900, 640]],
  'tax-rates': ['18-current-tax-rates', [284, 76, 900, 640]],
};
for (const [id, def] of Object.entries(PHONE)) CROPS[`${id}-mobile`] = def;

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
const manifest = {};

for (const [id, [file, [l, t, r, b]]] of Object.entries(CROPS)) {
  const source = path.join(SRC, `${file}.png`);
  const meta = await sharp(source).metadata();
  const left = Math.max(0, l), top = Math.max(0, t);
  const width = Math.min(r, meta.width) - left, height = Math.min(b, meta.height) - top;
  const crop = await sharp(source).extract({ left, top, width, height }).png().toBuffer();
  const widths = [...new Set([640, width].filter((w) => w <= width))];
  if (!widths.length) widths.push(width);
  for (const w of widths) {
    const base = sharp(crop).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 62, effort: 6 }).toFile(path.join(OUT, `${id}-${w}.avif`));
    await base.clone().webp({ quality: 84 }).toFile(path.join(OUT, `${id}-${w}.webp`));
  }
  manifest[id] = { width, height, widths, source: `${file}.png` };
}

await mkdir('src/content', { recursive: true });
await writeFile('src/content/shots.json', JSON.stringify(manifest, null, 2) + '\n');

// Social sharing image: brand line plus the real dashboard.
const dash = await sharp(path.join(SRC, '01-current-dashboard.png'))
  .extract({ left: 276, top: 72, width: 1148, height: 436 })
  .resize({ width: 1080 }).png().toBuffer();
const dm = await sharp(dash).metadata();
const card = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#0E0E10"/>
<rect x="60" y="52" width="40" height="8" rx="4" fill="#F97316"/><rect x="70" y="66" width="40" height="8" rx="4" fill="#F9FAFB"/><rect x="80" y="80" width="40" height="8" rx="4" fill="#F59E0B"/>
<text x="140" y="80" font-family="Inter, Segoe UI, Arial" font-size="30" font-weight="700" fill="#F9FAFB">SMBOps</text>
<text x="60" y="158" font-family="Inter, Segoe UI, Arial" font-size="45" font-weight="700" letter-spacing="-1" fill="#F9FAFB">Your counter, stockroom and books. In sync.</text>
</svg>`);
await sharp(card)
  .composite([{ input: dash, left: 60, top: 190 }])
  .extract({ left: 0, top: 0, width: 1200, height: Math.min(630, 190 + dm.height + 20) })
  .png({ compressionLevel: 9 }).toFile('public/og.png');

console.log(`${Object.keys(manifest).length} shots written to public/shots, plus public/og.png`);
