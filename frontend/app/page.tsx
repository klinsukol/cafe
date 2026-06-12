"use client";
import Link from "next/link";
import { Product } from "../lib/mockData";
import { useState, useEffect } from "react";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        setError("Make sure the FastAPI backend is running on port 8000.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] pb-12">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-yellow-300 via-orange-300 to-rose-300 py-24 text-center shadow-lg relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-pulse"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-md mb-6">
            Catch the <span className="text-yellow-100">Summer Vibes</span>
          </h1>
          <p className="text-xl md:text-2xl text-orange-50 font-semibold mb-10 max-w-2xl mx-auto drop-shadow">
            Cool off with our tropical drinks and seasonal treats. The perfect spot to relax and recharge!
          </p>
          <div className="space-x-4">
              <Link href="/order" className="bg-white text-orange-500 font-extrabold text-lg py-4 px-10 rounded-full shadow-xl hover:bg-orange-50 hover:shadow-2xl transition transform hover:-translate-y-1 inline-block">
                Start Order
              </Link>
          </div>
        </div>
      </div>

      {/* Featured Menu */}
      <div className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-sky-600 mb-4">Summer Signatures 🌴</h2>
          <p className="text-slate-500 text-lg">Our most popular refreshing items to beat the heat.</p>
        </div>
        
        {loading ? (
          <div className="text-center text-sky-500 font-bold text-xl py-10 animate-pulse">Loading menu from API...</div>
        ) : error ? (
          <div className="text-center text-rose-500 font-bold bg-rose-50 p-6 rounded-2xl border border-rose-200">{error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="bg-white rounded-3xl shadow-lg overflow-hidden border border-amber-100 hover:border-orange-200 hover:shadow-2xl transition-all duration-300 group cursor-pointer">
                 <div className="h-56 w-full bg-sky-50 relative overflow-hidden">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-sky-100 text-sky-400 group-hover:scale-110 transition-transform duration-700">
                        <span className="font-bold">No Image</span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                      <span className="text-sky-600 font-bold text-sm">Best Seller</span>
                    </div>
                 </div>
                 <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-800 leading-tight">{product.name}</h3>
                    </div>
                    <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider mb-4">{product.category}</span>
                    <div className="flex justify-between items-end mt-2 pt-4 border-t border-slate-100">
                      <span className="text-3xl font-extrabold text-orange-500">{product.price} ฿</span>
                      <button className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors">
                        <span className="text-xl leading-none">+</span>
                      </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
