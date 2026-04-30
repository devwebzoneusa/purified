"use client";

import React from 'react';
import { ChevronDown, Star } from 'lucide-react';

const filterGroups = [
  { 
    title: "Category", 
    items: ["Vitamins", "Supplements", "Minerals", "Herbs", "Homeopathy"],
    type: "list" 
  },
  { 
    title: "Brand", 
    items: ["Now Foods", "California Gold Nutrition", "Solgar", "Doctor's Best"],
    type: "checkbox" 
  },
  { 
    title: "Price", 
    type: "range" 
  },
  { 
    title: "Rating", 
    items: [5, 4, 3, 2, 1],
    type: "rating" 
  }
];

export default function FilterSidebar() {
  return (
    <aside className="w-[280px] hidden lg:block pr-6 border-r border-gray-100 h-fit sticky top-32">
      <h2 className="font-black text-lg text-text-main mb-6 uppercase tracking-tight">Filter By</h2>
      
      <div className="space-y-8">
        {filterGroups.map((group) => (
          <div key={group.title} className="border-b border-gray-100 pb-6">
            <div className="flex items-center justify-between mb-4 cursor-pointer group">
              <h3 className="font-bold text-sm text-text-main group-hover:text-brand-green transition-colors">{group.title}</h3>
              <ChevronDown size={16} className="text-gray-400" />
            </div>

            {group.type === "list" && (
              <ul className="space-y-2">
                {group.items?.map((item) => (
                  <li key={item.toString()} className="text-sm text-text-secondary hover:text-brand-green cursor-pointer transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {group.type === "checkbox" && (
              <div className="space-y-2">
                {group.items?.map((item) => (
                  <label key={item.toString()} className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-main cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 text-brand-green focus:ring-brand-green w-4 h-4" />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            )}

            {group.type === "range" && (
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="w-full border border-gray-200 rounded px-2 py-1 text-xs focus:border-brand-green outline-none" />
                <span className="text-gray-400">-</span>
                <input type="number" placeholder="Max" className="w-full border border-gray-200 rounded px-2 py-1 text-xs focus:border-brand-green outline-none" />
                <button 
                  onClick={() => alert("Price filtering coming soon")}
                  className="bg-gray-100 px-3 py-1 rounded text-xs font-bold text-text-main hover:bg-gray-200 uppercase"
                >
                  Go
                </button>
              </div>
            )}

            {group.type === "rating" && (
              <div className="space-y-2">
                {group.items?.map((rating) => (
                  <label key={rating.toString()} className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-main cursor-pointer group">
                    <input type="checkbox" className="rounded border-gray-300 text-brand-green focus:ring-brand-green w-4 h-4" />
                    <div className="flex items-center text-brand-orange">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < Number(rating) ? "currentColor" : "none"} className={i < Number(rating) ? "" : "text-gray-200"} />
                      ))}
                    </div>
                    <span className="text-xs">& Up</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
