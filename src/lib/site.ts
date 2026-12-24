
// Single source for TAQWEET business facts. Prices, documents and terms come from
// quotation Q91126 (Amendment and Transfer of Commercial License, 09-11-2026).

export const company = {
  name: "TAQWEET",
  legalName: "TAQWEET Transactions Followup Services - O.P.C - L.L.C.",
  legalNameAr: "تقويت خدمات متابعة المعاملات - شركة الشخص الواحد ذ.م.م",
  tagline: "We Trust in Commitment",
  website: "www.taqweet.ae",
  email: "info@taqweet.ae",
  mobile: "+971 56 299 5096",
  mobileHref: "tel:+971562995096",
  landline: "+971 (02) 627 6822",
  landlineHref: "tel:+97126276822",
  whatsappNumber: "971562995096",
  location: "Abu Dhabi, United Arab Emirates",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type QuotationItem = {
  description: string;
  price: number;
  note?: string;
};

export const amendmentQuotation = {
  reference: "Q91126",
  title: "Amendment and Transfer of Commercial License",
  currency: "AED",
  items: [
    { description: "Trade Name", price: 75 },
    { description: "Initial Approval", price: 150 },
    { description: "MOA", price: 350 },
    { description: "Court Fees", price: 500 },
    { description: "Newspaper", price: 400 },
    { description: "Transfer Fees", price: 2600 },
    { description: "Fine (Renewal)", price: 4000 },
    { description: "Renewal Fees", price: 4200, note: "As per DED" },
    { description: "License Cost", price: 7500 },
    { description: "Tenancy Contract", price: 0, note: "As per market price" },
    { description: "Real Beneficiary", price: 0 },
    { description: "Service Charges", price: 2000 },
  ] satisfies QuotationItem[],
  total: 21775,
} as const;

export function quotationTotal(items: readonly QuotationItem[]) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

export function formatAed(value: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: value === 0 ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

export const documentation = {
  visitors: [
    "Passport copy and visit visa / entry stamp / Unified Number, or other data provided by ICA.",
    "UAE Pass access, which will be needed multiple times.",
  ],
  residents: [
    "Emirates ID and passport, or other data provided by ICA.",
    "UAE Pass access, which will be needed multiple times.",
  ],
} as const;

export const terms = [
  "15 working days are required to complete all transactions.",
  "The company shall not be responsible for the departmental rejection of any transaction.",
  "The company will not be liable for any payment return on rejected transaction fees.",
  "Clients are responsible for the data they provide.",
  "In case of non-performance, the company will refund 80% of the full amount.",
] as const;

export const tradeNameNote =
  "Three trade names are required to start the initial process.";

export const completionDays = 15;
export const nonPerformanceRefundPercent = 80;

export const serviceLines = [
  // Original services
  "Business Services",
  "Consultation",
  "Legal Translation",
  "Home Services",
  "License Transactions",

  // Additional services
  "New Business License",
  "Office Tenancy Contract",
  "Old License Buy / Sell",
  "License Renewal",
  "Investor 2-Year Visa",
  "Inspection & Quota Approval",
  "Bank Account Opening",
  "Taxes & VAT Registration / Fines",
  "Typing Services",
] as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/business-services", label: "Business Services" },
  { to: "/license-services", label: "License Services" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;