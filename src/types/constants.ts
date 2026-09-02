import type { LucideIcon } from "lucide-react";

// ===== FOOTER =====

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface SocialLink {
  icon: React.FC<React.SVGProps<SVGSVGElement> & { size?: number }>;
  href: string;
}

// ===== NAVIGATION =====

export interface NavItem {
  title: string;
  href: string;
  description: string;
  Icon: LucideIcon;
  bgColorClass: string;
}
