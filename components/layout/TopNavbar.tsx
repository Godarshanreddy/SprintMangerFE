"use client";

import { Bell, Search, Menu, Command, LayoutGrid, ChevronsUpDown, PlusCircle, Star, Settings, Shield } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { useDashboard, Project } from "@/context/DashboardContext";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function TopNavbar({ onMenuClick }: { onMenuClick?: () => void }) {
    const { user } = useAuth();
    const { projects, isLoadingProjects, selectedProject, setSelectedProject } = useDashboard();

    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-6 sticky top-0 z-10 w-full">
            <div className="flex items-center gap-4 text-slate-400 flex-1">
                <button
                    onClick={onMenuClick}
                    className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-md"
                >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 shrink-0">
                        <Command className="h-5 w-5 text-white" />
                    </div>
                </button>

                <div className="hidden md:flex items-center gap-2 mr-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-50 transition-colors group outline-none data-[state=open]:bg-slate-50">
                                <div className="h-8 w-8 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-100 transition-colors border border-indigo-100">
                                    <LayoutGrid className="h-4 w-4" />
                                </div>
                                <div className="text-left hidden lg:block">
                                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Context</p>
                                    <div className="flex items-center gap-1">
                                        <p className="text-sm font-bold text-slate-900 leading-none truncate max-w-[150px]">
                                            {selectedProject ? selectedProject.title : "Global Views"}
                                        </p>
                                        <ChevronsUpDown className="h-3 w-3 text-slate-400" />
                                    </div>
                                </div>
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-80 ml-2 p-0 rounded-xl shadow-xl border-slate-100" align="start" sideOffset={8}>
                            <div className="p-3 border-b border-slate-100">
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                                    <input
                                        className="w-full text-sm pl-8 pr-3 py-2 bg-slate-50 rounded-md focus:outline-none placeholder:text-slate-400 font-medium"
                                        placeholder="Search projects..."
                                        autoFocus
                                    />
                                </div>
                            </div>
                            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
                                <DropdownMenuItem
                                    className="flex items-center gap-3 p-2 cursor-pointer rounded-lg focus:bg-indigo-50 focus:text-indigo-900 outline-none"
                                    onClick={() => setSelectedProject(null)}
                                >
                                    <div className="h-6 w-6 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center border border-indigo-200">
                                        <LayoutGrid className="h-3.5 w-3.5" />
                                    </div>
                                    <span className="text-sm font-medium">Global Views</span>
                                </DropdownMenuItem>

                                <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">All Projects</div>

                                {isLoadingProjects && (
                                    <div className="px-2 py-4 text-xs text-center text-muted-foreground">
                                        Loading projects...
                                    </div>
                                )}

                                {!isLoadingProjects && projects.length === 0 && (
                                    <div className="px-2 py-4 text-xs text-center text-muted-foreground">
                                        No projects found.
                                    </div>
                                )}

                                {projects.map((project: Project) => (
                                    <DropdownMenuItem
                                        key={project.id}
                                        className="flex items-center gap-3 p-2 cursor-pointer rounded-lg focus:bg-indigo-50 focus:text-indigo-900 outline-none"
                                        onClick={() => setSelectedProject(project)}
                                    >
                                        <div className="h-6 w-6 rounded bg-slate-100 text-slate-600 flex items-center justify-center border border-slate-200">
                                            <LayoutGrid className="h-3.5 w-3.5" />
                                        </div>
                                        <span className="text-sm font-medium truncate">{project.title}</span>
                                    </DropdownMenuItem>
                                ))}
                            </div>
                            <div className="p-2 border-t border-slate-100 bg-slate-50/50 rounded-b-xl">
                                <button className="flex w-full items-center justify-center gap-2 rounded-md py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                                    <PlusCircle className="h-3.5 w-3.5" />
                                    Create New Project
                                </button>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="h-8 w-[1px] bg-slate-200 hidden md:block mx-2" />

                <div className="relative w-full max-w-md hidden md:block">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <Input
                        type="search"
                        placeholder="Search across all projects..."
                        className="w-full bg-slate-50 pl-10 border-transparent focus:border-blue-500 hover:bg-slate-100/50 transition-all font-medium"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative rounded-full bg-white p-2 text-slate-500 hover:bg-slate-100 focus:outline-none">
                    <span className="sr-only">View notifications</span>
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>

                <div className="h-8 w-[1px] bg-slate-200 mx-1" />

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
            </div>
        </header>
    );
}
