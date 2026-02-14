"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ProjectList } from "@/components/dashboard/ProjectList";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { SprintProgress } from "@/components/dashboard/SprintProgress";
import { OpenIssues } from "@/components/dashboard/OpenIssues";
import { TeamActivity } from "@/components/dashboard/TeamActivity";
import { useDashboard } from "@/context/DashboardContext";
import { TaskList } from "@/components/dashboard/TaskList";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const { selectedProject } = useDashboard();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading) return null;

  if (selectedProject) {
    return <TaskList />;
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Stats Row */}
      <StatsCards />

      {/* Recent Projects Section */}
      <ProjectList />

      {/* Middle Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
        <SprintProgress />
        <OpenIssues />
      </div>

      {/* Bottom Section */}
      <TeamActivity />
    </div>
  );
}