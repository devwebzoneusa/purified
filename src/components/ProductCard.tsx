"use client";

import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image?: string;
  discount?: string;
}

import { useCart } from '@/context/CartContext';

export default function ProductCard({ 
  id, 
  name, 
  price, 
  originalPrice, 
  rating, 
  reviews, 
  discount 
}: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price });
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-transparent hover:border-gray-200 hover:shadow-lg transition-all group flex flex-col h-full relative">
      {/* Discount Badge */}
      {discount && (
        <div className="absolute top-2 left-2 bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded z-10">
          {discount}
        </div>
      )}

      {/* Product Image Placeholder */}
      <Link href={`/p/${id}`} className="block aspect-square w-full bg-gray-50 rounded-md mb-4 overflow-hidden relative">
        <div className="absolute inset-0 flex items-center justify-center text-gray-300 font-bold text-xs uppercase text-center p-4">
          Product Image
        </div>
      </Link>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-2">
        <div className="flex items-center text-brand-orange">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill={i < Math.floor(rating) ? "currentColor" : "none"} className={i < Math.floor(rating) ? "" : "text-gray-200"} />
          ))}
        </div>
        <span className="text-xs text-text-secondary">({reviews.toLocaleString()})</span>
      </div>

      {/* Title */}
      <Link href={`/p/${id}`} className="text-sm font-medium text-text-main hover:text-brand-green transition-colors mb-2 line-clamp-2 min-h-[40px]">
        {name}
      </Link>

      {/* Price */}
      <div className="mt-auto pt-2 flex items-baseline gap-2">
        <span className="text-lg font-black text-brand-green">₹{price.toLocaleString()}</span>
        {originalPrice && (
          <span className="text-xs text-text-secondary line-through italic">₹{originalPrice.toLocaleString()}</span>
        )}
      </div>

      {/* Add to Cart Button */}
      <button 
        onClick={handleAddToCart}
        className="mt-4 w-full bg-brand-green text-white py-2 rounded font-bold text-sm flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ShoppingCart size={16} />
        Add to Cart
      </button>
    </div>
  );
}
