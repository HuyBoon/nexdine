import Link from "next/link";
import { Coffee, Grid, LayoutList } from "lucide-react";

export default function PosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Top Navigation Bar specialized for POS touch device */}
      <header className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 rounded p-1.5">
            <Coffee className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-wide">NexDine POS</span>
        </div>
        
        <nav className="flex items-center gap-6">
          <Link href="/pos" className="flex items-center gap-2 font-medium hover:text-emerald-400 transition-colors">
            <Grid className="h-4 w-4" /> Order
          </Link>
          <Link href="/kds" className="flex items-center gap-2 font-medium hover:text-emerald-400 transition-colors text-slate-400">
            <LayoutList className="h-4 w-4" /> KDS
          </Link>
          <div className="h-8 w-[1px] bg-slate-700 mx-2"></div>
          <div className="flex flex-col text-right">
            <span className="text-sm font-semibold">Cashier: Alice</span>
            <span className="text-xs text-slate-400">Main Branch</span>
          </div>
        </nav>
      </header>
      
      <main className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
