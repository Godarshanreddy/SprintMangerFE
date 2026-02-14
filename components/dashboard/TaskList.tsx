"use client";

import { useAuth } from "@/context/AuthContext";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState, useMemo, useRef } from "react";
import { useSearch } from "@/context/SearchContext";
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import {
  MoreHorizontal,
  Plus,
  Filter,
  Share2,
  Calendar,
  UserCircle,
  Loader2,
  Clock,
  ArrowUpRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

/* ===================== CONFIG ===================== */

const Workflow = {
  "To Do": "To Do",
  "In Progress": "In Progress",
  "On Hold": "On Hold",
  "Review": "Review",
  "QA": "QA",
  "Done": "Done",
  // Others not in main view
  "Backlog": "Backlog",
  "Closed": "Closed - Won't Do",
} as const;

const Priority = {
  Blocker: "Blocker",
  Critical: "Critical",
  Major: "Major",
  Medium: "Medium",
  Minor: "Minor",
  Trivial: "Trivial",
} as const;

type Workflow = typeof Workflow[keyof typeof Workflow];
type Priority = typeof Priority[keyof typeof Priority];

type Task = {
  id: number;
  code?: number | null;
  title: string;
  description?: string | null;
  work_type?: string;
  work_flow: Workflow;
  priority: Priority;
  story_points?: number | null;
  sprint_id?: number | null;
  user_id?: number | null;
  project_id: number;
  start_date?: string;
  end_date?: string;
};

type User = {
  id: number;
  full_name: string;
};

type Sprint = {
  id: number;
  start_date: string;
  end_date: string;
  status: boolean; // true = active
};

/* ===================== HELPERS ===================== */

const apiFetch = async (url: string, options: RequestInit = {}) => {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`API Error ${res.status}: ${errText || res.statusText}`);
  }
  return res.json();
};

const getPriorityColor = (p: string) => {
  switch (p) {
    case 'Blocker': return 'text-red-600 bg-red-100 border-red-200';
    case 'Critical': return 'text-orange-600 bg-orange-100 border-orange-200';
    case 'Major': return 'text-amber-600 bg-amber-100 border-amber-200';
    case 'Medium': return 'text-blue-600 bg-blue-100 border-blue-200';
    case 'Minor': return 'text-cyan-600 bg-cyan-100 border-cyan-200';
    case 'Trivial': return 'text-slate-600 bg-slate-100 border-slate-200';
    default: return 'text-slate-600 bg-slate-100 border-slate-200';
  }
};

const getWorkflowColor = (w: string) => {
  switch (w) {
    case 'To Do': return "bg-slate-50 border-slate-200 text-slate-700";
    case 'In Progress': return "bg-blue-50 border-blue-200 text-blue-700";
    case 'On Hold': return "bg-orange-50 border-orange-200 text-orange-700";
    case 'Review': return "bg-purple-50 border-purple-200 text-purple-700";
    case 'QA': return "bg-indigo-50 border-indigo-200 text-indigo-700";
    case 'Done': return "bg-green-50 border-green-200 text-green-700";
    default: return "bg-gray-50 border-gray-200 text-gray-700";
  }
};


/* ===================== MAIN COMPONENT ===================== */

export const TaskList = () => {
  const params = useParams();
  const { searchQuery, filters } = useSearch();
  const { selectedProject } = useDashboard();

  // Use selectedProject from context if available, fallback to params
  const projectId = (selectedProject && selectedProject.id) ? String(selectedProject.id) : (
    typeof params.ProjectId === "string"
      ? params.ProjectId
      : typeof params.projectId === "string"
        ? params.projectId
        : null
  );

  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  // State
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projectUsers, setProjectUsers] = useState<User[]>([]);
  const [sprints, setSprints] = useState<Sprint[]>([]);
  const [activeSprintId, setActiveSprintId] = useState<number | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [project, setProject] = useState<{ title: string } | null>(null);

  // Quick Add Task State
  const [addingToColumn, setAddingToColumn] = useState<Workflow | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [addingLoading, setAddingLoading] = useState(false);

  // Drag State
  const [draggingTaskId, setDraggingTaskId] = useState<number | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<Workflow | null>(null);


  /* ===================== DATA FETCHING ===================== */

  const fetchBoardData = useCallback(async () => {
    if (!API_URL || !projectId) return;
    setLoading(true);
    try {
      const [tasksRes, usersRes, sprintsRes, projectRes] = await Promise.all([
        apiFetch(`${API_URL}/tasks/all?project_ids=${projectId}`),
        apiFetch(`${API_URL}/users/project/${projectId}`),
        apiFetch(`${API_URL}/sprints/${projectId}`),
        apiFetch(`${API_URL}/projects/${projectId}`)
      ]);

      setTasks(Array.isArray(tasksRes) ? tasksRes : []);
      setProjectUsers(Array.isArray(usersRes) ? usersRes : []);
      const fetchedSprints = Array.isArray(sprintsRes) ? sprintsRes : [];
      setSprints(fetchedSprints);
      setProject(projectRes);

      // Auto-select active sprint if available and previously 'all' or unset
      const active = fetchedSprints.find((s: Sprint) => s.status);
      if (active && activeSprintId === 'all') {
        setActiveSprintId(active.id);
      }
    } catch (err) {
      console.error("Failed to load board data", err);
    } finally {
      setLoading(false);
    }
  }, [API_URL, projectId]); // activeSprintId removed to avoid loop

  useEffect(() => {
    fetchBoardData();
  }, [fetchBoardData]);


  /* ===================== LOGIC ===================== */

  // Filter tasks
  const filteredTasks = useMemo(() => {
    let res = tasks;

    // 1. Sprint Filter
    if (activeSprintId !== 'all') {
      res = res.filter(t => t.sprint_id === activeSprintId);
    }

    // 2. Search Query
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      res = res.filter(t => t.title.toLowerCase().includes(q) || (t.code && String(t.code).includes(q)));
    }

    // 3. Search Context Filters
    if (filters.priority) res = res.filter(t => t.priority === filters.priority);
    if (filters.work_flow) res = res.filter(t => t.work_flow === filters.work_flow);

    return res;
  }, [tasks, activeSprintId, searchQuery, filters]);


  // Columns Setup
  const columns: Workflow[] = ["To Do", "In Progress", "On Hold", "Review", "QA", "Done"];

  // Group tasks
  const tasksByColumn = useMemo(() => {
    const map: Record<string, Task[]> = {};
    columns.forEach(col => map[col] = []);
    filteredTasks.forEach(task => {
      if (columns.includes(task.work_flow)) {
        map[task.work_flow].push(task);
      }
    });
    return map;
  }, [filteredTasks, columns]);


  /* ===================== DRAG AND DROP ===================== */

  const handleDragStart = (e: React.DragEvent, taskId: number) => {
    setDraggingTaskId(taskId);
    e.dataTransfer.effectAllowed = "move";
    // Optional: Set drag image
    // e.dataTransfer.setDragImage(e.currentTarget as Element, 0, 0);
  };

  const handleDragOver = (e: React.DragEvent, col: Workflow) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverColumn !== col) {
      setDragOverColumn(col);
    }
  };

  const handleDragLeave = () => {
    // Ideally check if leaving to outside or another element
  };

  const handleDrop = async (e: React.DragEvent, targetColumn: Workflow) => {
    e.preventDefault();
    setDragOverColumn(null);
    if (!draggingTaskId) return;

    const task = tasks.find(t => t.id === draggingTaskId);
    if (!task || task.work_flow === targetColumn) return;

    // Optimistic Update
    const previousWorkflow = task.work_flow;
    setTasks(prev => prev.map(t => t.id === draggingTaskId ? { ...t, work_flow: targetColumn } : t));

    try {
      await apiFetch(`${API_URL}/tasks/${draggingTaskId}`, {
        method: "PATCH",
        body: JSON.stringify({ work_flow: targetColumn })
      });
    } catch (err) {
      console.error("Failed to move task", err);
      // Revert
      setTasks(prev => prev.map(t => t.id === draggingTaskId ? { ...t, work_flow: previousWorkflow } : t));
    } finally {
      setDraggingTaskId(null);
    }
  };


  /* ===================== ADD TASK ===================== */

  const handleAddTask = async (column: Workflow) => {
    if (!newTaskTitle.trim() || !projectId) return;
    setAddingLoading(true);

    const payload = {
      title: newTaskTitle,
      work_flow: column,
      priority: "Medium",
      project_id: Number(projectId),
      sprint_id: activeSprintId === 'all' ? null : activeSprintId,
      work_type: "Task"
    };

    try {
      const newTask = await apiFetch(`${API_URL}/tasks`, {
        method: "POST",
        body: JSON.stringify(payload)
      });
      setTasks(prev => [...prev, newTask]);
      setNewTaskTitle("");
      setAddingToColumn(null);
    } catch (err) {
      alert("Failed to create task");
    } finally {
      setAddingLoading(false);
    }
  };


  /* ===================== RENDER ===================== */

  if (!projectId) return <div className="p-8 text-center text-slate-400">Select a project to view the board</div>;
  if (loading && tasks.length === 0) return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-muted-foreground gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-sm">Loading Board...</p>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-slate-50/50 -m-6 p-6"> {/* Negative margin to fill container if needed */}

      {/* HEADER */}
      <div className="flex flex-col gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <span>Projects</span>
            <span>/</span>
            <span>{project?.title || "Project"}</span>
          </div>
          <div className="flex justify-between items-end flex-wrap gap-4">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Kanban Board</h1>

            <div className="flex items-center gap-3">
              {/* Sprint Selector */}
              <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
                <button
                  onClick={() => setActiveSprintId('all')}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                    activeSprintId === 'all'
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  )}
                >
                  All Sprint
                </button>
                {sprints.filter(s => s.status).map(s => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSprintId(s.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5",
                      activeSprintId === s.id
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                    )}
                  >
                    <Clock className="h-3 w-3" /> Sprint {s.id}
                  </button>
                ))}
              </div>

              <div className="h-6 w-px bg-slate-200 mx-1" />

              <div className="flex items-center -space-x-2 mr-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-slate-200" />
                ))}
                <div className="h-8 w-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 shadow-sm">+4</div>
              </div>

              <Button variant="outline" size="icon" className="h-9 w-9 text-slate-500">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-8 border-b border-slate-200">
          <button className="pb-3 border-b-2 border-slate-900 text-sm font-bold text-slate-900">Board View</button>
          <button className="pb-3 border-b-2 border-transparent text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">List View</button>
          <button className="pb-3 border-b-2 border-transparent text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">Analytics</button>
        </div>
      </div>

      {/* BOARD COLUMNS */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-4 h-full min-h-[500px] min-w-max px-1">
          {columns.map(column => {
            const colTasks = tasksByColumn[column] || [];
            const isOver = dragOverColumn === column;

            return (
              <div
                key={column}
                className={cn(
                  "flex flex-col w-[300px] shrink-0 h-full rounded-xl border transition-colors duration-200",
                  isOver ? "bg-slate-100/80 border-blue-300 ring-2 ring-blue-100" : "bg-slate-50/50 border-slate-200/60"
                )}
                onDragOver={(e) => handleDragOver(e, column)}
                onDrop={(e) => handleDrop(e, column)}
                onDragLeave={() => setDragOverColumn(null)}
              >
                {/* Column Header */}
                <div className="p-3 flex items-center justify-between sticky top-0 bg-inherit z-10 rounded-t-xl">
                  <div className="flex items-center gap-2">
                    <div className={cn("h-2 w-2 rounded-full",
                      column === 'To Do' ? "bg-slate-400" :
                        column === 'In Progress' ? "bg-blue-500" :
                          column === 'On Hold' ? "bg-orange-500" :
                            column === 'Review' ? "bg-purple-500" :
                              column === 'QA' ? "bg-indigo-500" :
                                "bg-green-500"
                    )} />
                    <h3 className="text-xs font-bold text-slate-600 uppercase tracking-wider">{column}</h3>
                    <Badge variant="secondary" className="px-1.5 py-0 h-5 text-[10px] font-bold bg-white border-slate-200 text-slate-500">
                      {colTasks.length}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-slate-600" onClick={() => setAddingToColumn(column)}>
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Task List */}
                <div className="flex-1 overflow-y-auto p-2 pt-0 space-y-2.5 custom-scrollbar">
                  {colTasks.map(task => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      className="bg-white group relative p-3 rounded-lg border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-grab active:cursor-grabbing"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-slate-400 font-mono tracking-tight">
                          {task.code ? `SPR-${task.code}` : `#${task.id}`}
                        </span>
                        <div className={cn("text-[10px] px-1.5 py-0.5 rounded font-bold border", getPriorityColor(task.priority))}>
                          {task.priority || 'Medium'}
                        </div>
                      </div>

                      <p className="text-sm font-medium leading-snug text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">
                        {task.title}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-dashed border-slate-100">
                        <span className={cn(
                          "text-[10px] font-bold px-1.5 py-0.5 rounded",
                          task.story_points ? "bg-slate-100 text-slate-600" : "text-transparent"
                        )}>
                          {task.story_points ? `${task.story_points} pts` : "0"}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {task.user_id ? (
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded-full border border-slate-100 max-w-[100px]" title={projectUsers.find(u => u.id === task.user_id)?.full_name}>
                              <UserCircle className="h-3 w-3 text-slate-400" />
                              <span className="truncate">{projectUsers.find(u => u.id === task.user_id)?.full_name?.split(' ')[0] || "User"}</span>
                            </div>
                          ) : (
                            <div className="text-[10px] text-slate-300 italic pr-1">Unassigned</div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Quick Add Form */}
                  {addingToColumn === column && (
                    <Card className="p-3 animate-in fade-in zoom-in-95 duration-200 border-dashed border-blue-200">
                      <Input
                        autoFocus
                        placeholder="What needs to be done?"
                        className="mb-2 h-8 text-xs border-slate-200"
                        value={newTaskTitle}
                        onChange={e => setNewTaskTitle(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') handleAddTask(column);
                          if (e.key === 'Escape') setAddingToColumn(null);
                        }}
                      />
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost" className="h-6 text-xs" onClick={() => setAddingToColumn(null)}>Cancel</Button>
                        <Button size="sm" className="h-6 text-xs bg-slate-900 hover:bg-slate-800" onClick={() => handleAddTask(column)} disabled={!newTaskTitle.trim() || addingLoading}>
                          {addingLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : "Add"}
                        </Button>
                      </div>
                    </Card>
                  )}

                  {(!colTasks.length && addingToColumn !== column) && (
                    <div
                      className="h-24 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-300 hover:text-slate-400 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer"
                      onClick={() => setAddingToColumn(column)}
                    >
                      <Plus className="h-5 w-5 mb-1 opacity-50" />
                      <span className="text-xs font-medium">Add Task</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
