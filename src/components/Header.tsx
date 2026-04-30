"use client";

import React from 'react';
import { Search, ShoppingCart, User, Globe, Menu } from 'lucide-react';
import Link from 'next/link';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-header-top py-1 text-center text-xs text-text-secondary">
        <p>Free Shipping on Orders Over ₹5,000! <Link href="#" className="text-brand-green font-semibold underline ml-1">Details</Link></p>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4 max-w-[1440px]">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <div className="flex items-center gap-2">
            <Image 
              src="/logo.webp" 
              alt="Purified Health Logo" 
              width={160} 
              height={40} 
              className="h-10 w-auto object-contain"
              priority
            />
          </div>
        </Link>

        {/* Search Bar */}
        <div className="flex-grow max-w-2xl relative group">
          <div className="flex w-full">
            <input 
              type="text" 
              placeholder="Search 30,000+ products" 
              className="w-full px-4 py-2 border-2 border-r-0 border-gray-200 rounded-l-md focus:outline-none focus:border-brand-green transition-colors"
            />
            <button className="bg-brand-green text-white px-6 py-2 rounded-r-md hover:bg-opacity-90 transition-opacity">
              <Search size={20} />
            </button>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-6 text-text-main font-medium text-sm whitespace-nowrap">
          <button 
            onClick={() => alert("Language & Currency settings coming soon")}
            className="flex items-center gap-1 hover:text-brand-green transition-colors cursor-pointer"
          >
            <Globe size={18} />
            <span>EN / ₹</span>
          </button>
          <button 
            onClick={() => alert("Sign In feature coming soon")}
            className="flex items-center gap-1 hover:text-brand-green transition-colors cursor-pointer"
          >
            <User size={18} />
            <span>Sign In</span>
          </button>
          <Link href="/cart" className="flex items-center gap-1 hover:text-brand-green transition-colors relative">
            <div className="relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-orange text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
