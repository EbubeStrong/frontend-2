"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerColumns } from "@/constants/footer";
import { socialLinks } from "@/data/footer";

export default function Footer() {
    const path = usePathname();

    // Don't render footer on admin pages
    if (path.startsWith("/auth")) {
        return null;
    }
    return (
        <footer className="w-full bg-white shadow-[inset_0px_2px_4px_0px_#00000040] pb-9">
            <div className="w-full py-3 mx-auto lg:px-[60px] px-4 relative">
                {/* Background SVG */}
                <div className="hidden md:block h-full md:absolute top-0 left-0 w-full md:max-w-[500px] lg:max-w-[800px] overflow-hidden">
                    <Image width={300} height={300} src="/images/FooterLogo.png" alt="footer logo" className="h-full w-full" />
                </div>

                {/* Footer columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 lg:mb-16 relative pt-10 z-10">
                    {footerColumns.map((column) => (
                        <div key={column.heading}>
                            <h3 className="text-[#0e2f3c] dark:text-white text-xl font-bold mb-6">{column.heading}</h3>
                            <ul className="space-y-4">
                                {column.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-[#4f4f4f] dark:text-white hover:text-[#0e2f3c] transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

            </div>
            {/* Social & copyright */}
            <div className="flex flex-col-reverse items-center gap-y-4 md:flex-row-reverse md:justify-center gap-4 pt-6">
                <div className="text-[#4f4f4f] dark:text-white text-sm text-center md:text-left">
                    © 2025 Roots &#39;n&#39; Routes. All rights reserved
                </div>
                <div className="flex space-x-4">
                    {socialLinks.map((socialLink, index) => {
                        const Icon = socialLink.icon;
                        return (
                            <Link
                                key={index}
                                href={socialLink.href}
                                className="w-6 h-8 rounded-full  flex items-center justify-center text-white dark:bg-white hover:opacity-80 transition-opacity"
                            >
                                <Icon size={54} />
                            </Link>
                        );
                    })}
                </div>
            </div>
        </footer>
    );
}
