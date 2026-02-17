import React from 'react';
// Fix: Import from 'react-router' instead of 'react-router-dom'
import { Link } from 'react-router';
import { CartItem, SiteConfig } from '../types';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

interface Props {
  cart: CartItem[];
  updateQty: (id: string, delta: number) => void;
  remove: (id: string) => void;
  config: SiteConfig;
}

const CartPage: React.FC<Props> = ({ cart, updateQty, remove, config }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const isFreeShipping = subtotal >= config.shipping.freeThreshold;
  // Updated to baseFee
  const shipping = isFreeShipping ? 0 : config.shipping.baseFee;
  const total = subtotal + shipping;
  const progressToFree = Math.min((subtotal / config.shipping.freeThreshold) * 100, 100);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center fade-in">
        <div className="bg-white p-16 rounded-[3rem] shadow-sm border border-gray-100 max-w-xl mx-auto">
          <div className="bg-indigo-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-indigo-300">
             <ShoppingBag className="h-12 w-12" />
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter">Your bag is empty</h2>
          <p className="text-gray-500 mb-10 font-bold">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/products" className="inline-block bg-indigo-600 text-white px-12 py-5 rounded-[2rem] font-black hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 active:scale-95">
            Explore Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-24 fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 md:mb-20">
         <div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">Your Bag</h1>
            <p className="text-gray-400 font-bold text-sm tracking-widest uppercase mt-2">{cart.length} items ready for dispatch</p>
         </div>
         {!isFreeShipping && (
           <div className="bg-indigo-50 px-6 py-4 rounded-[1.5rem] border border-indigo-100 flex-grow max-w-sm">
              <div className="flex justify-between items-center mb-2">
                 <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2"><Truck size={12}/> Free Delivery at ₹{config.shipping.freeThreshold}</p>
                 <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">₹{(config.shipping.freeThreshold - subtotal).toLocaleString()} left</p>
              </div>
              <div className="h-2 bg-white rounded-full overflow-hidden">
                 <div className="h-full bg-indigo-600 transition-all duration-700" style={{ width: `${progressToFree}%` }}></div>
              </div>
           </div>
         )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
        <div className="lg:col-span-2 space-y-8">
          {cart.map(item => (
            <div key={item.id + (item.selectedSize || '') + (item.selectedColor || '')} className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-8 group hover:shadow-2xl hover:shadow-indigo-50 transition-all duration-700">
              <div className="w-full sm:w-44 h-44 bg-slate-50 rounded-[2rem] overflow-hidden shrink-0 ring-4 ring-slate-50">
                {/* Fix: Changed item.image to item.images[0] */}
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              
              <div className="flex-grow min-w-0 w-full">
                <div className="flex justify-between items-start mb-4">
                   <div>
                      <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">{item.category}</p>
                      <h3 className="text-xl md:text-2xl font-black text-gray-900 truncate leading-tight">{item.name}</h3>
                   </div>
                   <button onClick={() => remove(item.id)} className="text-slate-300 hover:text-red-500 p-2 transition-colors rounded-xl"><Trash2 className="w-6 h-6" /></button>
                </div>
                
                <div className="flex flex-wrap items-center justify-between gap-6 mt-8 pt-6 border-t border-slate-50">
                   <div className="flex items-center bg-slate-50 rounded-[1.5rem] p-1.5 border border-slate-100">
                      <button onClick={() => updateQty(item.id, -1)} className="p-3 text-slate-400 hover:text-indigo-600 transition-colors"><Minus className="w-4 h-4" /></button>
                      <span className="w-12 text-center font-black text-xl text-gray-900">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-3 text-slate-400 hover:text-indigo-600 transition-colors"><Plus className="w-4 h-4" /></button>
                   </div>
                   <div className="text-right">
                      <p className="text-2xl font-black text-slate-900 tracking-tight">₹{(item.price * item.quantity).toLocaleString()}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">₹{item.price.toLocaleString()} each</p>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-slate-900 text-white rounded-[3rem] p-10 md:p-12 shadow-2xl sticky top-24 ring-[1rem] ring-slate-900/5">
            <div className="flex items-center justify-between mb-10">
               <h2 className="text-2xl font-black tracking-tight">Checkout Summary</h2>
               <ShieldCheck className="text-indigo-400 w-8 h-8" />
            </div>
            
            <div className="space-y-6 mb-12">
              <div className="flex justify-between text-slate-400 font-bold">
                <span className="text-sm">Bag Subtotal</span>
                <span className="text-white">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-bold">
                <span className="text-sm">Logistics Fee</span>
                <span className="text-white">
                  {shipping === 0 ? <span className="text-emerald-400 font-black tracking-widest text-[10px] uppercase">Free Shipping</span> : `₹${shipping}`}
                </span>
              </div>
              <div className="pt-8 mt-4 border-t border-white/5 flex justify-between items-end">
                <div>
                   <p className="text-slate-500 font-black uppercase tracking-widest text-[10px] mb-1">Total Payable</p>
                   <p className="text-5xl font-black text-indigo-400 tracking-tighter">₹{total.toLocaleString()}</p>
                </div>
              </div>
            </div>
            
            <Link to="/checkout" className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-xl text-center flex items-center justify-center group shadow-2xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all active:scale-95">
              <span>Continue Order</span>
              <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-2 transition-transform" />
            </Link>

            <div className="mt-10 pt-10 border-t border-white/5 text-center">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">Secure 256-bit Payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;