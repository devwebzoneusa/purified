"use client";

import React from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="w-full bg-[#f4f7f0] py-8 lg:py-12">
      <div className="container mx-auto px-4 max-w-[1440px]">
        <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col lg:flex-row items-center min-h-[300px] lg:min-h-[400px]">
          {/* Text Content */}
          <div className="p-8 lg:p-12 lg:w-1/2">
            <span className="text-brand-orange font-bold text-sm tracking-wider uppercase mb-2 block">Limited Time Offer</span>
            <h1 className="text-3xl lg:text-5xl font-black text-text-main mb-4 leading-tight">
              Extra 20% OFF <br /> 
              <span className="text-brand-green">Immune Support</span>
            </h1>
            <p className="text-text-secondary text-lg mb-8 max-w-md">
              Stock up on Vitamin C, Zinc, and more from top-rated brands. Your wellness journey starts here.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/c/supplements" 
                className="bg-brand-green text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-opacity-90 transition-opacity shadow-lg shadow-brand-green/20"
              >
                Shop Now
              </Link>
              <button 
                onClick={() => alert("Learn more about immune support coming soon")}
                className="border-2 border-brand-green text-brand-green px-8 py-3 rounded-full font-bold text-lg hover:bg-brand-green hover:text-white transition-all"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="w-full lg:w-1/2 h-[300px] lg:h-full bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full -mr-20 -mt-20"></div>
             <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-orange/5 rounded-full -ml-10 -mb-10"></div>
             
             {/* Mock Product Visual */}
             <div className="relative z-10 flex gap-4">
                <div className="w-32 h-48 bg-white rounded-lg shadow-xl flex items-center justify-center border border-gray-100 rotate-[-5deg]">
                   <div className="text-brand-green font-bold text-center p-2">
                      <div className="text-2xl">VIT C</div>
                      <div className="text-[10px]">1000mg</div>
                   </div>
                </div>
                <div className="w-32 h-48 bg-white rounded-lg shadow-xl flex items-center justify-center border border-gray-100 rotate-[5deg] mt-8">
                   <div className="text-brand-orange font-bold text-center p-2">
                      <div className="text-2xl">ZINC</div>
                      <div className="text-[10px]">50mg</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
