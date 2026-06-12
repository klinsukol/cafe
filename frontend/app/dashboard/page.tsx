"use client";
import { useState, useEffect } from "react";
import { Order } from "../../lib/mockData";

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load orders. Check backend server.");
        setLoading(false);
      });
  }, []);

  const totalSales = orders.reduce((sum, order) => sum + order.total_amount, 0);
  const totalOrders = orders.length;
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-10 text-center md:text-left border-b border-sky-200 pb-6">
        <h2 className="text-4xl font-black text-sky-600">Daily Sales Summary</h2>
        <p className="text-slate-500 text-lg mt-2">Track your cafe's performance for today.</p>
      </div>
      
      {loading ? (
        <div className="text-center text-sky-500 font-bold py-20 animate-pulse">Loading orders from API...</div>
      ) : error ? (
        <div className="text-center text-rose-500 font-bold bg-rose-50 p-6 rounded-2xl border border-rose-200">{error}</div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-sky-400 to-blue-500 rounded-3xl p-8 text-white shadow-xl hover:-translate-y-1 transition-transform relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-20 text-8xl">💰</div>
              <div className="relative z-10">
                <h3 className="text-sky-100 font-bold text-lg mb-2">Total Revenue</h3>
                <p className="text-5xl font-black">{totalSales.toLocaleString()} ฿</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-400 to-rose-400 rounded-3xl p-8 text-white shadow-xl hover:-translate-y-1 transition-transform relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-20 text-8xl">🧾</div>
              <div className="relative z-10">
                <h3 className="text-orange-100 font-bold text-lg mb-2">Orders Today</h3>
                <p className="text-5xl font-black">{totalOrders}</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-8 text-white shadow-xl hover:-translate-y-1 transition-transform relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-20 text-8xl">📊</div>
              <div className="relative z-10">
                <h3 className="text-emerald-100 font-bold text-lg mb-2">Average Order Value</h3>
                <p className="text-5xl font-black">{(totalSales / totalOrders || 0).toLocaleString(undefined, {maximumFractionDigits: 0})} ฿</p>
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-sky-100">
            <div className="p-6 border-b border-slate-100 bg-sky-50 flex justify-between items-center">
              <h3 className="text-2xl font-extrabold text-sky-800">Recent Transactions</h3>
              <button className="text-sky-600 font-bold hover:text-sky-800 text-sm">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white text-slate-400 text-sm border-b border-slate-100">
                    <th className="p-5 font-bold uppercase tracking-wider">Order ID</th>
                    <th className="p-5 font-bold uppercase tracking-wider">Time</th>
                    <th className="p-5 font-bold uppercase tracking-wider text-center">Status</th>
                    <th className="p-5 font-bold uppercase tracking-wider text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-50 hover:bg-sky-50/50 transition-colors">
                      <td className="p-5 font-bold text-slate-700">#{order.id}</td>
                      <td className="p-5 text-slate-500 font-medium">{new Date(order.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                      <td className="p-5 text-center">
                        <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wide">
                          {order.status}
                        </span>
                      </td>
                      <td className="p-5 text-right font-black text-lg text-orange-500">{order.total_amount.toLocaleString()} ฿</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {orders.length === 0 && (
              <div className="p-10 text-center text-slate-500">
                No transactions today yet.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
