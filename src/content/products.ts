/**
 * Product claims, in one place. Each capability cites the feature IDs it rests on
 * (SMBOPS_PRODUCT_INTELLIGENCE/02_COMPLETE_FEATURE_INVENTORY.md). Only FULL features are claimed
 * outright; anything optional is gated by config/features.ts.
 */
import { features } from '@/config/features';
import type { ShotId } from '@/components/Shot';

export type Capability = { title: string; body: string; ids: string[] };

export type ProductPage = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  seo: string;
  problem: { title: string; body: string };
  explanation: string;
  hero: { shot: ShotId; mobile?: ShotId; alt: string };
  capabilities: Capability[];
  gallery: { shot: ShotId; title: string; body: string; alt: string }[];
  steps: { title: string; body: string }[];
  users: { who: string; why: string }[];
  limits: string[];
  related: string[];
};

export const products: ProductPage[] = [
  {
    slug: 'point-of-sale',
    name: 'Point of sale',
    headline: 'Ring it up once. Stock and cash follow.',
    summary: 'A browser-based counter with register sessions, split payments and receipts, working from the same product list as your stockroom.',
    seo: 'Point of sale with register sessions, split payments, discounts, receipts and refunds, connected to inventory.',
    problem: {
      title: 'A till that knows nothing about the shelf',
      body: 'When billing lives apart from stock, the day ends with two versions of what happened and a drawer nobody can fully explain.',
    },
    explanation: 'Cashiers open a register with a float, sell from a menu grid, and close with a counted total. Every completed order updates stock at that branch and sits inside that session.',
    hero: { shot: 'pos', alt: 'SMB Ops point of sale with a product grid and the current order totalling 5.70' },
    capabilities: [
      { title: 'Register sessions', body: 'Open with a float, record cash in, cash out and expenses, close with counted cash. The difference is calculated and flagged.', ids: ['E1'] },
      { title: 'Fast checkout', body: 'Categories and search, variants, dine-in, takeaway or delivery, customer, coupons, notes and tax.', ids: ['E2'] },
      { title: 'Record any mix of payment', body: 'Cash with change, card, UPI or wallet, or a split across several.', ids: ['E2'] },
      { title: 'Receipts that fit your trade', body: 'Print or PDF receipts, with 11 invoice and receipt designs you can brand.', ids: ['E3', 'E4'] },
      { title: 'Refunds with a trail', body: 'Request, approve and process, with the option to restock and reverse loyalty points.', ids: ['E5'] },
    ],
    gallery: [
      { shot: 'payment', title: 'Take the payment', body: 'Choose a method or switch on split payment. The change due is shown before you confirm.', alt: 'Payment screen with cash, card and UPI options and the change due' },
      { shot: 'session', title: 'Close the drawer with confidence', body: 'Expected cash is built from the opening float, sales, refunds and expenses, then compared with what was counted.', alt: 'Cash reconciliation showing opening cash, expected cash, counted cash and zero variance' },
    ],
    steps: [
      { title: 'Open the register', body: 'Enter the opening cash for the day.' },
      { title: 'Sell', body: 'Add items, apply a discount, take payment.' },
      { title: 'Stock moves', body: 'The sale is written to the stock ledger.' },
      { title: 'Close and count', body: 'Compare counted cash with expected cash.' },
    ],
    users: [
      { who: 'Cashiers', why: 'A focused counter screen that shows only what their role allows.' },
      { who: 'Owners and managers', why: 'A record of every session and every variance.' },
    ],
    limits: [
      'Card and UPI payments are recorded, not charged. There is no card terminal or payment gateway at the counter.',
      'Selling needs an internet connection. There is no offline mode.',
      'Printers, scanners and cash drawers have not been certified. Ask us about your hardware before relying on it.',
    ],
    related: ['inventory', 'loyalty', 'reports-and-accounting'],
  },
  {
    slug: 'inventory',
    name: 'Inventory',
    headline: 'Know what you have. Know what you need.',
    summary: 'Stock for every branch, with a ledger of every movement, counts, wastage and reorder suggestions.',
    seo: 'Inventory with a movement ledger, recipes, stock takes, wastage tracking, branch transfers and reorder suggestions.',
    problem: {
      title: 'Stock figures you cannot argue with are rare',
      body: 'Spreadsheets drift. Items run out without warning, losses go unrecorded, and ordering becomes guesswork.',
    },
    explanation: 'Sales, goods receipts, transfers, counts and wastage all write to the same movement history, so the number on screen has a story behind it.',
    hero: { shot: 'inventory', alt: 'Inventory stock levels with stock value, low stock counts and reorder thresholds per item' },
    capabilities: [
      { title: 'Stock by branch and variant', body: 'Safety stock, reorder point and order quantity for each item, with stock value alongside.', ids: ['C1', 'B2'] },
      { title: 'A ledger of every movement', body: 'Sales, receipts, adjustments and transfers, with reason codes for manual changes.', ids: ['C1'] },
      { title: 'Recipes', body: 'Set an item up as a recipe and selling it deducts its ingredients. Unit conversions let you buy in one unit and use another.', ids: ['B3', 'B4'] },
      { title: 'Counts and wastage', body: 'Count, review and post the variance. Log losses by reason with their estimated cost.', ids: ['C5', 'C7'] },
      { title: 'Reorder suggestions', body: 'Based on recent usage, open orders and supplier lead time, then turned into purchase orders in a click.', ids: ['C3'] },
      { title: 'Stock alerts and unit costs', body: 'Low-stock and safety-stock alerts you can acknowledge or resolve, plus average and last purchase cost with a check for outlier prices.', ids: ['C4', 'C2'] },
    ],
    gallery: [
      { shot: 'stock-moves', title: 'See why the number changed', body: 'Filter movements by type, reference or product.', alt: 'Inventory transactions listing sales with quantity changes' },
      { shot: 'stock-take', title: 'Count, compare, correct', body: 'The variance report shows what is short or over and what it is worth before you approve.', alt: 'Approved stock take with count accuracy, short items and net variance value' },
      { shot: 'wastage', title: 'Put a cost on losses', body: 'Spillage, damage, spoilage and over-production, by reason and by product.', alt: 'Wastage report with total cost and charts by reason and product' },
      { shot: 'unit-costs', title: 'Know what each item costs', body: 'Average and last purchase cost, with a typical range so odd prices stand out.', alt: 'Unit costs tab with average cost, last bought price and a looks right status per item' },
      { shot: 'reorder-filters', title: 'Tune the reorder view', body: 'Choose the usage window and supplier, and show only what is due.', alt: 'Reorder suggestion filters with usage windows from 7 to 90 days' },
    ],
    steps: [
      { title: 'Load your catalog', body: 'Add items or import them from the spreadsheet template.' },
      { title: 'Set thresholds', body: 'Safety stock, reorder point and order quantity.' },
      { title: 'Let activity update stock', body: 'Sales, receipts and transfers post themselves.' },
      { title: 'Act on suggestions', body: 'Review what is due and raise the orders.' },
    ],
    users: [
      { who: 'Branch managers', why: 'Fewer surprises at the shelf and a clear list of what to order.' },
      { who: 'Owners', why: 'Stock value and losses in money, not just units.' },
    ],
    limits: [
      'Reorder suggestions follow rules and averages. This is not demand forecasting.',
      'Batch and expiry management is not available.',
    ],
    related: ['purchasing', 'point-of-sale', 'multi-branch'],
  },
  {
    slug: 'purchasing',
    name: 'Purchasing',
    headline: 'Control purchasing from request to payment.',
    summary: 'Requisitions, quotes, purchase orders, goods receipts, bill matching and payables in one chain.',
    seo: 'Purchase requisitions, RFQs, purchase orders, goods receipts, three-way matching and accounts payable.',
    problem: {
      title: 'Bills get paid for things that never arrived',
      body: 'Orders sit in chats, delivery notes in a drawer and invoices in a folder. Checking them against each other is the job nobody has time for.',
    },
    explanation: 'Each step links to the one before. When the supplier bill arrives, it is compared with what you ordered and what you actually received, within tolerances you set.',
    hero: { shot: 'invoice', alt: 'A disputed vendor invoice flagged because the billed tax does not match what was expected' },
    capabilities: [
      { title: 'Requisitions and quotes', body: 'Staff request, managers approve. Invite two or more vendors to quote, compare and award.', ids: ['D2', 'D3'] },
      { title: 'Purchase orders with approval limits', body: 'Draft, approve, send, receive and close. Orders above a limit go to a higher approver.', ids: ['D4', 'D6'] },
      { title: 'Goods receipt', body: 'Record accepted and rejected quantities with reasons as the delivery arrives.', ids: ['D5'] },
      { title: 'Three-way matching', body: 'Bill, order and receipt are compared. Mismatches are disputed, not silently paid.', ids: ['D7'] },
      { title: 'Vendor directory', body: 'Contacts, payment terms, lead time and the products each vendor supplies, with prices. Import your list from a spreadsheet.', ids: ['D1'] },
      { title: 'Approvals inbox', body: 'Anything that needs a second or higher approver lands in one place.', ids: ['D6'] },
      { title: 'Payables, returns and savings', body: 'See what is due and overdue, track vendor credits, and spot items another vendor supplies for less.', ids: ['D8', 'D9', 'D10'] },
    ],
    gallery: [
      { shot: 'requisition', title: 'Start with a request', body: 'An approved requisition converts into an order and keeps the link.', alt: 'Approved purchase requisition converted to a purchase order' },
      { shot: 'po', title: 'Follow the order', body: 'Status, value, amount due and the next step on one screen.', alt: 'Received purchase order with a prompt to capture the vendor bill' },
      { shot: 'vendors', title: 'Know your suppliers', body: 'Contacts, payment terms and lead time for every vendor, with import from a spreadsheet.', alt: 'Vendor directory with contact details, payment terms of net 15 and lead times' },
      { shot: 'match-rules', title: 'Set your own tolerance', body: 'Decide how far quantity and price may differ before a bill is flagged.', alt: 'Three-way match tolerance settings for quantity and price' },
    ],
    steps: [
      { title: 'Request', body: 'Staff raise what is needed.' },
      { title: 'Order', body: 'Quote if you like, then approve and send.' },
      { title: 'Receive', body: 'Record what actually arrived.' },
      { title: 'Match and pay', body: 'Check the bill, then record the payment.' },
    ],
    users: [
      { who: 'Managers and buyers', why: 'One chain from request to receipt.' },
      { who: 'Accountants', why: 'Payables backed by receipts, with ageing.' },
    ],
    limits: [
      'Payments to suppliers are recorded. SMB Ops does not move money or connect to your bank.',
      ...(features.vendorUploadLink ? [] : ['Bills are entered by your team.']),
    ],
    related: ['inventory', 'control', 'reports-and-accounting'],
  },
  {
    slug: 'control',
    name: 'Roles and control',
    headline: 'Everyone sees their job. You see the business.',
    summary: 'Roles, branch scope, approval limits and an audit log, so growth does not mean losing sight.',
    seo: 'Staff roles and permissions, branch scoping, approval limits, no self-approval and a searchable audit log.',
    problem: {
      title: 'Shared logins hide who did what',
      body: 'As the team grows, trust alone stops scaling. You need limits that the system enforces and a record you can read.',
    },
    explanation: 'Start with the built-in roles or create your own. Permissions are checked on the server, limited to branches where needed, and important actions are logged.',
    hero: { shot: 'role-cashier', alt: 'Cashier role permissions showing 35 of 202 permissions enabled' },
    capabilities: [
      { title: 'Roles that match the job', body: 'Owner, Admin, Branch Manager, Cashier and Staff, plus your own custom roles and per-person overrides.', ids: ['A6', 'H3'] },
      { title: 'Branch scope', body: 'Limit a role to the locations a person works in.', ids: ['A6', 'J1'] },
      { title: 'Approval limits', body: 'Purchase orders have approval ceilings, and people cannot approve their own requests.', ids: ['A6', 'D6'] },
      { title: 'Audit log', body: 'Who did what and when, with filters and CSV export.', ids: ['H4'] },
      { title: 'Attendance', body: 'Staff clock in and out against the live register session, and hours are logged.', ids: ['H2'] },
      { title: 'Task board', body: 'A kanban board for jobs, linked to business records such as orders.', ids: ['J5'] },
      { title: 'Safer sign-in', body: 'Owners and admins use multi-factor authentication. Active device sessions can be revoked.', ids: ['A3', 'A5'] },
    ],
    gallery: [
      { shot: 'roles', title: 'Compare roles at a glance', body: 'Scope, permission count and who holds each role.', alt: 'List of roles with permission counts from 202 for the owner to 21 for staff' },
      { shot: 'audit', title: 'Read the record', body: 'Filter by type and date, then export.', alt: 'Audit log listing logins and records created' },
      { shot: 'attendance', title: 'Clock in against the register', body: 'Who is on shift now, who has not clocked in, and hours logged for the session.', alt: 'Attendance page showing a live register session, staff on shift and a clock in button' },
      { shot: 'pm-board', title: 'Keep jobs on a board', body: 'Tasks linked to business records, with owners, due dates and priority.', alt: 'Task board with backlog, to do, in progress, review and completed columns' },
    ],
    steps: [
      { title: 'Invite your team', body: 'Each person gets their own login.' },
      { title: 'Assign roles and branches', body: 'Adjust single permissions where needed.' },
      { title: 'Set limits', body: 'Decide what needs a second person.' },
      { title: 'Review', body: 'Check the audit log and approvals.' },
    ],
    users: [
      { who: 'Owners', why: 'Delegate without giving away everything.' },
      { who: 'Managers', why: 'Run a branch with the access that branch needs.' },
    ],
    limits: ['Payroll, shift scheduling and leave management are not part of the product.'],
    related: ['multi-branch', 'purchasing', 'point-of-sale'],
  },
  {
    slug: 'multi-branch',
    name: 'Multi-branch',
    headline: 'Many locations. One account. No guesswork.',
    summary: 'Separate stock, hours and people for each branch, with transfers tracked between them.',
    seo: 'Manage multiple branches with per-branch stock, branch transfers, branch-scoped roles and a branch switcher.',
    problem: {
      title: 'A second shop should not mean a second system',
      body: 'Without a shared record, stock moves on trust and head office learns about problems late.',
    },
    explanation: 'Every branch keeps its own stock and settings inside one business account. Switch location from the header, and move stock with a request that both ends can see.',
    hero: { shot: 'branches', alt: 'Branches page listing two active locations with their addresses' },
    capabilities: [
      { title: 'Branch-level data', body: 'Stock, sales sessions and settings are kept per location.', ids: ['J1', 'C1'] },
      { title: 'Stock transfers', body: 'Request, approve, dispatch and receive, with partial receipt when needed.', ids: ['C6'] },
      { title: 'Own hours and tax details', body: 'Operating hours, configuration and tax defaults per branch.', ids: ['J1', 'B7'] },
      { title: 'Branch-scoped staff', body: 'People see the locations they work in.', ids: ['A6', 'H1'] },
    ],
    gallery: [
      { shot: 'transfers', title: 'Incoming and outgoing', body: 'What is requested, approved and on the way.', alt: 'Stock transfers with outgoing requests in dispatched, approved and requested states' },
      { shot: 'transfer', title: 'Track a single transfer', body: 'Quantity sent, quantity received and what is still short.', alt: 'A dispatched stock transfer between two branches' },
    ],
    steps: [
      { title: 'Add a branch', body: 'Address, hours and tax details.' },
      { title: 'Give people access', body: 'Assign staff and roles per branch.' },
      { title: 'Request a transfer', body: 'Approve and dispatch from the source.' },
      { title: 'Receive', body: 'The destination confirms what arrived.' },
    ],
    users: [
      { who: 'Owners with several outlets', why: 'Compare and control from one login.' },
      { who: 'Branch managers', why: 'Work in their own location without noise from others.' },
    ],
    limits: ['How many branches you can add depends on your plan.'],
    related: ['control', 'inventory', 'reports-and-accounting'],
  },
  {
    slug: 'reports-and-accounting',
    name: 'Reports and accounting',
    headline: 'See the day clearly. Hand over clean records.',
    summary: 'A live dashboard, a library of 22 reports, accounting views and file export.',
    seo: 'Dashboard, 22 business reports, expenses, accounting views and export files for your accountant.',
    problem: {
      title: 'Month-end should not be detective work',
      body: 'If sales, purchases and expenses live in different places, the books start with rebuilding what happened.',
    },
    explanation: 'Because selling and buying happen in the same system, reports and journal entries are built from those records rather than retyped.',
    hero: { shot: 'revenue', mobile: 'dashboard-mobile', alt: 'Revenue report with gross revenue, net revenue, orders and average order value' },
    capabilities: [
      { title: 'Dashboard', body: 'Revenue, orders, average order value and cash in drawer, compared with the previous period.', ids: ['I1'] },
      { title: '22 reports', body: 'Sales, finance and tax, inventory and purchasing, with export.', ids: ['I2'] },
      { title: 'Accounting views', body: 'Income summary, balance sheet, journals and chart of accounts.', ids: ['I4'] },
      { title: 'Expenses and tax rates', body: 'Log and categorise spend next to your sales. Set tax rates per jurisdiction, with a default per branch.', ids: ['I3', 'B7'] },
      {
        title: 'Export for your accountant',
        body: features.namedAccountingExports
          ? 'Export files for Tally, Xero, QuickBooks, Zoho and MYOB.'
          : 'Download your period as a file to hand to your accountant or import elsewhere.',
        ids: ['I5'],
      },
    ],
    gallery: [
      { shot: 'performance', title: 'Know what sells', body: 'Revenue, units, top seller and estimated margin.', alt: 'Product performance summary with top seller and estimated margin' },
      { shot: 'tax-rates', title: 'Set tax once', body: 'Rates by jurisdiction with a default per branch, applied at checkout.', alt: 'Tax rates page with a configured GST rate and a default rate per branch' },
      { shot: 'export', title: 'Export by period', body: 'Pick the destination format and keep a history of what was sent.', alt: 'Accounting export tab with CSV selected and an export history table' },
    ],
    steps: [
      { title: 'Work as usual', body: 'Sales, receipts, payments and refunds create entries.' },
      { title: 'Check the dashboard', body: 'Spot changes early.' },
      { title: 'Review reports', body: 'Filter by date and branch.' },
      { title: 'Export', body: 'Send the file to your accountant.' },
    ],
    users: [
      { who: 'Owners', why: 'A daily read on the business.' },
      { who: 'Accountants', why: 'Records that trace back to a sale or a receipt.' },
    ],
    limits: [
      'Accounting is export, not live sync with other software, and there are no bank feeds.',
      'Tax return views depend on your jurisdiction.',
      'There is no forecasting or AI analysis.',
    ],
    related: ['point-of-sale', 'purchasing', 'multi-branch'],
  },
  {
    slug: 'loyalty',
    name: 'Loyalty',
    headline: 'Give regulars a reason to come back.',
    summary: 'Customer profiles, points and tiers, and offers that apply at the counter.',
    seo: 'Customer directory, loyalty points and tiers, reward rules, coupons and promotions at the point of sale.',
    problem: {
      title: 'Your best customers are invisible in a cash book',
      body: 'Without a profile, a regular looks like a stranger, and discounts are given from memory.',
    },
    explanation: 'Attach a customer to a sale and the purchase counts toward their history and points. Promotions follow the rules you set instead of the mood at the till.',
    hero: { shot: 'loyalty', alt: 'Loyalty dashboard with members, tiers and points' },
    capabilities: [
      { title: 'Customer profiles', body: 'Order count and lifetime spend for each person.', ids: ['G1'] },
      { title: 'Points and five tiers', body: 'Bronze to VIP, with faster earning as customers move up.', ids: ['G3'] },
      { title: 'Reward rules and coupons', body: 'Award points on completed orders and issue rewards.', ids: ['G3'] },
      { title: 'Promotions', body: 'Percentage or flat discounts, coupon codes, automatic sales and bundles, with usage and cost reporting.', ids: ['E6'] },
      { title: 'Customer groups', body: 'Target pricing and offers to a segment.', ids: ['G2'] },
    ],
    gallery: [
      { shot: 'tiers', title: 'A ladder customers can climb', body: 'Each tier has a threshold and an earn rate.', alt: 'Five loyalty tiers from Bronze to VIP with point thresholds' },
      { shot: 'discounts', title: 'Know what offers cost', body: 'See uses and discount value for each promotion.', alt: 'Discounts page with a 10 percent welcome coupon and its cost' },
    ],
    steps: [
      { title: 'Attach the customer', body: 'At checkout, in a couple of taps.' },
      { title: 'Apply the offer', body: 'By code or automatically.' },
      { title: 'Award points', body: 'When the order completes.' },
      { title: 'Review', body: 'Check who returns and what it costs.' },
    ],
    users: [
      { who: 'Owners and marketers', why: 'Repeat business with a visible cost.' },
      { who: 'Cashiers', why: 'Offers that apply correctly without memorising them.' },
    ],
    limits: ['SMS, WhatsApp and marketing campaigns to customers are not available.'],
    related: ['point-of-sale', 'online-selling', 'reports-and-accounting'],
  },
  {
    slug: 'online-selling',
    name: 'Online selling',
    headline: 'Your own web shop, selling from the same stock.',
    summary: 'A Storefront API and a fulfilment console. You or your developer build the shop; SMB Ops runs what is behind it.',
    seo: 'Headless Storefront API sharing catalog and stock with your counter, with a fulfilment board. Development required.',
    problem: {
      title: 'Selling online often means counting stock twice',
      body: 'A separate web store sells items the shelf no longer has, and someone has to keep both lists matching.',
    },
    explanation: 'This is not a hosted online shop and there is no ready-made website. SMB Ops provides an API for catalog, quotes, orders and tracking. A developer connects your website to it. Orders then arrive in your fulfilment board.',
    hero: { shot: 'online-orders', alt: 'Online store fulfilment board with New, To pack, To dispatch, Out for delivery and Closed stages' },
    capabilities: [
      { title: 'Storefront API', body: 'Catalog, price quote, order and tracking for your site.', ids: ['F2'] },
      { title: 'One stock', body: 'Online orders reserve from the same inventory the counter sells.', ids: ['F2'] },
      { title: 'Fulfilment board', body: 'New, pack, dispatch, out for delivery, closed.', ids: ['F1'] },
      { title: 'Developer tools', body: 'Publishable and secret keys, a script-file SDK, OpenAPI reference and webhooks.', ids: ['F1', 'F3', 'F5'] },
    ],
    gallery: [
      { shot: 'api-reference', title: 'A reference your developer can use', body: 'Browse endpoints or download the OpenAPI file.', alt: 'Storefront API reference listing configuration and category endpoints' },
    ],
    steps: [
      { title: 'Create keys', body: 'In the online store console.' },
      { title: 'Build or adapt your site', body: 'Your developer calls the API.' },
      { title: 'Receive orders', body: 'They appear on the board.' },
      { title: 'Fulfil', body: 'Pack, dispatch and close.' },
    ],
    users: [
      { who: 'Businesses with a developer or agency', why: 'Full control of the shop front without a second inventory.' },
    ],
    limits: [
      'Development work is required. No website, theme or shopper accounts are included.',
      'Cash on delivery is the supported online payment today. Do not plan on online card payments without confirming with us.',
    ],
    related: ['inventory', 'point-of-sale', 'loyalty'],
  },
];
