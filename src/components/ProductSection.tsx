"use client";

import React from 'react';
import ProductCard from './ProductCard';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: any[];
}

export default function ProductSection({ title, subtitle, products }: ProductSectionProps) {
  return (
    <section className="w-full py-8">
      <div className="container mx-auto px-4 max-w-[1440px]">
        {/* Header */}
        <div className="flex items-end justify-between mb-6 border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-2xl font-black text-text-main">{title}</h2>
            {subtitle && <p className="text-sm text-text-secondary mt-1">{subtitle}</p>}
          </div>
          <Link 
            href="#" 
            onClick={(e) => { e.preventDefault(); alert("All products view coming soon"); }}
            className="flex items-center text-sm font-bold text-brand-green hover:underline"
          >
            View All <ChevronRight size={16} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
