
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Issue = {
    id: string;
    title: string;
    project: string;
    status: "In Progress" | "To Do" | "Blocked";
    dueDate: string;
    projectColor: "blue" | "purple" | "orange";
}

const issues: Issue[] = [
    {
        id: "SPR-402",
        title: "Implement OAuth2 login flow",
        project: "Auth Service",
        status: "In Progress",
        dueDate: "Oct 24, 2023",
        projectColor: "blue"
    },
    {
        id: "SPR-398",
        title: "Fix UI glitch on sidebar mobile",
        project: "Frontend Core",
        status: "To Do",
        dueDate: "Oct 26, 2023",
        projectColor: "purple"
    },
    {
        id: "SPR-415",
        title: "Update documentation for API v2",
        project: "API Gateway",
        status: "In Progress",
        dueDate: "Oct 28, 2023",
        projectColor: "orange"
    }
];

export function OpenIssues() {
    return (
        <Card className="col-span-1 h-full border-slate-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-bold text-slate-900">Global Open Issues</CardTitle>
                <div className="text-sm font-semibold text-blue-600 cursor-pointer hover:underline">
                    View All Projects
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="grid grid-cols-12 text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">
                        <div className="col-span-5">Issue</div>
                        <div className="col-span-3">Project</div>
                        <div className="col-span-2">Status</div>
                        <div className="col-span-2 text-right">Due Date</div>
                    </div>
                    <div className="space-y-1">
                        {issues.map((issue) => (
                            <div key={issue.id} className="grid grid-cols-12 items-center gap-2 p-2 hover:bg-slate-50 rounded-lg transition-colors group">
                                <div className="col-span-5 pr-4">
                                    <p className="font-semibold text-sm text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer truncate">
                                        {issue.id}: {issue.title}
                                    </p>
                                </div>
                                <div className="col-span-3">
                                    <Badge
                                        variant="secondary"
                                        className={`rounded-md px-2 py-1 text-[10px] font-medium border-0 
                                            ${issue.projectColor === 'blue' ? 'bg-blue-50 text-blue-600' : ''}
                                            ${issue.projectColor === 'purple' ? 'bg-purple-50 text-purple-600' : ''}
                                            ${issue.projectColor === 'orange' ? 'bg-orange-50 text-orange-600' : ''}
                                        `}
                                    >
                                        {issue.project}
                                    </Badge>
                                </div>
                                <div className="col-span-2">
                                    <Badge
                                        variant="secondary"
                                        className={`
                                    rounded-full px-2 py-0.5 text-[10px] font-medium border-0
                                    ${issue.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : ''}
                                    ${issue.status === 'To Do' ? 'bg-slate-100 text-slate-700' : ''}
                                    ${issue.status === 'Blocked' ? 'bg-yellow-100 text-yellow-700' : ''}
                                `}
                                    >
                                        {issue.status}
                                    </Badge>
                                </div>
                                <div className="col-span-2 text-right">
                                    <p className="text-xs text-slate-500 font-medium">{issue.dueDate}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
