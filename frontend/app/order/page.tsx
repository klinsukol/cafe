"use client";
import { useState, useEffect } from "react";
import { Product } from "../../lib/mockData";

export default function OrderPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<{product: Product, qty: number}[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ordering, setOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load products. Check backend server.");
        setLoading(false);
      });
  }, []);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) => {
      return prev.map(item => {
        if (item.product.id === id) {
          const newQty = Math.max(0, item.qty + delta);
          return { ...item, qty: newQty };
        }
        return item;
      }).filter(item => item.qty > 0);
    });
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setOrdering(true);
    setOrderError(null);
    setOrderSuccess(null);
    try {
      const body = {
        items: cart.map(item => ({
          product_id: item.product.id,
          quantity: item.qty,
        })),
      };
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Order failed");
      const order = await res.json();
      setOrderSuccess(`✅ สั่งซื้อสำเร็จ! Order #${order.id} — ยอดรวม ${total.toLocaleString('th-TH', {minimumFractionDigits:2})} ฿`);
      setCart([]);
    } catch (err) {
      console.error(err);
      setOrderError("❌ สั่งซื้อไม่สำเร็จ กรุณาตรวจสอบ backend server");
    } finally {
      setOrdering(false);
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      {/* Menu Area */}
      <div className="flex-grow">
        <div className="flex justify-between items-end mb-6 border-b border-sky-200 pb-4">
          <div>
            <h2 className="text-4xl font-extrabold text-sky-600">POS Order</h2>
            <p className="text-slate-500 mt-1">Select items to add to the customer's cart.</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-sky-100 font-bold text-sky-700">
            Staff: Branch 1
          </div>
        </div>
        
        {loading ? (
          <div className="text-center text-sky-500 font-bold py-20 animate-pulse">Loading menu from API...</div>
        ) : error ? (
          <div className="text-center text-rose-500 font-bold bg-rose-50 p-6 rounded-2xl border border-rose-200">{error}</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product) => (
              <div 
                key={product.id} 
                onClick={() => addToCart(product)}
                className="bg-white rounded-3xl shadow-sm border border-sky-100 p-3 cursor-pointer hover:border-orange-400 hover:shadow-lg transition-all group flex flex-col h-full"
              >
                <div className="h-32 w-full bg-slate-50 rounded-2xl mb-3 overflow-hidden">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-sky-100 text-sky-400 group-hover:scale-110 transition-transform duration-500">
                      <span className="font-bold text-xs">No Image</span>
                    </div>
                  )}
                </div>
                <div className="flex-grow">
                  <span className="text-xs font-bold text-sky-500 uppercase tracking-wider block mb-1">{product.category}</span>
                  <h4 className="font-bold text-slate-800 text-sm leading-tight mb-2">{product.name}</h4>
                </div>
                <p className="text-orange-500 font-extrabold text-lg">{product.price} ฿</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      <div className="w-full lg:w-[400px] flex-shrink-0">
        <div className="bg-white rounded-3xl shadow-xl border border-sky-100 flex flex-col h-[calc(100vh-140px)] sticky top-24">
          <div className="p-6 border-b border-slate-100 bg-sky-50 rounded-t-3xl">
            <h3 className="text-2xl font-extrabold text-sky-800 flex items-center justify-between">
              <span>🛒 Current Order</span>
              <span className="bg-sky-200 text-sky-800 text-sm px-3 py-1 rounded-full">{cart.reduce((s, i) => s + i.qty, 0)} items</span>
            </h3>
          </div>
          
          <div className="p-4 flex-grow overflow-y-auto space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 pb-10">
                <span className="text-6xl mb-4 grayscale opacity-50">🥥</span>
                <p className="font-medium text-lg">Cart is empty</p>
                <p className="text-sm mt-1">Tap items to add them here.</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.product.id} className="flex justify-between items-center bg-amber-50/70 p-3 rounded-2xl border border-amber-100">
                  <div className="flex-1 pr-3 overflow-hidden">
                    <h4 className="font-bold text-slate-800 text-sm truncate">{item.product.name}</h4>
                    <div className="text-sky-600 font-semibold text-xs mt-0.5">{item.product.price} ฿</div>
                  </div>
                  <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 shadow-sm shrink-0">
                    <button onClick={() => updateQty(item.product.id, -1)} className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-rose-50 hover:text-rose-500 rounded-lg font-bold transition-colors">-</button>
                    <span className="font-bold text-slate-800 text-sm w-6 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.product.id, 1)} className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-sky-50 hover:text-sky-500 rounded-lg font-bold transition-colors">+</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 bg-slate-50 rounded-b-3xl border-t border-slate-100">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-slate-500 text-sm font-medium">
                <span>Subtotal</span>
                <span>{subtotal.toLocaleString('th-TH')} ฿</span>
              </div>
              <div className="flex justify-between text-slate-500 text-sm font-medium">
                <span>Tax (7%)</span>
                <span>{tax.toLocaleString('th-TH', {minimumFractionDigits:2, maximumFractionDigits:2})} ฿</span>
              </div>
              <div className="flex justify-between text-2xl font-black text-slate-800 pt-3 border-t border-slate-200">
                <span>Total</span>
                <span className="text-orange-500">{total.toLocaleString('th-TH', {minimumFractionDigits:2, maximumFractionDigits:2})} ฿</span>
              </div>
            </div>
            {orderSuccess && (
              <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-sm px-4 py-3 rounded-2xl text-center">
                {orderSuccess}
              </div>
            )}
            {orderError && (
              <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-600 font-bold text-sm px-4 py-3 rounded-2xl text-center">
                {orderError}
              </div>
            )}
            <button 
              disabled={cart.length === 0 || ordering}
              className={`w-full py-4 rounded-2xl font-bold text-xl shadow-lg transition-all ${cart.length === 0 || ordering ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-orange-400 to-rose-400 text-white hover:from-orange-500 hover:to-rose-500 hover:shadow-orange-200 hover:shadow-xl hover:-translate-y-1'}`}
              onClick={handleCheckout}
            >
              {ordering ? 'กำลังบันทึก...' : 'Checkout Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
