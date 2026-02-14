"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSearch } from "@/context/SearchContext";
import { Input } from "@/components/ui/input";
import { LayoutDashboard, UserCircle, Search, Command } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

export default function LogoHeader() {
    const pathname = usePathname();
    const isAuthPage = pathname === "/login" || pathname === "/signup";
    const { searchQuery, setSearchQuery } = useSearch();
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center justify-between px-6">

                <div
                    className="flex items-center gap-2 cursor-pointer"
                >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 shrink-0">
                        <Command className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-bold text-slate-900 animate-in fade-in duration-300">Sprint Manager</span>
                </div>

                {/* Search (Only on Project Pages) */}
                {!isAuthPage && pathname.startsWith("/projects") && (
                    <div className="relative w-full max-w-sm hidden md:block">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-muted/50 pl-9 focus-visible:ring-primary"
                        />
                    </div>
                )}

                {/* Profile Link */}
                {!isAuthPage && (
                    <Link href="/edit-profile" className="flex items-center gap-3 pl-1 cursor-pointer hover:bg-slate-50 p-1 rounded-full transition-colors">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-slate-900 leading-none">{user?.full_name || "Guest User"}</p>
                            <p className="text-xs text-slate-500 mt-1">{user?.organisation || "Developer"}</p>
                        </div>
                        <div className="h-9 w-9 overflow-hidden rounded-full border border-slate-200 bg-slate-100 relative">
                            <img
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || "guest"}`}
                                alt="Avatar"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </Link>
                )}
            </div>
        </header>
    );
}
