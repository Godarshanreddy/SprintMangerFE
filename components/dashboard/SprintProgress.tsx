
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function SprintProgress() {
    return (
        <Card className="col-span-1 h-full border-slate-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-bold text-slate-900">Aggregate Sprint Progress</CardTitle>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    All Projects
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center py-6">
                    {/* Circular Progress */}
                    <div className="relative h-56 w-56 rounded-full bg-slate-50 flex items-center justify-center"
                        style={{
                            background: `conic-gradient(#2563eb 0% 75%, #f1f5f9 75% 100%)`
                        }}
                    >
                        {/* Inner white circle */}
                        <div className="absolute inset-4 rounded-full bg-white flex flex-col items-center justify-center shadow-sm">
                            <span className="text-5xl font-bold text-slate-900 tracking-tight">75%</span>
                            <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold mt-1">Overall</span>
                        </div>
                    </div>

                    <div className="w-full mt-10 space-y-4 px-4">
                        <div className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="h-3 w-3 rounded-full bg-blue-600 ring-4 ring-blue-50"></span>
                                <span className="text-sm font-semibold text-slate-700">Done</span>
                            </div>
                            <span className="text-sm font-bold text-slate-900">156 issues</span>
                        </div>
                        <div className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="h-3 w-3 rounded-full bg-slate-300 ring-4 ring-slate-50"></span>
                                <span className="text-sm font-semibold text-slate-700">In Progress</span>
                            </div>
                            <span className="text-sm font-bold text-slate-900">42 issues</span>
                        </div>
                        <div className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="h-3 w-3 rounded-full bg-slate-100 border border-slate-200 ring-4 ring-slate-50"></span>
                                <span className="text-sm font-semibold text-slate-700">To Do</span>
                            </div>
                            <span className="text-sm font-bold text-slate-900">28 issues</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
