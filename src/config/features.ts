/**
 * Optional modules. They exist in the product but are off by default or unverified,
 * so the site stays silent about them until the owner confirms they work in production.
 */
export const features = {
  /** Suppliers upload bills through a signed link (INVOICE_COLLECTOR_ENABLED). */
  vendorUploadLink: false,
  /** Reading scanned bills into draft invoices (OCR_PIPELINE_ENABLED). */
  invoiceParser: false,
  /** Name Tally / Xero / QuickBooks / Zoho / MYOB once the files are tested in those products. */
  namedAccountingExports: false,
  /** Set true only when the AI features ship in the product. Until then they are labelled as a preview. */
  aiLive: false,
};
