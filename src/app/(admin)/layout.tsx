import Link from "next/link";
import { LayoutDashboard, UtensilsCrossed, PackageOpen, Settings, Users, ArrowLeftRight, MonitorSmartphone } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50/50">
      <aside className="w-64 border-r bg-white p-4 hidden md:flex flex-col gap-6">
        <div className="flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground">
            F&B
          </div>
          <span className="font-bold text-lg">NexDine ERP</span>
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link href="/menu" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
            <UtensilsCrossed className="h-4 w-4" />
            Menu
          </Link>
          <Link href="/stock" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
            <PackageOpen className="h-4 w-4" />
            Inventory
          </Link>
          <Link href="/hr" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
            <Users className="h-4 w-4" />
            Staff
          </Link>
          <div className="h-[1px] bg-border my-2"></div>
          <Link href="/pos" className="flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-emerald-600 transition-all hover:bg-emerald-50">
            <MonitorSmartphone className="h-4 w-4" />
            Launch POS
          </Link>
          <Link href="/kds" className="flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-blue-600 transition-all hover:bg-blue-50">
            <MonitorSmartphone className="h-4 w-4" />
            Launch KDS
          </Link>
        </nav>
        
        <div className="border-t pt-4">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground cursor-pointer hover:bg-muted transition-all">
            <ArrowLeftRight className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium text-foreground">Main Branch</span>
              <span className="text-xs">Switch Branch</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <header className="h-14 border-b flex items-center px-6 bg-white shrink-0">
          <h1 className="font-semibold text-lg">Backoffice</h1>
        </header>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
