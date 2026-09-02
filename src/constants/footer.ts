import type { FooterColumn } from "@/types/constants";

// --- Footer Columns Data ---

export const footerColumns: FooterColumn[] = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Investors", href: "/investors" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "For Vendors",
    links: [
      { label: "Become a Vendor", href: "/vendors/become" },
      { label: "Sell Your Tickets", href: "/vendors/tickets" },
      { label: "Advertising", href: "/vendors/advertising" },
      { label: "Affiliate Marketing", href: "/vendors/affiliate" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refunds & Disputes", href: "/refunds" },
    ],
  },
  {
    heading: "Other",
    links: [
      { label: "Anti Discrimination", href: "/anti-discrimination" },
      { label: "Disability Support", href: "/disability-support" },
      { label: "Cancellation Options", href: "/cancellation" },
      { label: "Member Guidelines", href: "/guidelines" },
    ],
  },
];
