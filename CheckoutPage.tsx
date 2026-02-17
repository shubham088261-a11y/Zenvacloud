import React, { useState, useMemo } from 'react';
// Fix: Import from 'react-router' instead of 'react-router-dom'
import { useNavigate } from 'react-router';
import { CartItem, PaymentMethod, Order, Coupon, SiteConfig } from '../types';
import { Wallet, MapPin, Phone, User, CheckCircle2, QrCode, ShieldCheck, Ticket, Percent, AlertCircle, X, Hash } from 'lucide-react';

interface Props {
  cart: CartItem[];
  coupons: Coupon[];
  config: SiteConfig;
  onComplete: () => void;
  createOrder: (data: any) => Order;
}

const CheckoutPage: React.FC<Props> = ({ cart, coupons, config, onComplete, createOrder }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: PaymentMethod.COD,
    utr: ''
  });

  const subtotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);
  const isFreeShipping = subtotal >= config.shipping.freeThreshold;
  const shipping = isFreeShipping ? 0 : config.shipping.baseFee;

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountType === 'PERCENT') {
      return (subtotal * appliedCoupon.value) / 100;
    }
    return appliedCoupon.value;
  }, [appliedCoupon, subtotal]);

  const total = subtotal + shipping - discountAmount;

  const applyCoupon = () => {
    setCouponError('');
    const coupon = coupons.find(c => c.code.toUpperCase() === couponInput.toUpperCase());
    if (!coupon) {
      setCouponError('Invalid code.');
      return;
    }
    if (subtotal < coupon.minOrderAmount) {
      setCouponError(`Min order ₹${coupon.minOrderAmount} needed.`);
      return;
    }
    setAppliedCoupon(coupon);
    setCouponInput('');
  };

  const upiUrl = useMemo(() => `upi://pay?pa=${encodeURIComponent(config.payment.upiId)}&pn=${encodeURIComponent(config.payment.merchantName)}&am=${total}&cu=INR&tn=Order_Payment`, [total, config.payment]);
  const qrCodeUrl = useMemo(() => `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(upiUrl)}&margin=10&bgcolor=ffffff&color=4f46e5`, [upiUrl]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (formData.paymentMethod === PaymentMethod.UPI && !formData.utr) {
      alert('Transaction ID (UTR) is mandatory for UPI.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const order = createOrder({
        customerName: formData.name,
        phoneNumber: formData.phone,
        address: formData.address,
        items: cart,
        totalAmount: total,
        discountAmount: discountAmount,
        shippingFee: shipping,
        couponCode: appliedCoupon?.code,
        paymentMethod: formData.paymentMethod,
        utr: formData.utr
      });
      setLoading(false);
      onComplete();
      navigate(`/success/${order.id}`);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-24 fade-in overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
        
        <div className="w-full lg:flex-grow space-y-12 order-2 lg:order-1">
          <header className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-2 tracking-tighter">Secure Checkout</h1>
            <p className="text-gray-400 font-bold text-sm md:text-base tracking-widest uppercase">Express Fulfillment Across India</p>
          </header>

          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-10">
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100 ring-8 ring-indigo-50/20">
              <h2 className="text-2xl font-black mb-10 flex items-center text-indigo-600 tracking-tight">
                <MapPin className="w-8 h-8 mr-4" />1. Delivery Portal
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Recipient Name</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Full Name" className="w-full px-6 py-5 rounded-[1.5rem] bg-gray-50/50 border border-gray-100 outline-none focus:ring-4 focus:ring-indigo-500/10 font-black text-gray-900" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">WhatsApp Mobile</label>
                  <input required type="tel" pattern="[0-9]{10}" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="10-digit number" className="w-full px-6 py-5 rounded-[1.5rem] bg-gray-50/50 border border-gray-100 outline-none focus:ring-4 focus:ring-indigo-500/10 font-black text-gray-900" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Complete Address & Pin</label>
                  <textarea required rows={4} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} placeholder="House no, Area, City, Pincode" className="w-full px-6 py-5 rounded-[1.5rem] bg-gray-50/50 border border-gray-100 outline-none focus:ring-4 focus:ring-indigo-500/10 font-bold text-gray-900 resize-none"></textarea>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100 ring-8 ring-indigo-50/20">
              <h2 className="text-2xl font-black mb-10 flex items-center text-indigo-600 tracking-tight">
                <Wallet className="w-8 h-8 mr-4" />2. Payment Gateway
              </h2>
              
              <div className="space-y-6">
                {formData.paymentMethod === PaymentMethod.UPI && (
                  <div className="bg-indigo-600 rounded-[2.5rem] p-10 mb-10 text-white animate-scale-in shadow-2xl shadow-indigo-200">
                    <div className="flex flex-col md:flex-row items-center gap-10">
                       <div className="bg-white p-4 rounded-[2rem] shadow-2xl ring-[1.5rem] ring-white/10 shrink-0">
                         <img src={qrCodeUrl} alt="UPI QR" className="w-48 h-48 mix-blend-multiply" />
                       </div>
                       <div className="space-y-6 w-full">
                          <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                             <p className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] mb-1">Store VPA</p>
                             <p className="font-mono text-xl font-black">{config.payment.upiId}</p>
                          </div>
                          <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                             <p className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] mb-1">Payable Amount</p>
                             <p className="text-4xl font-black tracking-tighter">₹{total.toLocaleString()}</p>
                          </div>
                          <div className="relative">
                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
                            <input 
                              type="text" 
                              required 
                              value={formData.utr} 
                              onChange={e => setFormData({...formData, utr: e.target.value})} 
                              placeholder="Paste 12-digit UTR No. here" 
                              className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/10 border border-white/20 outline-none focus:ring-4 focus:ring-white/20 font-black text-white uppercase tracking-[0.2em] placeholder:text-white/30"
                            />
                          </div>
                       </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {config.payment.enableCod && (
                    <label className={`flex items-center p-8 rounded-[2rem] border-4 cursor-pointer transition-all ${formData.paymentMethod === PaymentMethod.COD ? 'border-indigo-600 bg-indigo-50' : 'border-gray-50 bg-gray-50/50 hover:bg-gray-100'}`}>
                      <input type="radio" className="hidden" name="payment" checked={formData.paymentMethod === PaymentMethod.COD} onChange={() => setFormData({...formData, paymentMethod: PaymentMethod.COD, utr: ''})} />
                      <div className={`w-8 h-8 rounded-full border-4 mr-4 flex items-center justify-center ${formData.paymentMethod === PaymentMethod.COD ? 'border-indigo-600' : 'border-slate-300'}`}>
                        {formData.paymentMethod === PaymentMethod.COD && <div className="w-4 h-4 bg-indigo-600 rounded-full"></div>}
                      </div>
                      <div>
                         <span className="font-black text-gray-900 block text-lg">Cash on Delivery</span>
                         <span className="text-[10px] font-bold text-slate-400 uppercase">Pay at your doorstep</span>
                      </div>
                    </label>
                  )}
                  {config.payment.enableUpi && (
                    <label className={`flex items-center p-8 rounded-[2rem] border-4 cursor-pointer transition-all ${formData.paymentMethod === PaymentMethod.UPI ? 'border-indigo-600 bg-indigo-50' : 'border-gray-50 bg-gray-50/50 hover:bg-gray-100'}`}>
                      <input type="radio" className="hidden" name="payment" checked={formData.paymentMethod === PaymentMethod.UPI} onChange={() => setFormData({...formData, paymentMethod: PaymentMethod.UPI})} />
                      <div className={`w-8 h-8 rounded-full border-4 mr-4 flex items-center justify-center ${formData.paymentMethod === PaymentMethod.UPI ? 'border-indigo-600' : 'border-slate-300'}`}>
                        {formData.paymentMethod === PaymentMethod.UPI && <div className="w-4 h-4 bg-indigo-600 rounded-full"></div>}
                      </div>
                      <div>
                         <span className="font-black text-gray-900 block text-lg">Instant UPI Pay</span>
                         <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Fast & Secured</span>
                      </div>
                    </label>
                  )}
                </div>
              </div>
            </div>
            
            <button type="submit" disabled={loading} className={`w-full py-6 rounded-[2rem] font-black text-2xl shadow-2xl transition-all flex items-center justify-center space-x-4 ${loading ? 'bg-slate-400' : 'bg-slate-900 text-white hover:bg-indigo-600 active:scale-95 shadow-indigo-100'}`}>
              {loading ? <div className="animate-spin rounded-full h-8 w-8 border-4 border-white/30 border-t-white"></div> : <><CheckCircle2 className="w-8 h-8" /><span>Confirm Order ₹{total.toLocaleString()}</span></>}
            </button>
          </form>
        </div>

        <aside className="w-full lg:w-[450px] shrink-0 space-y-8 order-1 lg:order-2">
          <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 ring-8 ring-indigo-50/10">
            <h3 className="text-xl font-black mb-6 flex items-center text-gray-900 tracking-tight"><Ticket className="mr-3 text-indigo-600 w-6 h-6" /> Promo Code</h3>
            <div className="flex gap-3">
              <input type="text" value={couponInput} onChange={e => setCouponInput(e.target.value)} placeholder="ENTER CODE" className="flex-grow bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-indigo-100 font-black text-sm uppercase tracking-widest" />
              <button onClick={applyCoupon} className="bg-indigo-600 text-white px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 active:scale-95 transition-all">Apply</button>
            </div>
            {couponError && <p className="text-red-500 text-[10px] font-black mt-3 px-2 animate-shake flex items-center gap-2"><AlertCircle size={14}/> {couponError}</p>}
            {appliedCoupon && <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between"><div className="flex items-center"><Percent className="w-4 h-4 text-emerald-600 mr-2" /><span className="text-xs font-black text-emerald-800 uppercase">{appliedCoupon.code} Active</span></div><button onClick={() => setAppliedCoupon(null)} className="text-emerald-800 p-2 hover:bg-emerald-100 rounded-xl"><X size={16} /></button></div>}
          </div>

          <div className="bg-slate-900 text-white rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden ring-[1rem] ring-slate-900/5">
            <h2 className="text-2xl font-black mb-10 border-b border-white/5 pb-6 flex justify-between items-center tracking-tight">
               Summary
              <ShieldCheck className="w-8 h-8 text-indigo-500" />
            </h2>
            <div className="space-y-6 mb-10">
              {cart.map(item => (
                <div key={item.id + (item.selectedSize || '') + (item.selectedColor || '')} className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 font-bold truncate pr-6">{item.name} <span className="text-indigo-400 ml-2">x{item.quantity}</span></span>
                  <span className="font-black shrink-0">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm border-t border-white/5 pt-6">
                <span className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Bag Subtotal</span>
                <span className="font-black">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Logistics Fee</span>
                <span className="font-black text-indigo-400">{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm text-emerald-400 font-black">
                  <span className="uppercase tracking-widest text-[10px]">Discount Savings</span>
                  <span>-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="pt-8 flex justify-between items-end">
                <span className="text-slate-500 font-black text-[11px] uppercase tracking-[0.3em]">Payable</span>
                <span className="text-5xl font-black text-indigo-400 tracking-tighter">₹{total.toLocaleString()}</span>
              </div>
            </div>
            <div className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em] text-center border-t border-white/5 pt-6">
               Secure Payment Portal
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;