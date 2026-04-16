import { create } from "zustand";

export interface KdsOrder {
  id: string;
  tableNumber: string;
  status: "PENDING" | "IN_KITCHEN" | "READY";
  items: { name: string; quantity: number; note?: string }[];
  orderedAt: string;
  version: number;
}

interface KdsState {
  orders: KdsOrder[];
  addTestOrder: (order: KdsOrder) => void;
  bumpOrder: (orderId: string, currentVersion: number) => boolean; // returns true if successful (optimistic lock check)
}

export const useKdsStore = create<KdsState>((set, get) => ({
  orders: [
    {
      id: "ord_1",
      tableNumber: "Table 5",
      status: "PENDING",
      items: [
        { name: "Wagyu Beef Burger", quantity: 2, note: "No onions" },
        { name: "Truffle Fries", quantity: 1 }
      ],
      orderedAt: new Date().toISOString(),
      version: 1
    }
  ],
  addTestOrder: (order) => set((state) => ({ orders: [...state.orders, order] })),
  bumpOrder: (orderId, currentVersion) => {
    const state = get();
    const order = state.orders.find(o => o.id === orderId);
    
    // Simulate Optimistic Locking: if the version on client doesn't match the one in "DB", reject.
    if (!order || order.version !== currentVersion) {
      console.error("Bump failed: Version mismatch (Optimistic Lock Error)");
      return false; // Stale data
    }

    set((state) => ({
      orders: state.orders.map(o => {
        if (o.id === orderId) {
          const nextStatus = o.status === "PENDING" ? "IN_KITCHEN" : "READY";
          return { ...o, status: nextStatus, version: o.version + 1 };
        }
        return o;
      })
    }));

    return true;
  }
}));
