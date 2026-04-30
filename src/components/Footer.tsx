"use client";

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-header-top border-t border-gray-200 pt-12 pb-8 mt-12">
      <div className="container mx-auto px-4 max-w-[1440px]">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Column 1 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-text-main">Customer Service</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><Link href="#" className="hover:text-brand-green">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Help Center</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Shipping Information</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Order Tracking</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-text-main">About Purified Health</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><Link href="#" className="hover:text-brand-green">About Us</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Sustainability</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Affiliate Program</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Careers</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Press</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-text-main">Shopping</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><Link href="#" className="hover:text-brand-green">Brands A-Z</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Best Sellers</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Deals</Link></li>
              <li><Link href="#" className="hover:text-brand-green">New Products</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Purified Health Blog</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-text-main">Resources</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><Link href="#" className="hover:text-brand-green">Rewards Program</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Write a Review</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Community</Link></li>
              <li><Link href="#" className="hover:text-brand-green">Autoship & Save</Link></li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-bold text-sm mb-4 text-text-main">Stay Connected</h4>
            <p className="text-xs text-text-secondary mb-4">Subscribe to our newsletter for exclusive deals and health tips.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white border border-gray-300 rounded-l px-3 py-2 text-xs flex-grow focus:outline-none focus:border-brand-green"
              />
              <button 
                onClick={() => alert("Newsletter subscription coming soon")}
                className="bg-brand-green text-white px-4 py-2 rounded-r text-xs font-bold hover:bg-opacity-90"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-text-secondary uppercase tracking-widest font-bold">
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-brand-green">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-green">Terms of Use</Link>
            <Link href="#" className="hover:text-brand-green">Accessibility</Link>
          </div>
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Purified Health Clone Demo. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
