"use client";

import { usePosStore } from "@/store/pos-store";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Trash2, MapPin } from "lucide-react";

export default function PosPage() {
  const { cart, selectedTable, addToCart, removeFromCart, updateQuantity, getCartTotal, setTable, clearCart } = usePosStore();

  const mockMenuItems = [
    { id: "1", name: "Wagyu Beef Burger", price: 18.50, category: "Mains" },
    { id: "2", name: "Truffle Fries", price: 8.00, category: "Sides" },
    { id: "3", name: "Classic Margarita", price: 12.00, category: "Drinks" },
    { id: "4", name: "Spicy Wings", price: 10.50, category: "Starters" },
  ];

  const handleAddItem = (item: any) => {
    addToCart({
      id: crypto.randomUUID(),
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
    });
  };

  return (
    <div className="flex h-full w-full">
      {/* Left Area: Menu Grid */}
      <div className="flex-1 flex flex-col h-full bg-slate-50 border-r border-slate-200">
        <div className="p-4 bg-white shadow-sm flex items-center justify-between shrink-0">
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-full bg-slate-100">All</Button>
            <Button variant="ghost" className="rounded-full">Mains</Button>
            <Button variant="ghost" className="rounded-full">Sides</Button>
            <Button variant="ghost" className="rounded-full">Drinks</Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-20">
          {mockMenuItems.map(item => (
            <div 
              key={item.id} 
              onClick={() => handleAddItem(item)}
              className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 cursor-pointer active:scale-95 transition-transform flex flex-col h-32 hover:border-emerald-500 hover:shadow-md"
            >
              <div className="flex-1 font-semibold text-slate-800">{item.name}</div>
              <div className="text-emerald-600 font-bold">${item.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Area: Cart Sidebar */}
      <div className="w-[400px] h-full bg-white flex flex-col shadow-xl shrink-0">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-200 p-2 rounded-lg transition-colors" onClick={() => setTable(selectedTable ? null : "Table 5")}>
            <MapPin className="h-5 w-5 text-blue-600" />
            <span className="font-bold text-slate-800 text-lg">
              {selectedTable ? selectedTable : "Select Table"}
            </span>
          </div>
          <Button variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-50 px-2" onClick={clearCart}>
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {cart.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-slate-400">
              Cart is empty
            </div>
          ) : (
            cart.map((c) => (
              <div key={c.id} className="flex flex-col gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex justify-between items-start font-medium text-slate-800 text-lg">
                  <span>{c.name}</span>
                  <span>${(c.price * c.quantity).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-slate-500 font-medium">${c.price.toFixed(2)}</div>
                  <div className="flex items-center bg-white rounded-full border shadow-sm">
                    <button 
                      onClick={() => c.quantity > 1 ? updateQuantity(c.id, c.quantity - 1) : removeFromCart(c.id)}
                      className="p-1 px-3 text-slate-600 hover:bg-slate-100 rounded-l-full active:bg-slate-200"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-bold">{c.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(c.id, c.quantity + 1)}
                      className="p-1 px-3 text-emerald-600 hover:bg-emerald-50 rounded-r-full active:bg-emerald-100"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="flex justify-between items-end mb-6">
            <span className="text-slate-500 font-medium text-lg">Total</span>
            <span className="text-3xl font-bold tracking-tight text-slate-900">${getCartTotal().toFixed(2)}</span>
          </div>
          <Button className="w-full h-16 text-xl font-bold bg-emerald-600 hover:bg-emerald-700 shadow-lg" disabled={cart.length === 0}>
            Pay Order
          </Button>
        </div>
      </div>
    </div>
  );
}
