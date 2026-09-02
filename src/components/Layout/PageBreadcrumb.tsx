import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/Breadcrumb";
// import { HomeIcon } from "@/public/assets/icons";
// import { SCREENS } from "@/constants/screens";
import { PageBreadcrumbProps } from "@/types/breadcrumb";
import { Home } from "../../assets/svgIcons";

export default function PageBreadcrumb({
  items,
  homeHref = "/selected-country/Nigeria",
  className,
}: PageBreadcrumbProps) {
  return (
    <Breadcrumb className={`${className} container mb-10 px-4 md:px-8`}>
      <BreadcrumbList className="flex items-center">
        <BreadcrumbItem>
          <BreadcrumbLink
            href={homeHref}
            className="flex items-center gap-3"
          >
            <Home width={20} height={20} />
            <span className="text-[16px] text-gray-400 font-medium">
              Home
            </span>
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator />

        {items.flatMap((item, index) => {
          const isLast = index === items.length - 1;
          const elements = [
            <BreadcrumbItem key={item.label}>
              {isLast ? (
                <BreadcrumbPage className="font-extrabold text-[16px] text-primary-blue-500">
                  {item.label}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbPage className="text-[16px] text-primary-blue-500">
                  <BreadcrumbLink href={item.href}>
                    {item.label}
                  </BreadcrumbLink>
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>,
          ];

          if (!isLast) {
            elements.push(<BreadcrumbSeparator key={`sep-${item.label}`} />);
          }

          return elements;
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
