"use client";

import React, { use } from 'react';
import { Star, ShoppingCart, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

const mockProduct = {
  id: "1",
  name: "California Gold Nutrition, Omega-3 Premium Fish Oil, 100 Fish Gelatin Softgels",
  brand: "California Gold Nutrition",
  price: 850,
  originalPrice: 1200,
  rating: 4.8,
  reviews: 12500,
  description: "Our Premium Fish Oil contains 180 mg EPA and 120 mg DHA per capsule. It is sourced from globally caught wild fish and processed in the USA.",
  benefits: [
    "Molecularly Distilled & Supercritical Extraction",
    "Preferred Triglyceride Form",
    "Supports Immune System & Joint Health",
    "No Gluten, No GMOs, No Soy"
  ]
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const { addToCart } = useCart();

  if (!id) return <div className="p-20 text-center font-bold">Loading product data...</div>;

  const product = { ...mockProduct, id }; 

  return (
    <div className="container mx-auto px-4 max-w-[1440px] py-8 lg:py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Image Gallery */}
        <div className="lg:w-2/5">
          <div className="aspect-square bg-white border border-gray-100 rounded-xl overflow-hidden flex items-center justify-center p-12 shadow-sm">
            <div className="text-gray-200 font-black text-4xl uppercase tracking-widest text-center">
              Product High-Res Image
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square bg-gray-50 border border-gray-100 rounded-md cursor-pointer hover:border-brand-green"></div>
            ))}
          </div>
        </div>

        {/* Middle: Product Info */}
        <div className="lg:w-2/5">
          <Link href="#" className="text-brand-green font-bold text-sm hover:underline mb-2 block">{product.brand}</Link>
          <h1 className="text-2xl lg:text-3xl font-black text-text-main mb-4 leading-tight">{product.name}</h1>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center text-brand-orange">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "" : "text-gray-200"} />
              ))}
            </div>
            <span className="text-sm font-bold text-brand-green hover:underline cursor-pointer">{product.reviews.toLocaleString()} Reviews</span>
          </div>

          <div className="border-t border-b border-gray-100 py-6 mb-6">
            <h3 className="font-bold text-text-main mb-3">Product Overview</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">{product.description}</p>
            <ul className="space-y-2">
              {product.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-text-main font-medium">
                  <ShieldCheck size={16} className="text-brand-green" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Pricing Sidebar */}
        <div className="lg:w-1/5">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md sticky top-32">
            <div className="mb-4">
              <span className="text-3xl font-black text-brand-green">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-text-secondary line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded">30% OFF</span>
                </div>
              )}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <Truck size={16} className="text-gray-400" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <RefreshCcw size={16} className="text-gray-400" />
                <span>90-Day Returns</span>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => addToCart({ id: product.id, name: product.name, price: product.price })}
                className="w-full bg-brand-green text-white py-4 rounded-full font-black text-lg hover:bg-opacity-90 transition-opacity shadow-lg shadow-brand-green/20 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button 
                onClick={() => alert("Quick Buy coming soon")}
                className="w-full border-2 border-brand-green text-brand-green py-4 rounded-full font-black text-lg hover:bg-brand-green hover:text-white transition-all"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
