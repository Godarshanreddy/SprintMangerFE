"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { useDashboard } from "@/context/DashboardContext";

function DashboardContent({ children }: { children: React.ReactNode }) {
    const { isMobileMenuOpen, setMobileMenuOpen } = useDashboard();

    return (
        <div className="flex min-h-screen bg-slate-50/50">
            {/* Desktop Sidebar */}
            <Sidebar />

            {/* Mobile Sidebar (Drawer) */}
            <MobileSidebar isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

            <div className="flex-1 flex flex-col min-w-0">
                <TopNavbar onMenuClick={() => setMobileMenuOpen(true)} />
                <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardContent>
            {children}
        </DashboardContent>
    );
}
