import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Zap, Ban } from "lucide-react";

export function StatsCards() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-slate-100 shadow-sm">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <p className="text-sm font-medium text-slate-500">Global Overdue</p>
                        <AlertCircle className="h-4 w-4 text-red-500" />
                    </div>
                    <div className="flex items-baseline space-x-3 mt-2">
                        <div className="text-3xl font-bold text-slate-900">12</div>
                        <p className="text-xs text-red-500 font-medium">+2% from yesterday</p>
                    </div>
                </CardContent>
            </Card>
            <Card className="border-slate-100 shadow-sm">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <p className="text-sm font-medium text-slate-500">Avg. Sprint Velocity</p>
                        <Zap className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex items-baseline space-x-3 mt-2">
                        <div className="text-3xl font-bold text-slate-900">128</div>
                        <p className="text-xs text-green-500 font-medium">Across 4 teams</p>
                    </div>
                </CardContent>
            </Card>
            <Card className="border-slate-100 shadow-sm">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <p className="text-sm font-medium text-slate-500">Critical Blockers</p>
                        <Ban className="h-4 w-4 text-orange-500" />
                    </div>
                    <div className="flex items-baseline space-x-3 mt-2">
                        <div className="text-3xl font-bold text-slate-900">5</div>
                        <p className="text-xs text-slate-500 font-medium">Requires attention</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
