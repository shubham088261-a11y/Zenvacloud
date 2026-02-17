
import React, { useState, useMemo } from 'react';
import { Order, OrderStatus } from '../types';
import { Search, Package, Truck, CheckCircle, AlertCircle, ArrowRight, Phone, ChevronRight, XCircle } from 'lucide-react';
import { useToast } from '../App';

interface Props {
  orders: Order[];
  onUpdateStatus: (id: string, s: OrderStatus) => void;
}

const OrderTrackingPage: React.FC<Props> = ({ orders, onUpdateStatus }) => {
  const [phoneInput, setPhoneInput] = useState('');
  const [searchedPhone, setSearchedPhone] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const { addToast } = useToast();

  // Re-calculate the found orders whenever the global orders list or the searched phone number changes
  const foundOrders = useMemo(() => {
    if (!searchedPhone) return [];
    const results = orders.filter(o => o.phoneNumber === searchedPhone);
    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, searchedPhone]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneInput.trim();
    if (!cleanPhone || cleanPhone.length !== 10) {
      addToast("Please enter a valid 10-digit mobile number.", "error");
      return;
    }
    
    setSearchedPhone(cleanPhone);
    setHasSearched(true);
    
    const results = orders.filter(o => o.phoneNumber === cleanPhone);
    if (results.length === 0) {
      addToast("No orders found for this mobile number.", "error");
      setSelectedOrderId(null);
    } else {
      addToast(`${results.length} order(s) found.`, "success");
      // Auto-select the most recent order if none selected or if previous selection is invalid for this phone
      if (!selectedOrderId || !results.some(o => o.id === selectedOrderId)) {
        setSelectedOrderId(results[0].id);
      }
    }
  };

  const handleCancel = (id: string) => {
    if (window.confirm("Are you sure you want to cancel this order? This action cannot be undone.")) {
      onUpdateStatus(id, OrderStatus.CANCELLED);
    }
  };

  const activeOrder = foundOrders.find(o => o.id === selectedOrderId);

  const getStatusIndex = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 0;
      case OrderStatus.SHIPPED: return 1;
      case OrderStatus.DELIVERED: return 2;
      default: return 0;
    }
  };

  const steps = [
    { label: 'Confirmed', icon: Package, color: 'bg-amber-500' },
    { label: 'Shipped', icon: Truck, color: 'bg-indigo-500' },
    { label: 'Delivered', icon: CheckCircle, color: 'bg-emerald-500' }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-24 fade-in">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tighter">Track Your Delivery</h1>
        <p className="text-gray-500 font-bold max-w-lg mx-auto leading-relaxed">Enter the 10-digit mobile number used during checkout to track all your recent orders live.</p>
      </div>

      <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 ring-8 ring-indigo-50/20 mb-12">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-indigo-400 w-5 h-5" />
            <input 
              type="tel" 
              pattern="[0-9]{10}"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="Enter 10-digit Mobile Number"
              className="w-full pl-14 pr-6 py-5 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-black text-gray-900"
              required
            />
          </div>
          <button type="submit" className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center space-x-2">
            <span>Track Orders</span>
            <Search size={20} />
          </button>
        </form>
      </div>

      {hasSearched && foundOrders.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Order List / History Column */}
          <div className="lg:col-span-1 space-y-4">
             <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4 px-2">Order History</h3>
             <div className="space-y-4">
               {foundOrders.map(order => (
                 <button 
                   key={order.id} 
                   onClick={() => setSelectedOrderId(order.id)}
                   className={`w-full text-left p-5 rounded-[1.5rem] border transition-all flex justify-between items-center group ${selectedOrderId === order.id ? 'bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-white border-gray-100 hover:border-indigo-200 shadow-sm'}`}
                 >
                   <div className="min-w-0">
                      <p className={`text-[10px] font-black uppercase tracking-wider mb-1 ${selectedOrderId === order.id ? 'text-white/60' : 'text-gray-400'}`}>
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </p>
                      <p className={`font-black truncate ${selectedOrderId === order.id ? 'text-white' : 'text-gray-900'}`}>{order.id}</p>
                      <p className={`text-[10px] font-bold mt-1 ${selectedOrderId === order.id ? 'text-indigo-100' : (order.status === OrderStatus.CANCELLED ? 'text-red-500' : 'text-indigo-500')}`}>
                        {order.status} • ₹{order.totalAmount.toLocaleString()}
                      </p>
                   </div>
                   <ChevronRight className={`transition-transform group-hover:translate-x-1 ${selectedOrderId === order.id ? 'text-white' : 'text-gray-300'}`} />
                 </button>
               ))}
             </div>
          </div>

          {/* Active Order Details Column */}
          <div className="lg:col-span-2 space-y-8 animate-scale-in" key={selectedOrderId}>
            {activeOrder && (
              <>
                {/* Status Tracker */}
                <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden">
                  {activeOrder.status === OrderStatus.CANCELLED && (
                    <div className="absolute inset-0 bg-red-50/95 backdrop-blur-[2px] z-[20] flex flex-col items-center justify-center p-6 text-center">
                       <XCircle className="w-16 h-16 text-red-500 mb-4" />
                       <h3 className="text-2xl font-black text-red-900">Order Cancelled</h3>
                       <p className="text-red-500 font-bold max-w-xs mt-2">This transaction has been terminated. Please contact support for any queries.</p>
                    </div>
                  )}

                  <div className="flex justify-between items-center mb-10">
                     <div>
                        <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-1">Live Tracking</p>
                        <h2 className="text-2xl font-black text-gray-900">{activeOrder.status}</h2>
                     </div>
                     <div className="bg-gray-50 px-4 py-2 rounded-xl text-xs font-black text-gray-400 border border-gray-100 font-mono">
                        {activeOrder.id}
                     </div>
                  </div>

                  {activeOrder.status !== OrderStatus.CANCELLED && (
                    <div className="relative flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0 mt-4">
                      <div className="hidden md:block absolute top-8 left-0 w-full h-1 bg-gray-100 z-0">
                        <div 
                          className="h-full bg-indigo-500 transition-all duration-1000" 
                          style={{ width: `${(getStatusIndex(activeOrder.status) / 2) * 100}%` }}
                        ></div>
                      </div>

                      {steps.map((step, index) => {
                        const Icon = step.icon;
                        const active = getStatusIndex(activeOrder.status) >= index;
                        return (
                          <div key={index} className="relative z-10 flex flex-col items-center">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${active ? `${step.color} text-white shadow-xl scale-110` : 'bg-gray-50 text-gray-300 border border-gray-100'}`}>
                              <Icon size={24} />
                            </div>
                            <p className={`mt-4 font-black text-[10px] uppercase tracking-widest ${active ? 'text-gray-900' : 'text-gray-300'}`}>{step.label}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Cancel Button - Only for Pending Orders */}
                {activeOrder.status === OrderStatus.PENDING && (
                  <div className="bg-red-50 p-6 rounded-[2rem] border border-red-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                      <h4 className="font-black text-red-900 text-sm">Changed your mind?</h4>
                      <p className="text-xs text-red-500 font-bold">You can cancel your order while it's still in the "Pending" state.</p>
                    </div>
                    <button 
                      onClick={() => handleCancel(activeOrder.id)}
                      className="bg-white text-red-500 border border-red-200 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-sm active:scale-95 flex items-center gap-2 shrink-0"
                    >
                      <XCircle size={14} />
                      <span>Cancel Order</span>
                    </button>
                  </div>
                )}

                {/* Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                      <h3 className="font-black text-gray-900 mb-6 flex items-center text-sm uppercase tracking-widest"><Package className="mr-3 text-indigo-500 w-4 h-4" /> Parcel Items</h3>
                      <div className="space-y-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                        {activeOrder.items.map(item => (
                          <div key={item.id} className="flex items-center gap-3 bg-gray-50/50 p-2 rounded-xl border border-gray-50">
                             {/* Fix: Changed item.image to item.images[0] */}
                             <img src={item.images[0]} className="w-10 h-10 rounded-lg object-cover" />
                             <div className="flex-grow min-w-0">
                                <p className="font-black text-xs text-gray-900 truncate">{item.name}</p>
                                <p className="text-[10px] text-gray-400 font-bold">Qty: {item.quantity}</p>
                             </div>
                          </div>
                        ))}
                      </div>
                   </div>
                   <div className="bg-gray-900 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
                      <Truck className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 opacity-10" />
                      <h3 className="font-black mb-6 flex items-center text-sm uppercase tracking-widest text-indigo-400">Recipient Hub</h3>
                      <div className="space-y-5">
                        <div>
                          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Customer Name</p>
                          <p className="font-black text-sm">{activeOrder.customerName}</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Shipping Destination</p>
                          <p className="font-bold text-xs leading-relaxed text-gray-300">{activeOrder.address}</p>
                        </div>
                        <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                           <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Grand Total</p>
                           <p className="text-xl font-black text-indigo-400">₹{activeOrder.totalAmount.toLocaleString()}</p>
                        </div>
                      </div>
                   </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {hasSearched && foundOrders.length === 0 && (
        <div className="text-center py-20 bg-red-50 rounded-[3rem] border-4 border-dashed border-red-100 animate-shake">
          <AlertCircle className="mx-auto h-16 w-16 text-red-200 mb-6" />
          <h3 className="text-2xl font-black text-red-900 mb-2 tracking-tighter">No History Found</h3>
          <p className="text-red-400 font-bold max-w-xs mx-auto">We couldn't find any orders associated with this mobile number. Please verify your number.</p>
        </div>
      )}

      {!hasSearched && (
        <div className="bg-indigo-50/30 p-10 rounded-[3rem] border border-indigo-100 flex flex-col items-center text-center">
           <div className="bg-white p-4 rounded-2xl shadow-sm mb-6">
              <Phone className="w-8 h-8 text-indigo-500" />
           </div>
           <h3 className="text-xl font-black text-gray-900 mb-2">Track via Mobile</h3>
           <p className="text-gray-500 font-bold text-sm max-w-sm">Use the same mobile number you entered during checkout to see the status of all your orders in one place.</p>
        </div>
      )}
    </div>
  );
};

export default OrderTrackingPage;
