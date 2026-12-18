import { features } from '@/config/features';
import { site } from '@/config/site';

/** Shared by the FAQ page and the support assistant preview, so both give the same answers. */
export const faqs: [string, string][] = [
  ['Can I run more than one branch?', 'Yes. Each branch has its own stock, hours and settings, with transfers between branches and staff access limited by branch. The number of branches depends on your plan.'],
  ['Can I import my products?', 'Yes. Download the Excel or CSV template, fill it in, review the validation results, then import. You can also export your catalog in a form that can be re-imported.'],
  ['Which devices does it run on?', 'It runs in a web browser, and layouts adapt to smaller screens. There is no native mobile app. Printers, barcode scanners and cash drawers have not been certified, so ask about your hardware first.'],
  ['Does it work offline?', 'No. You need an internet connection to sell and to update stock.'],
  ['Does it process card or UPI payments?', 'No. The counter records how a customer paid: cash, card, UPI or wallet, or a split. It does not charge a card or collect money.'],
  [
    'Can my accountant get the data?',
    `Yes, by file export. There is no live sync with accounting software.${features.namedAccountingExports ? ' Export files are available for Tally, Xero, QuickBooks, Zoho and MYOB.' : ''}`,
  ],
  ['How do user permissions work?', 'Built-in roles cover owner, admin, branch manager, cashier and staff. You can create custom roles, adjust individual people and limit access by branch.'],
  ['Do I get an online shop?', 'No. SMBOps provides a Storefront API and a fulfilment console. A developer needs to build or connect your website.'],
  ['Who can see my business data?', 'Each business account is kept separate. Inside your business, people see what their role allows. Formal privacy terms are awaiting approved legal text.'],
  ['How do I get support?', `Support channels and hours have not been published yet.${site.contactEmail ? ` You can write to ${site.contactEmail}.` : ' Use the contact page for current options.'}`],
  ['Are the AI features available today?', 'Not yet. Demand forecasting, price suggestions, smart search, automatic purchase order drafts and the support assistant are previews of planned features, running on sample data. Today, reorder suggestions use rules and averages.'],
];
