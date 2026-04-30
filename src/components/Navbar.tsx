"use client";

import React from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import Link from 'next/link';

const categories = [
  "Supplements",
  "Herbs",
  "Bath",
  "Beauty",
  "Grocery",
  "Baby",
  "Pets"
];

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 shadow-sm overflow-x-auto scrollbar-hide">
      <div className="container mx-auto px-4 py-1 flex items-center justify-between gap-8 max-w-[1440px]">
        <div className="flex items-center gap-6">
          {/* Shop All Dropdown */}
          <button 
            onClick={() => alert("Category menu coming soon")}
            className="flex items-center gap-2 font-bold text-sm py-2 hover:text-brand-green transition-colors cursor-pointer group whitespace-nowrap"
          >
            <Menu size={18} />
            <span>Shop</span>
            <ChevronDown size={14} className="text-gray-400 group-hover:text-brand-green" />
          </button>

          {/* Categories */}
          <ul className="flex items-center gap-6">
            {categories.map((cat) => (
              <li key={cat}>
                <Link 
                  href={`/c/${cat.toLowerCase()}`} 
                  className="text-sm font-medium text-text-secondary hover:text-brand-green transition-colors whitespace-nowrap py-2 inline-block"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side Links */}
        <div className="flex items-center gap-6 text-sm font-semibold">
          <Link href="#" className="text-text-main hover:text-brand-green transition-colors whitespace-nowrap">Brands</Link>
          <Link href="#" className="text-text-main hover:text-brand-green transition-colors whitespace-nowrap">Help</Link>
          <Link href="#" className="text-brand-orange hover:opacity-80 transition-opacity whitespace-nowrap">Deals</Link>
        </div>
      </div>
    </nav>
  );
}
