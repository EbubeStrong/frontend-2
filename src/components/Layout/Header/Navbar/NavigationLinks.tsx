"use client";

import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/types/constants";
import { opportunityNavItems, resourcesNavItems, solutionsNavItems } from "@/constants/navigation";

const NavDropdownMenuItem = ({ item }: { item: NavItem }) => (
  // <ProtectedLink
  //   href={item.href}
  //   className="flex items-start space-x-4 hover:bg-gray-50 p-2 rounded-lg transition-colors"
  // >
  <div className="flex items-start space-x-4 hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer">
    <div
      className={`shrink-0 w-12 h-12 ${item.bgColorClass} rounded-lg flex items-center justify-center`}
    >
      <item.Icon className="w-6 h-6 text-[#0e2f3c]" />
    </div>
    <div>
      <h3 className="text-[#0e2f3c] font-bold text-lg">{item.title}</h3>
      <p className="text-[#4f4f4f] text-sm">{item.description}</p>
    </div>
    </div>
  // {/* </ProtectedLink> */}
);

function HeaderNavigation({
  excludeNavItems = [],
}: {
  excludeNavItems?: string[];
}) {
    const shouldRenderNavItem = (title: string) =>
    !excludeNavItems.includes(title);
    return (
        // Desktop Navigation (Hidden below lg)
            <nav className="hidden lg:flex items-center w-full max-w[439px] justify-center gap-15">
              {shouldRenderNavItem("Solutions") && (
                <div className="relative group z-40">
                  <div className="flex items-center space-x-1 text-[#4F4F4F] font-normal cursor-pointer">
                    <span>Solutions</span>
                    <ChevronDown
                      size={16}
                      className="transition-transform group-hover:rotate-180 duration-700"
                    />
                  </div>
                  <div
                    className="fixed left-0 right-0  shadow-lg border-t border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-1000 z-50 bg-white"
                    style={{ top: "107px" }}
                  >
                    <div className="mx-auto w-full px-[60px] py-6">
                      <div className="grid grid-cols-4 gap-x-16 gap-y-8">
                        {solutionsNavItems.map((item) => (
                          <NavDropdownMenuItem key={item.href} item={item} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {shouldRenderNavItem("Resources") && (
                <div className="relative group z-40">
                  <div className="flex items-center space-x-1 text-[#4F4F4F] font-normal cursor-pointer">
                    <span>Resources</span>
                    <ChevronDown
                      size={16}
                      className="transition-transform group-hover:rotate-180 duration-700"
                    />
                  </div>
                  <div
                    className="fixed left-0 right-0  shadow-lg border-t border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-1000 z-50 bg-white"
                    style={{ top: "107px" }}
                  >
                    <div className="mx-auto w-full px-[60px] py-6">
                      <div className="grid grid-cols-2 gap-x-16 gap-y-8">
                        {resourcesNavItems.map((item) => (
                          <NavDropdownMenuItem key={item.href} item={item} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {shouldRenderNavItem("Opportunity") && (
                <div className="relative group z-40">
                  <div className="flex items-center space-x-1 text-[#4F4F4F] font-normal cursor-pointer">
                    <span>Opportunity</span>
                    <ChevronDown
                      size={16}
                      className="transition-transform group-hover:rotate-180 duration-700"
                    />
                  </div>
                  <div
                    className="fixed left-0 right-0  shadow-lg border-t border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-1000 z-50 bg-white"
                    style={{ top: "107px" }}
                  >
                    <div className="mx-auto w-full px-[60px] py-6">
                      <div className="grid grid-cols-2 gap-x-16 gap-y-8">
                        {opportunityNavItems.map((item) => (
                          <NavDropdownMenuItem key={item.href} item={item} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </nav>
    );
}

export default HeaderNavigation;