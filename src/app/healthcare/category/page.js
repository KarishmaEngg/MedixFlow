"use client";
import { useParams } from "next/navigation";
import { categoryData } from "@/data/categoryData"; // FIX: Curly braces zaroori hain agar categoryData.js mein 'export const categoryData' use hua hai

import Link from "next/link";
import Navbar from "../../../../components/Navbar";

export default function CategoryDetailPage() {
  const params = useParams();
  const id = params.id;
  const data = categoryData[id];

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f4f7f4]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Category Not Found</h1>
          <Link href="/healthcare" className="text-teal-600 underline mt-4 block">Back to Healthcare</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f7f4] min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        {/* ✅ 1. Breadcrumbs */}
        <nav className="text-[11px] text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-teal-600 transition">Home</Link>
          <span>/</span>
          <Link href="/healthcare" className="hover:text-teal-600 transition">Healthcare</Link>
          <span>/</span>
          <span className="text-gray-800 font-semibold">{data.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* ✅ 2. Left Sidebar (Filters) - Desktop Only */}
          <aside className="hidden lg:block w-[280px] flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-24 shadow-sm">
              <h2 className="text-lg font-bold text-gray-800 mb-6">Filter By</h2>
              
              {/* Category Filter */}
              <div className="mb-8">
                <p className="text-[13px] font-bold text-gray-700 mb-4 uppercase tracking-wider">Categories</p>
                <ul className="space-y-3 text-[13px] text-gray-600">
                  <li className="text-teal-600 font-bold cursor-pointer">All {data.title}</li>
                  <li className="hover:text-teal-600 cursor-pointer transition">New Arrivals</li>
                  <li className="hover:text-teal-600 cursor-pointer transition">Best Sellers</li>
                </ul>
              </div>

              {/* Price Filter */}
              <div className="mb-4 border-t pt-6">
                <p className="text-[13px] font-bold text-gray-700 mb-4 uppercase tracking-wider">Price Range</p>
                <div className="space-y-3">
                  {["Below 499", "500 - 999", "1000 - 1999", "Above 2000"].map((range) => (
                    <label key={range} className="flex items-center gap-3 text-[13px] text-gray-600 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 accent-teal-700 cursor-pointer" />
                      <span className="group-hover:text-teal-600 transition">{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ✅ 3. Main Content (Product Grid) */}
          <main className="flex-1">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 tracking-tight">{data.title}</h1>
                <p className="text-[12px] text-gray-400 mt-1">{data.items.length} Products Found</p>
              </div>
              
              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm shadow-sm">
                <span className="text-gray-400">Sort By:</span>
                <select className="font-bold text-gray-700 outline-none bg-transparent cursor-pointer">
                  <option>Popularity</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Discount</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-5">
              {data.items.map((product) => (
                <div key={product.id} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-xl transition-all duration-300 group flex flex-col">
                  
                  {/* Product Image & Discount Tag */}
                  <div className="relative h-44 flex items-center justify-center mb-4 overflow-hidden">
                    <img 
                      src={product.img} 
                      alt={product.name} 
                      className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" 
                    />
                    {product.mrp > product.price && (
                      <div className="absolute top-0 left-0 bg-[#f47779] text-white text-[10px] font-bold px-2 py-1 rounded-br-lg shadow-sm">
                        {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
                      </div>
                    )}
                  </div>

                  {/* Product Title & Brand */}
                  <div className="flex-1">
                    <h3 className="text-[13px] font-semibold text-gray-800 line-clamp-2 leading-tight mb-1 group-hover:text-teal-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 mb-3 uppercase font-medium">{product.brand}</p>
                    
                    {/* Price Section */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-lg font-extrabold text-gray-900">₹{product.price}</span>
                      <span className="text-xs text-gray-400 line-through font-medium">MRP ₹{product.mrp}</span>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button className="w-full py-2.5 bg-white border-2 border-teal-800 text-teal-800 rounded-lg text-xs font-bold hover:bg-teal-800 hover:text-white transition-all duration-300 uppercase tracking-wider">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>

            {/* SEO/Description Section (Bottom) */}
            <div className="mt-12 bg-white rounded-xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-4 tracking-tight">Buy {data.title} Online</h2>
              <p className="text-[13px] text-gray-600 leading-relaxed mb-4">
                {data.description} Get the best deals on healthcare products. Fast delivery and genuine products guaranteed.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] text-gray-400">
                <div className="flex items-center gap-2">✓ 100% Genuine Products</div>
                <div className="flex items-center gap-2">✓ Safe and Secure Payments</div>
                <div className="flex items-center gap-2">✓ 7 Days Easy Returns</div>
                <div className="flex items-center gap-2">✓ Verified Sellers Only</div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}