import type { ShotId } from '@/components/Shot';

export type Industry = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  seo: string;
  hero: { shot: ShotId; mobile?: ShotId; alt: string };
  challenges: { challenge: string; answer: string; ids: string[] }[];
  spotlight: { shot: ShotId; title: string; body: string; alt: string };
  day: { time: string; what: string }[];
  limits: string[];
  products: string[];
};

export const industries: Industry[] = [
  {
    slug: 'food-and-beverage',
    name: 'Food and beverage',
    headline: 'Run the pass, the pantry and the till together.',
    summary: 'For cafés and restaurants that need to know what each plate takes out of the storeroom.',
    seo: 'Point of sale and inventory for cafés and restaurants with recipes, wastage and dine-in, takeaway and delivery orders.',
    hero: { shot: 'pos', alt: 'Point of sale with dine in, takeaway and delivery options above the current order' },
    challenges: [
      { challenge: 'Ingredients vanish between delivery and plate', answer: 'Set dishes up as recipes so each sale deducts what goes into them.', ids: ['B3'] },
      { challenge: 'Orders arrive in three ways', answer: 'Mark each order dine-in, takeaway or delivery at the counter.', ids: ['E2'] },
      { challenge: 'Portions and sizes differ', answer: 'Give each variant its own price and its own stock.', ids: ['B2'] },
      { challenge: 'Waste eats margin quietly', answer: 'Log spoilage, spillage and over-production with the estimated cost.', ids: ['C7'] },
    ],
    spotlight: { shot: 'wastage', title: 'See what went in the bin', body: 'Wastage by reason and by item, in money.', alt: 'Wastage report by reason and product' },
    day: [
      { time: 'Open', what: 'Open the register with a float.' },
      { time: 'Service', what: 'Sell dine-in and takeaway orders.' },
      { time: 'Delivery', what: 'Receive from your suppliers and record rejects.' },
      { time: 'Close', what: 'Log wastage and count the drawer.' },
    ],
    limits: ['No table reservations or kitchen display screen.', 'No batch or expiry tracking.'],
    products: ['point-of-sale', 'inventory', 'purchasing'],
  },
  {
    slug: 'retail',
    name: 'Retail',
    headline: 'Thousands of items. One list you can trust.',
    summary: 'For shops that live and die by what is on the shelf, from general stores to clothing and electronics.',
    seo: 'Retail point of sale and inventory with bulk product import, variants, promotions, refunds and reorder suggestions.',
    hero: { shot: 'products', alt: 'Product catalog with prices, SKUs, barcodes and online availability' },
    challenges: [
      { challenge: 'Typing in the catalog is the barrier to switching', answer: 'Import products from a spreadsheet template, check the validation report, then confirm.', ids: ['B6'] },
      { challenge: 'Sizes and colours multiply', answer: 'Use variants, with SKUs and barcodes you can generate.', ids: ['B1', 'B2'] },
      { challenge: 'Best sellers run out first', answer: 'Reorder points and suggestions show what is due.', ids: ['C3'] },
      { challenge: 'Offers and returns get messy', answer: 'Rule-based promotions and approved refunds with restocking.', ids: ['E5', 'E6'] },
    ],
    spotlight: { shot: 'import', title: 'Bring your list with you', body: 'Rows are checked before anything is saved.', alt: 'Bulk product import dialog with Excel and CSV templates' },
    day: [
      { time: 'Open', what: 'Check alerts for low stock.' },
      { time: 'Trade', what: 'Sell, discount and attach loyal customers.' },
      { time: 'Reorder', what: 'Turn suggestions into purchase orders.' },
      { time: 'Close', what: 'Reconcile the drawer and review revenue.' },
    ],
    limits: ['No batch or expiry tracking.', 'Barcode scanner models have not been certified; test yours first.'],
    products: ['inventory', 'point-of-sale', 'loyalty'],
  },
  {
    slug: 'jewellery',
    name: 'Jewellery',
    headline: 'Billing that looks the part. Control that holds.',
    summary: 'For showrooms where the invoice matters as much as the piece, and discounts need to be accountable.',
    seo: 'Jewellery showroom billing with invoice designs for weight, purity and making charges, plus roles and price override reporting.',
    hero: { shot: 'templates', alt: 'Invoice template library including two jewellery designs' },
    challenges: [
      { challenge: 'A thermal slip is not enough', answer: 'Two jewellery invoice designs lay out weight, purity and making charges.', ids: ['E4'] },
      { challenge: 'Price changes need oversight', answer: 'Limit who can do what, and review price overrides in reports.', ids: ['A6', 'I2'] },
      { challenge: 'Stock value is high', answer: 'Count regularly and review the value of any variance before approving it.', ids: ['C5'] },
      { challenge: 'Relationships last years', answer: 'Keep customer profiles with their order history and spend.', ids: ['G1'] },
    ],
    spotlight: { shot: 'role-cashier', title: 'Decide what the counter can do', body: 'Switch off voids, refunds and edits for a role.', alt: 'Cashier role with void and refund permissions turned off' },
    day: [
      { time: 'Open', what: 'Open the register under your own login.' },
      { time: 'Sale', what: 'Bill the customer with your invoice design.' },
      { time: 'Review', what: 'Check overrides and the audit log.' },
      { time: 'Count', what: 'Run a stock take and post the result.' },
    ],
    limits: ['No live metal-rate feed.', 'No hallmark or piece-by-piece tagging module.', 'No claim of regulatory compliance: check your invoice requirements with your accountant.'],
    products: ['point-of-sale', 'control', 'inventory'],
  },
  {
    slug: 'wholesale',
    name: 'Wholesale',
    headline: 'Buy in volume without losing the thread.',
    summary: 'For businesses that compare quotes, move stock between locations and watch what they owe.',
    seo: 'Wholesale purchasing with RFQs, purchase orders, goods receipts, three-way matching, transfers and payables.',
    hero: { shot: 'po', alt: 'Purchase order with order total, amount due and status steps' },
    challenges: [
      { challenge: 'Supplier prices keep moving', answer: 'Request quotes from several vendors and compare before awarding.', ids: ['D3', 'D10'] },
      { challenge: 'Deliveries rarely match the order', answer: 'Record accepted and rejected quantities, then match the bill to them.', ids: ['D5', 'D7'] },
      { challenge: 'Stock sits in the wrong warehouse', answer: 'Request and track transfers between locations.', ids: ['C6'] },
      { challenge: 'Cash is tied up in payables', answer: 'See what is due, overdue and coming up.', ids: ['D8'] },
    ],
    spotlight: { shot: 'transfers', title: 'Move stock deliberately', body: 'Both ends see the same request.', alt: 'Stock transfers between branches' },
    day: [
      { time: 'Plan', what: 'Review reorder suggestions.' },
      { time: 'Buy', what: 'Quote, order and approve.' },
      { time: 'Receive', what: 'Check goods in.' },
      { time: 'Settle', what: 'Match bills and record payments.' },
    ],
    limits: ['No sales-order or customer credit ledger module.', 'No batch or expiry tracking.'],
    products: ['purchasing', 'inventory', 'multi-branch'],
  },
];
