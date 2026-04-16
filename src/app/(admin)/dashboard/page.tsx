import { Activity, CreditCard, DollarSign, Users } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold tracking-tight">Finance & Overview</h2>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-white text-card-foreground shadow-sm p-6 flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium tracking-tight text-slate-500">Total Revenue</span>
            <DollarSign className="h-4 w-4 text-emerald-600 font-bold" />
          </div>
          <div className="text-3xl font-bold">$45,231.89</div>
          <p className="text-xs text-muted-foreground text-emerald-600 font-medium">
            +20.1% from last month
          </p>
        </div>
        
        <div className="rounded-xl border bg-white text-card-foreground shadow-sm p-6 flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium tracking-tight text-slate-500">Active Tables</span>
            <Users className="h-4 w-4 text-blue-600" />
          </div>
          <div className="text-3xl font-bold">+12</div>
          <p className="text-xs text-muted-foreground text-blue-600 font-medium">
            3 nearing completion
          </p>
        </div>
        
        <div className="rounded-xl border bg-white text-card-foreground shadow-sm p-6 flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium tracking-tight text-slate-500">Sales</span>
            <CreditCard className="h-4 w-4 text-slate-500" />
          </div>
          <div className="text-3xl font-bold">+234</div>
          <p className="text-xs text-muted-foreground text-emerald-600 font-medium">
            +19% from last month
          </p>
        </div>
        
        <div className="rounded-xl border bg-white text-card-foreground shadow-sm p-6 flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium tracking-tight text-slate-500">Avg. Preparation</span>
            <Activity className="h-4 w-4 text-orange-500" />
          </div>
          <div className="text-3xl font-bold">14.2 min</div>
          <p className="text-xs text-muted-foreground text-orange-600 font-medium">
            Target: &lt;15 mins
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border bg-white shadow-sm flex flex-col">
          <div className="p-6 border-b flex flex-col gap-1.5 border-slate-100">
            <h3 className="font-semibold leading-none tracking-tight">Revenue Overview</h3>
            <p className="text-sm text-muted-foreground">Daily takings for the past 30 days.</p>
          </div>
          <div className="p-6 h-[300px] flex items-center justify-center text-slate-400 bg-slate-50 rounded-b-xl border-t border-slate-100">
            [ Recharts ResponsiveContainer LineChart Placeholder ]
          </div>
        </div>
        <div className="col-span-3 rounded-xl border bg-white shadow-sm flex flex-col">
          <div className="p-6 border-b flex flex-col gap-1.5 border-slate-100">
            <h3 className="font-semibold leading-none tracking-tight">Recent Sales</h3>
            <p className="text-sm text-muted-foreground">You made 234 sales this month.</p>
          </div>
          <div className="p-6 pt-0 flex flex-col gap-4 mt-6">
            <div className="flex items-center">
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">Table 5</p>
                <p className="text-sm text-muted-foreground text-emerald-600 font-medium flex items-center gap-1">
                 VietQR
                </p>
              </div>
              <div className="ml-auto font-bold">+$190.00</div>
            </div>
            <div className="flex items-center">
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">Takeaway #23</p>
                <p className="text-sm text-muted-foreground">Cash</p>
              </div>
              <div className="ml-auto font-bold">+$39.00</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
