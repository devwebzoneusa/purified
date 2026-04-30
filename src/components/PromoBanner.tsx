"use client";

import React from 'react';
import Link from 'next/link';

export default function PromoBanner() {
  return (
    <section className="w-full py-4">
      <div className="container mx-auto px-4 max-w-[1440px] grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Promo 1 */}
        <Link href="/c/deals" className="bg-[#fff9e6] p-6 rounded-lg border border-[#ffeebf] flex items-center justify-between group cursor-pointer hover:shadow-md transition-shadow">
          <div>
            <h3 className="font-bold text-lg text-text-main">Daily Deals</h3>
            <p className="text-sm text-text-secondary">Up to 60% OFF</p>
          </div>
          <div className="text-brand-orange font-black text-2xl group-hover:scale-110 transition-transform">60%</div>
        </Link>

        {/* Promo 2 */}
        <Link href="/c/new" className="bg-[#f0f7ff] p-6 rounded-lg border border-[#d6eaff] flex items-center justify-between group cursor-pointer hover:shadow-md transition-shadow">
          <div>
            <h3 className="font-bold text-lg text-text-main">New Arrivals</h3>
            <p className="text-sm text-text-secondary">Check the latest</p>
          </div>
          <div className="text-blue-600 font-black text-2xl group-hover:scale-110 transition-transform">NEW</div>
        </Link>

        {/* Promo 3 */}
        <Link href="#" onClick={(e) => { e.preventDefault(); alert("Rewards program coming soon"); }} className="bg-[#f4f7f0] p-6 rounded-lg border border-[#e2ebd6] flex items-center justify-between group cursor-pointer hover:shadow-md transition-shadow">
          <div>
            <h3 className="font-bold text-lg text-text-main">Purified Health Rewards</h3>
            <p className="text-sm text-text-secondary">Earn on every order</p>
          </div>
          <div className="text-brand-green font-black text-2xl group-hover:scale-110 transition-transform">10%</div>
        </Link>
      </div>
    </section>
  );
}
