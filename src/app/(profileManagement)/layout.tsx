import type { CSSProperties } from "react";
import Header from "@/components/Layout/Header/Header";
import Footer from "@/components/Layout/Footer/Footer";
import ProfileSidebar from "@/components/Pages/Traveller/Profile/sidebar/ProfileSidebar";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/Sidebar";

export default function ProfileManagementLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Header Visible />
            <SidebarProvider
                className="min-h-[calc(100svh-var(--header-height,124px))]"
                style={{ "--sidebar-width-icon": "5rem" } as CSSProperties}
            >
                <ProfileSidebar />
                <SidebarInset className="px-4 py-6 md:px-8 md:py-10">
                    <div className="mb-4 md:hidden">
                        <SidebarTrigger />
                    </div>
                    {children}
                </SidebarInset>
            </SidebarProvider>
            {/* <Footer /> */}
        </>
    );
}
