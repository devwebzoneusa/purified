"use client";

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Trash2, Plus, Minus, ChevronRight, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 max-w-[1440px] py-20 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
            <ShoppingBag size={48} />
          </div>
        </div>
        <h1 className="text-3xl font-black text-text-main mb-4">Your cart is empty</h1>
        <p className="text-text-secondary mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link href="/" className="bg-brand-green text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-opacity-90 transition-opacity inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-[1440px] py-8 lg:py-12">
      <h1 className="text-3xl font-black text-text-main mb-8">Shopping Cart ({cartCount})</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div className="lg:w-2/3 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-xl p-4 flex gap-6 shadow-sm">
              {/* Image Placeholder */}
              <div className="w-24 h-24 bg-gray-50 rounded-md flex-shrink-0 flex items-center justify-center text-[10px] text-gray-300 font-bold uppercase text-center p-2">
                Item Image
              </div>

              {/* Info */}
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <Link href={`/p/${item.id}`} className="font-bold text-text-main hover:text-brand-green transition-colors line-clamp-1">{item.name}</Link>
                  <p className="text-xs text-text-secondary mt-1">In Stock</p>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 hover:bg-gray-50 text-text-main transition-colors border-r border-gray-200"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 py-1 text-sm font-bold text-text-main min-w-[40px] text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 hover:bg-gray-50 text-text-main transition-colors border-l border-gray-200"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1 text-xs font-medium"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-black text-brand-green text-lg">₹{(item.price * item.quantity).toLocaleString()}</p>
                    <p className="text-[10px] text-text-secondary">₹{item.price.toLocaleString()} each</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md sticky top-32">
            <h2 className="text-xl font-black text-text-main mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Subtotal ({cartCount} items)</span>
                <span className="font-bold text-text-main">₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Shipping</span>
                <span className="text-brand-green font-bold uppercase text-xs">Free</span>
              </div>
              <div className="flex justify-between text-sm border-t border-gray-100 pt-4">
                <span className="text-lg font-black text-text-main">Total</span>
                <span className="text-lg font-black text-brand-green">₹{cartTotal.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={() => alert("Checkout flow coming soon")}
              className="w-full bg-brand-green text-white py-4 rounded-full font-black text-lg hover:bg-opacity-90 transition-opacity shadow-lg shadow-brand-green/20 flex items-center justify-center gap-2 mb-4"
            >
              Proceed to Checkout
              <ChevronRight size={20} />
            </button>
            
            <p className="text-[10px] text-text-secondary text-center">
              By placing your order, you agree to our Terms & Conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
