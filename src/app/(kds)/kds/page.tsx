"use client";

import { useKdsStore } from "@/store/kds-store";
import { Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function KdsPage() {
  const { orders, bumpOrder } = useKdsStore();

  const handleBump = (orderId: string, version: number) => {
    const success = bumpOrder(orderId, version);
    if (!success) {
      alert("WARNING: Another station already updated this order. Data refreshed.");
    }
  };

  const getStatusColor = (status: string) => {
    if (status === "PENDING") return "bg-orange-100 border-orange-300 text-orange-900";
    if (status === "IN_KITCHEN") return "bg-blue-100 border-blue-300 text-blue-900";
    return "bg-green-100 border-green-300 text-green-900";
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 p-4">
      <header className="flex justify-between items-center mb-6 text-white shrink-0">
        <div>
          <h1 className="text-3xl font-bold">Kitchen Display Station</h1>
          <p className="text-slate-400">Main Grill & Fryer</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-800 px-4 py-2 rounded-lg flex items-center gap-2">
            <Clock className="text-emerald-400 h-5 w-5" />
            <span className="font-mono text-xl">{new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-4 h-full align-top">
          {orders.map((order) => (
            <div 
              key={order.id} 
              className={`w-80 flex flex-col shrink-0 rounded-xl border-2 overflow-hidden shadow-lg ${getStatusColor(order.status)}`}
            >
              <div className="p-3 bg-white/50 border-b flex justify-between items-center font-bold text-lg">
                <span>{order.tableNumber}</span>
                <span className="text-sm font-normal opacity-80">{order.status}</span>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start font-medium text-lg">
                    <div className="flex gap-2">
                      <span className="font-bold opacity-70">{item.quantity}x</span>
                      <div className="flex flex-col">
                        <span>{item.name}</span>
                        {item.note && <span className="text-sm text-red-600 truncate max-w-[180px]">- {item.note}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-white/50 mt-auto border-t">
                <Button 
                  disabled={order.status === "READY"}
                  onClick={() => handleBump(order.id, order.version)}
                  className="w-full text-xl h-14 font-bold shadow-sm flex items-center gap-2"
                >
                  <CheckCircle className="h-6 w-6" />
                  {order.status === "READY" ? "Completed" : "BUMP"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
