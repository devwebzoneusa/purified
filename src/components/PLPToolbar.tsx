"use client";

import React from 'react';
import { LayoutGrid, List, ChevronDown } from 'lucide-react';

export default function PLPToolbar({ category }: { category: string }) {
  return (
    <div className="w-full flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-gray-100 mb-6 gap-4">
      <div className="flex items-baseline gap-2">
        <h1 className="text-xl font-black text-text-main capitalize">{category}</h1>
        <span className="text-sm text-text-secondary">342 Products</span>
      </div>

      <div className="flex items-center gap-6">
        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-secondary font-medium">Sort By:</span>
          <button 
            onClick={() => alert("Sorting feature coming soon")}
            className="flex items-center gap-1 text-sm font-bold text-text-main border border-gray-200 rounded px-3 py-1.5 hover:border-brand-green transition-colors"
          >
            Best Match
            <ChevronDown size={14} className="text-gray-400" />
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 border border-gray-200 rounded p-1">
          <button 
            onClick={() => alert("Grid view already active")}
            className="p-1 rounded bg-gray-100 text-brand-green"
          >
            <LayoutGrid size={18} />
          </button>
          <button 
            onClick={() => alert("List view coming soon")}
            className="p-1 rounded text-gray-400 hover:text-text-main transition-colors"
          >
            <List size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
