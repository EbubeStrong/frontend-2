export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

export interface PageBreadcrumbProps {
  items: BreadcrumbEntry[];
  homeHref?: string;
  className?: string;
}