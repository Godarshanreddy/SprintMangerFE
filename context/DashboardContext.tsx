"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export type Issue = {
    id: string;
    title: string;
    project: string;
    priority: "High" | "Medium" | "Low";
    status: "In Progress" | "To Do" | "Blocked";
    dueDate?: string;
    projectColor?: "blue" | "purple" | "orange";
};

export type Project = {
    id: number;
    title: string;
    users?: any[];
    manager_id?: number;
};

const mockIssues: Issue[] = [
    {
        id: "SPR-402",
        title: "Implement OAuth2 login flow",
        project: "Auth Service",
        priority: "High",
        status: "In Progress",
        dueDate: "Oct 24, 2023",
        projectColor: "blue"
    },
    {
        id: "SPR-398",
        title: "Fix UI glitch on sidebar mobile",
        project: "Frontend Core",
        priority: "Medium",
        status: "To Do",
        dueDate: "Oct 26, 2023",
        projectColor: "purple"
    },
    {
        id: "SPR-415",
        title: "Update documentation for API v2",
        project: "API Gateway",
        priority: "Low",
        status: "In Progress",
        dueDate: "Oct 28, 2023",
        projectColor: "orange"
    }
];

interface DashboardContextType {
    isMobileMenuOpen: boolean;
    toggleMobileMenu: () => void;
    setMobileMenuOpen: (open: boolean) => void;
    isSidebarCollapsed: boolean;
    toggleSidebarCollapsed: () => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
    issues: Issue[];
    setIssues: (issues: Issue[]) => void;
    projects: Project[];
    fetchProjects: () => Promise<void>;
    isLoadingProjects: boolean;
    selectedProject: Project | null;
    setSelectedProject: (project: Project | null) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [issues, setIssues] = useState<Issue[]>(mockIssues);
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoadingProjects, setIsLoadingProjects] = useState(false);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const { user } = useAuth();

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
    const setMobileMenuOpen = (open: boolean) => setIsMobileMenuOpen(open);

    const toggleSidebarCollapsed = () => setIsSidebarCollapsed((prev) => !prev);
    const setSidebarCollapsed = (collapsed: boolean) => setIsSidebarCollapsed(collapsed);

    const fetchProjects = async () => {
        if (!user?.id || !API_URL) return;
        setIsLoadingProjects(true);
        try {
            const token = localStorage.getItem("token");
            const headers = {
                "Content-Type": "application/json",
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            };
            const res = await fetch(`${API_URL}/projects/user/${user.id}`, { headers });
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data)) {
                    setProjects(data);
                }
            }
        } catch (error) {
            console.error("Failed to fetch projects", error);
        } finally {
            setIsLoadingProjects(false);
        }
    };

    useEffect(() => {
        if (user?.id) {
            fetchProjects();
        }
    }, [user?.id]);

    return (
        <DashboardContext.Provider
            value={{
                isMobileMenuOpen,
                toggleMobileMenu,
                setMobileMenuOpen,
                isSidebarCollapsed,
                toggleSidebarCollapsed,
                setSidebarCollapsed,
                issues,
                setIssues,
                projects,
                fetchProjects,
                isLoadingProjects,
                selectedProject,
                setSelectedProject,
            }}
        >
            {children}
        </DashboardContext.Provider>
    );
}

export function useDashboard() {
    const context = useContext(DashboardContext);
    if (context === undefined) {
        throw new Error("useDashboard must be used within a DashboardProvider");
    }
    return context;
}
