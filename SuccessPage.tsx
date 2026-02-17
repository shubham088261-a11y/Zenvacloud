import React from 'react';
// Fix: Import from 'react-router' instead of 'react-router-dom'
import { useParams, Link } from 'react-router';
import { Order } from '../types';
import { CheckCircle, Home, Package, Copy, Smartphone } from 'lucide-react';
import { useToast } from '../App';

interface Props {
  orders: Order[];
}

const SuccessPage: React.FC<Props> = ({ orders }) => {
  const { orderId } = useParams();
  const order = orders.find(o => o.id === orderId);
  const { addToast } = useToast();

  if (!order) return <div className="text-center py-24 font-black">Order tracking error. Please contact support.</div>;

  const copyId = () => {
    navigator.clipboard.writeText(order.id);
    addToast("Order ID copied!", "info");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 md:py-24 text-center fade-in">
      <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-indigo-50 relative overflow-hidden ring-8 ring-indigo-50/20">
        <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600"></div>
        
        <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-10 text-emerald-600 shadow-xl shadow-emerald-50">
          <CheckCircle className="w-12 h-12" />
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tighter">Success!</h1>
        <p className="text-gray-500 font-bold mb-10 text-lg">Your order #{order.id} is confirmed.</p>

        <div className="bg-indigo-600 rounded-[2rem] p-8 mb-10 text-white shadow-xl relative overflow-hidden">
          <Smartphone className="absolute -bottom-6 -right-6 w-32 h-32 text-white/10 opacity-20 rotate-12" />
          <p className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] mb-2 relative z-10">Live Tracking Enabled</p>
          <p className="text-sm font-bold leading-relaxed relative z-10">
            You can now track your parcel live using your mobile number: <br />
            <span className="text-2xl font-black mt-2 block tracking-widest">{order.phoneNumber}</span>
          </p>
        </div>

        <div className="bg-gray-50 rounded-[2.5rem] p-8 mb-12 text-left space-y-4 border border-gray-100">
           <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-black uppercase tracking-widest text-[9px]">Reference ID</span>
            <div className="flex items-center space-x-2">
               <span className="font-black text-gray-900">{order.id}</span>
               <button onClick={copyId} className="p-1.5 bg-white text-indigo-600 rounded-lg shadow-sm active:scale-90"><Copy size={14} /></button>
            </div>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-black uppercase tracking-widest text-[9px]">Payment Mode</span>
            <span className="font-black text-gray-900">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            <span className="text-gray-400 font-black uppercase tracking-widest text-[9px]">Amount Paid</span>
            <span className="text-3xl font-black text-indigo-600 tracking-tighter">₹{order.totalAmount.toLocaleString()}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/" className="flex items-center justify-center space-x-3 bg-gray-100 text-gray-900 py-5 rounded-2xl font-black hover:bg-gray-200 transition-all active:scale-95">
            <Home className="w-5 h-5" />
            <span>Storefront</span>
          </Link>
          <Link to="/track-order" className="flex items-center justify-center space-x-3 bg-indigo-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
            <Package className="w-5 h-5" />
            <span>Track Parcel</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;