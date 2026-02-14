
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function TeamActivity() {
    return (
        <Card className="mt-8 border-slate-100 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <CardTitle className="text-lg font-bold text-slate-900">Cross-Project Activity</CardTitle>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] uppercase font-bold tracking-wider">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
                    </span>
                    Live
                </div>
                <div className="ml-auto flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="user" className="h-full w-full object-cover" />
                        </div>
                    ))}
                    <div className="h-8 w-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-500">
                        +12
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-6 relative pl-2">
                    <div className="relative flex gap-4">
                        <div className="h-2 w-2 mt-2 rounded-full bg-blue-500 shrink-0 z-10 ring-4 ring-blue-50" />
                        <div>
                            <p className="text-sm text-slate-900">
                                <span className="font-bold">Sarah Chen</span> merged a PR in <span className="text-blue-600 font-semibold cursor-pointer hover:underline">Authentication Service</span>
                            </p>
                            <p className="text-xs text-slate-400 font-medium mt-1">2 hours ago</p>
                        </div>
                    </div>

                    <div className="relative flex gap-4">
                        <div className="h-2 w-2 mt-2 rounded-full bg-slate-300 shrink-0 z-10 ring-4 ring-slate-100" />
                        <div>
                            <p className="text-sm text-slate-900">
                                <span className="font-bold">Marc Jenkins</span> created 5 new issues in <span className="text-blue-600 font-semibold cursor-pointer hover:underline">Frontend Core</span>
                            </p>
                            <p className="text-xs text-slate-400 font-medium mt-1">5 hours ago</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
