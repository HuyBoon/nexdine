import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

export default function HRPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Staff Attendance</h2>
        <p className="text-muted-foreground">Manage employee shifts, clock-ins, and roles.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col items-center justify-center gap-4 py-12">
          <Clock className="w-16 h-16 text-slate-300" />
          <h3 className="text-xl font-bold text-slate-700">Ready to start your shift?</h3>
          <p className="text-slate-500 text-sm">Clock in to begin tracking your hours.</p>
          <Button className="w-64 h-14 text-lg bg-emerald-600 hover:bg-emerald-700 mt-4 rounded-full shadow-lg">
            Clock In
          </Button>
        </div>

        <div className="bg-white rounded-xl border shadow-sm">
          <div className="p-4 border-b bg-slate-50 font-semibold text-slate-800">
            Currently On Duty
          </div>
          <div className="p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded border border-emerald-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  AL
                </div>
                <div>
                  <div className="font-bold">Alice L.</div>
                  <div className="text-xs text-slate-500">Cashier</div>
                </div>
              </div>
              <div className="text-xs font-mono text-emerald-700 bg-emerald-100 px-2 py-1 rounded">
                08:30 AM
              </div>
            </div>
            
            <div className="flex justify-between items-center p-3 rounded">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
                  BM
                </div>
                <div>
                  <div className="font-bold">Bob M.</div>
                  <div className="text-xs text-slate-500">Head Chef</div>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-500">
                06:45 AM
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
