import React, { useState, useRef } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router';
import { Product, Order, OrderStatus, SiteConfig, Coupon, PaymentMethod } from '../types';
import { 
  LayoutDashboard, Package, ShoppingCart, Plus, Edit3, Trash2, Settings, LogOut, CheckCircle, 
  Truck, ShieldCheck, ArrowLeft, Save, Globe, Mail, ShieldAlert, Hammer, X, Upload, 
  TrendingUp, Ticket, Percent, Image as ImageIcon, Video, AlertTriangle, Smartphone, CreditCard,
  Palette, Lock, User, Key, FileText, MessageCircle, MapPin, Send, Bell, Megaphone, Radio, Info, Rocket, ExternalLink, Play
} from 'lucide-react';
import { useToast } from '../App';

const MultiGalleryUpload: React.FC<{ 
  onUpload: (images: string[]) => void, 
  label: string, 
  images: string[]
}> = ({ onUpload, label, images }) => {
  const fileInput = useRef<HTMLInputElement>(null);
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload([...images, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index: number) => {
    onUpload(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">{label}</label>
      <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mb-4">
        {images.map((img, idx) => (
          <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border-2 border-slate-100 shadow-sm">
            <img src={img} className="w-full h-full object-cover" />
            <button 
              type="button"
              onClick={() => removeImage(idx)}
              className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button 
          type="button"
          onClick={() => fileInput.current?.click()}
          className="aspect-square bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-1 hover:bg-indigo-50 hover:border-indigo-200 transition-all text-slate-400 hover:text-indigo-600"
        >
          <Plus size={20} />
          <span className="text-[8px] font-black uppercase tracking-tighter">Add</span>
        </button>
      </div>
      <input type="file" ref={fileInput} className="hidden" accept="image/*" onChange={handleFile} />
    </div>
  );
};

const AdminDashboard: React.FC<any> = ({ products, orders, coupons, siteConfig, adminCreds, onUpdateAdminCreds, onUpdateProducts, onUpdateOrders, onUpdateCoupons, onUpdateConfig }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ user: '', pass: '' });
  const { addToast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.user === adminCreds.username && loginForm.pass === adminCreds.password) {
      setIsLoggedIn(true);
      addToast("Staff Identity Verified");
    } else {
      addToast("Invalid Credentials", "error");
    }
  };

  if (!isLoggedIn) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="bg-white p-12 rounded-[3rem] shadow-2xl w-full max-w-md text-center text-slate-900">
        <div className="bg-indigo-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-10 text-white shadow-xl shadow-indigo-600/30">
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-4xl font-black mb-8 tracking-tighter">Admin Portal</h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <input value={loginForm.user} onChange={e => setLoginForm({...loginForm, user: e.target.value})} className="w-full px-8 py-5 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" placeholder="Username" />
          <input type="password" value={loginForm.pass} onChange={e => setLoginForm({...loginForm, pass: e.target.value})} className="w-full px-8 py-5 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" placeholder="Password" />
          <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-xl hover:bg-indigo-600 transition-all shadow-xl">Access OS</button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F8FAFC]">
      <aside className="w-full lg:w-80 bg-slate-950 text-white lg:h-screen lg:sticky lg:top-0 p-10 flex flex-col">
        <div className="flex items-center gap-4 mb-10 pb-8 border-b border-white/5">
          <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform"><Settings size={20} /></div>
          <span className="text-2xl font-black tracking-tighter">QuickDrop <span className="text-indigo-500">OS</span></span>
        </div>
        <nav className="space-y-2 flex-grow overflow-y-auto no-scrollbar">
          <Link to="/admin" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <LayoutDashboard size={18} className="text-slate-500 group-hover:text-indigo-400" /> Dashboard
          </Link>
          <Link to="/admin/products" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <Package size={18} className="text-slate-500 group-hover:text-indigo-400" /> Catalog
          </Link>
          <Link to="/admin/orders" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <ShoppingCart size={18} className="text-slate-500 group-hover:text-indigo-400" /> Logistics
          </Link>
          <Link to="/admin/coupons" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <Ticket size={18} className="text-slate-500 group-hover:text-indigo-400" /> Discounts
          </Link>
          <Link to="/admin/appearance" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <Palette size={18} className="text-slate-500 group-hover:text-indigo-400" /> Branding
          </Link>
          <Link to="/admin/legal" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <FileText size={18} className="text-slate-500 group-hover:text-indigo-400" /> Legal
          </Link>
          <Link to="/admin/security" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <Lock size={18} className="text-slate-500 group-hover:text-indigo-400" /> Security
          </Link>
          <Link to="/admin/settings" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 font-black text-sm group transition-all">
            <Settings size={18} className="text-slate-500 group-hover:text-indigo-400" /> System
          </Link>
        </nav>
        <button onClick={() => setIsLoggedIn(false)} className="mt-6 p-4 rounded-xl bg-red-500/10 text-red-500 font-black flex items-center gap-4 border border-red-500/20 hover:bg-red-500 transition-colors hover:text-white">
          <LogOut size={18}/>Sign Out
        </button>
      </aside>
      
      <main className="flex-grow p-6 lg:p-16 overflow-y-auto h-screen text-slate-900">
        <Routes>
          <Route path="/" element={<DashboardStats orders={orders} products={products} siteConfig={siteConfig} />} />
          <Route path="/products" element={<ProductManager products={products} onUpdate={onUpdateProducts} />} />
          <Route path="/orders" element={<OrderManager orders={orders} onUpdate={onUpdateOrders} siteName={siteConfig.storeName} />} />
          <Route path="/coupons" element={<CouponManager coupons={coupons} onUpdate={onUpdateCoupons} />} />
          <Route path="/appearance" element={<AppearanceManager config={siteConfig} onUpdate={onUpdateConfig} />} />
          <Route path="/legal" element={<LegalManager config={siteConfig} onUpdate={onUpdateConfig} />} />
          <Route path="/security" element={<SecurityTerminal adminCreds={adminCreds} onUpdate={onUpdateAdminCreds} />} />
          <Route path="/settings" element={<SystemSettings config={siteConfig} onUpdate={onUpdateConfig} />} />
        </Routes>
      </main>
    </div>
  );
};

const BackLink = () => (
  <Link to="/admin" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors mb-4">
    <ArrowLeft size={14} /> Back to Dashboard
  </Link>
);

const DashboardStats = ({ orders, products, siteConfig }: any) => {
  const totalRev = orders.reduce((a: any, b: any) => a + (b.status !== 'Cancelled' ? b.totalAmount : 0), 0);
  const codCount = orders.filter((o: any) => o.paymentMethod === 'Cash on Delivery').length;
  const prepaidCount = orders.length - codCount;
  const lowStockProducts = products.filter((p: any) => p.stock < 10);

  return (
    <div className="fade-in space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <h1 className="text-5xl font-black tracking-tighter">Store Health.</h1>
        <div className="flex items-center gap-3 bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl border border-emerald-100 shadow-sm animate-pulse">
           <Rocket size={18} />
           <span className="text-xs font-black uppercase tracking-widest">Production Ready</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
          <TrendingUp className="text-indigo-600 mb-6" size={32} />
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Total Sales</p>
          <p className="text-4xl font-black mt-2">₹{totalRev.toLocaleString()}</p>
        </div>
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
          <ShoppingCart className="text-emerald-600 mb-6" size={32} />
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Total Orders</p>
          <p className="text-4xl font-black mt-2">{orders.length}</p>
        </div>
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
          <Smartphone className="text-amber-600 mb-6" size={32} />
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">COD vs Prepaid</p>
          <p className="text-2xl font-black mt-2">{codCount} / {prepaidCount}</p>
        </div>
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
          <AlertTriangle className={`${lowStockProducts.length > 0 ? 'text-red-500 animate-pulse' : 'text-slate-300'} mb-6`} size={32} />
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Stock Alerts</p>
          <p className="text-4xl font-black mt-2">{lowStockProducts.length}</p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
         <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
           <Globe size={24} className="text-indigo-400" /> Launch Checklist
         </h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0"><CheckCircle size={20}/></div>
               <div>
                 <p className="font-black text-sm">Products Online</p>
                 <p className="text-[10px] text-white/40 font-bold">{products.length} Active Listings</p>
               </div>
            </div>
            <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 flex items-center gap-4">
               <div className={`w-10 h-10 rounded-full ${siteConfig.notifications.oneSignalEnabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'} flex items-center justify-center shrink-0`}><Radio size={20}/></div>
               <div>
                 <p className="font-black text-sm">Push Notifications</p>
                 <p className="text-[10px] text-white/40 font-bold">{siteConfig.notifications.oneSignalEnabled ? "Configured" : "Pending Setup"}</p>
               </div>
            </div>
            <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0"><ShieldCheck size={20}/></div>
               <div>
                 <p className="font-black text-sm">Security Matrix</p>
                 <p className="text-[10px] text-white/40 font-bold">256-bit SSL Enabled</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const ProductManager = ({ products, onUpdate }: any) => {
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<any>({ name: '', price: 0, originalPrice: 0, images: [], description: '', category: 'General', stock: 100, isFeatured: false, videoUrl: '' });
  const { addToast } = useToast();

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const discount = Math.round((1 - formData.price/formData.originalPrice) * 100);
    const productData = { ...formData, discount };

    if (editingProduct) {
       onUpdate(products.map((p: any) => p.id === editingProduct.id ? { ...productData, id: p.id } : p));
       addToast("Product Updated Successfully");
    } else {
       onUpdate([{ ...productData, id: 'P' + Date.now(), status: 'active' }, ...products]);
       addToast("Product Published Successfully");
    }
    closeModal();
  };

  const startEdit = (p: any) => {
    setEditingProduct(p);
    setFormData(p);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({ name: '', price: 0, originalPrice: 0, images: [], description: '', category: 'General', stock: 100, isFeatured: false, videoUrl: '' });
  };

  return (
    <div className="fade-in space-y-12">
      <div className="flex justify-between items-start">
        <div>
          <BackLink />
          <h1 className="text-3xl font-black tracking-tight">Product Catalog</h1>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:-translate-y-1 transition-all mt-6 shadow-lg shadow-indigo-100">
          <Plus size={20}/> <span>Create Listing</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p: any) => (
          <div key={p.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm relative group overflow-hidden">
            <div className="h-48 rounded-[1.5rem] overflow-hidden mb-6 bg-slate-50 relative">
              <img src={p.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              {p.videoUrl && <div className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-lg"><Play size={12} fill="currentColor"/></div>}
              {p.images.length > 1 && <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-tighter shadow-sm">{p.images.length} Assets</div>}
            </div>
            <h3 className="font-black text-lg text-slate-900 truncate">{p.name}</h3>
            <div className="flex justify-between items-center mt-4">
              <p className="text-indigo-600 font-black">₹{p.price.toLocaleString()}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => startEdit(p)} className="p-3 bg-slate-50 rounded-xl hover:bg-indigo-600 hover:text-white transition-all"><Edit3 size={16}/></button>
                <button onClick={() => { if(window.confirm('Delete this product?')) onUpdate(products.filter((i: any) => i.id !== p.id)) }} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16}/></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-10 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black">{editingProduct ? 'Edit Listing' : 'New Product Terminal'}</h2>
              <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full"><X/></button>
            </div>
            <form onSubmit={handlePublish} className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Product Title</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" placeholder="e.g. Pro Wireless Pods" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Sale Price (₹)</label>
                  <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">MRP/Original (₹)</label>
                  <input type="number" required value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: Number(e.target.value)})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black text-slate-400 outline-none focus:ring-4 focus:ring-indigo-100" />
                </div>
                <div className="col-span-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Video Asset URL (Optional)</label>
                   <input value={formData.videoUrl} onChange={e => setFormData({...formData, videoUrl: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" placeholder="Paste Video Link (YouTube/MP4)" />
                </div>
                <div className="col-span-2">
                  <MultiGalleryUpload 
                    label="Media Assets (Multiple Images)" 
                    images={formData.images} 
                    onUpload={(imgs) => setFormData({...formData, images: imgs})} 
                  />
                </div>
                <div className="col-span-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Product Story</label>
                   <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold h-32 resize-none outline-none focus:ring-4 focus:ring-indigo-100"></textarea>
                </div>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-xl hover:bg-indigo-600 transition-all shadow-xl">
                {editingProduct ? 'Update Listing' : 'Push to Production'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const OrderManager = ({ orders, onUpdate, siteName }: any) => {
  const { addToast } = useToast();
  const [editingOrder, setEditingOrder] = useState<any>(null);

  const sendWhatsAppUpdate = (order: Order) => {
    const message = `Hello ${order.customerName}! 🛍️ Your order ${order.id} from ${siteName} has been ${order.status.toLowerCase()}. Tracking link: ${window.location.origin}/#/track-order`;
    window.open(`https://wa.me/${order.phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const updateStatus = (id: string, status: OrderStatus) => {
    onUpdate(orders.map((o: any) => o.id === id ? { ...o, status } : o));
    addToast(`Order ${id} marked as ${status}`);
  };

  const handleUpdateDetails = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(orders.map((o: any) => o.id === editingOrder.id ? editingOrder : o));
    addToast("Customer Profile Synchronized");
    setEditingOrder(null);
  };

  return (
    <div className="fade-in space-y-12">
      <div className="flex justify-between items-start">
        <div>
          <BackLink />
          <h1 className="text-3xl font-black tracking-tight">Logistics Terminal</h1>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm font-black text-sm text-slate-500 mt-6">
          Live Orders: {orders.length}
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[1000px]">
          <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <tr><th className="p-8">Reference</th><th className="p-8">Recipient Hub</th><th className="p-8">Net Value</th><th className="p-8">Audit / UTR</th><th className="p-8">Status</th><th className="p-8">Control</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map((o: Order) => (
              <tr key={o.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-8 font-mono text-xs font-black">{o.id}</td>
                <td className="p-8">
                  <p className="font-black text-sm">{o.customerName}</p>
                  <p className="text-[10px] text-slate-400 font-bold">{o.phoneNumber}</p>
                  <p className="text-[10px] text-slate-300 truncate max-w-[150px]">{o.address}</p>
                </td>
                <td className="p-8 font-black">₹{o.totalAmount.toLocaleString()}</td>
                <td className="p-8">
                   {o.utr ? <p className="font-mono text-[10px] bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg w-fit">{o.utr}</p> : <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">COD Portal</span>}
                </td>
                <td className="p-8">
                  <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-none focus:ring-4 focus:ring-indigo-100 cursor-pointer ${o.status === OrderStatus.DELIVERED ? 'bg-emerald-500 text-white' : o.status === OrderStatus.CANCELLED ? 'bg-red-500 text-white' : 'bg-amber-500 text-white'}`}>
                    {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="p-8 flex items-center gap-3">
                  <button onClick={() => setEditingOrder(o)} className="p-3 bg-slate-50 rounded-xl hover:bg-slate-900 hover:text-white transition-all"><Edit3 size={16}/></button>
                  <button onClick={() => sendWhatsAppUpdate(o)} className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-all"><MessageCircle size={16}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingOrder && (
        <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black">Sync Customer Hub</h2>
              <button onClick={() => setEditingOrder(null)} className="p-2 hover:bg-slate-100 rounded-full"><X/></button>
            </div>
            <form onSubmit={handleUpdateDetails} className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Customer Full Name</label>
                <input required value={editingOrder.customerName} onChange={e => setEditingOrder({...editingOrder, customerName: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Contact Mobile</label>
                <input required value={editingOrder.phoneNumber} onChange={e => setEditingOrder({...editingOrder, phoneNumber: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Logistics Destination</label>
                <textarea required value={editingOrder.address} onChange={e => setEditingOrder({...editingOrder, address: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold h-24 resize-none outline-none focus:ring-4 focus:ring-indigo-100"></textarea>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all shadow-xl flex items-center justify-center gap-3">
                 <Save size={18}/> Deploy Corrections
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const CouponManager = ({ coupons, onUpdate }: any) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Omit<Coupon, 'id'>>({ code: '', discountType: 'PERCENT', value: 0, minOrderAmount: 0 });
  const { addToast } = useToast();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate([{ ...formData, id: 'C' + Date.now() }, ...coupons]);
    setIsAdding(false);
    addToast("Discount Policy Activated");
  };

  return (
    <div className="fade-in space-y-12">
      <div className="flex justify-between items-start">
        <div>
          <BackLink />
          <h1 className="text-3xl font-black tracking-tight">Discount Terminal</h1>
        </div>
        <button onClick={() => setIsAdding(true)} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:-translate-y-1 transition-all mt-6 shadow-lg shadow-indigo-100"><Plus size={20}/> <span>Generate Code</span></button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {coupons.map((c: Coupon) => (
          <div key={c.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative group overflow-hidden">
            <div className="flex justify-between items-start mb-6">
               <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                  <Ticket size={24} />
               </div>
               <button onClick={() => { if(window.confirm('Delete this code?')) onUpdate(coupons.filter((i: any) => i.id !== c.id)) }} className="text-slate-200 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
               </button>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">PROMO CODE</p>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{c.code}</h3>
            <div className="mt-6 flex items-end justify-between border-t border-slate-50 pt-6">
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Savings</p>
                  <p className="text-xl font-black text-indigo-600">{c.value}{c.discountType === 'PERCENT' ? '%' : ' FIXED'}</p>
               </div>
               <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Threshold</p>
                  <p className="font-black text-slate-700">₹{c.minOrderAmount.toLocaleString()}</p>
               </div>
            </div>
          </div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black">Generate Discount</h2>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-full"><X/></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Coupon ID (e.g. FLASH50)</label>
                <input required value={formData.code} onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Matrix</label>
                  <select value={formData.discountType} onChange={e => setFormData({...formData, discountType: e.target.value as any})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100">
                    <option value="PERCENT">Percentage</option>
                    <option value="FIXED">Flat Fixed</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Value</label>
                  <input type="number" required value={formData.value} onChange={e => setFormData({...formData, value: Number(e.target.value)})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Min. Basket Value (₹)</label>
                <input type="number" required value={formData.minOrderAmount} onChange={e => setFormData({...formData, minOrderAmount: Number(e.target.value)})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all shadow-xl">Activate Code</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const AppearanceManager = ({ config, onUpdate }: any) => {
  const [local, setLocal] = useState(config);
  const { addToast } = useToast();
  const save = () => { onUpdate(local); addToast("Appearance Deployed"); };

  return (
    <div className="fade-in space-y-12 pb-20">
      <div className="flex justify-between items-start">
        <div>
          <BackLink />
          <h1 className="text-3xl font-black tracking-tight">Identity Terminal</h1>
        </div>
        <button onClick={save} className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black flex items-center gap-3 mt-6 shadow-lg shadow-indigo-100"><Save size={20}/> <span>Deploy Branding</span></button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
           <h3 className="text-xl font-black flex items-center gap-3"><Palette size={20} className="text-indigo-600"/> Master Branding</h3>
           <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">Logo Asset</label>
                 <img src={local.logo} className="w-20 h-20 rounded-xl object-cover border-2 border-slate-100 shadow-sm" />
              </div>
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">Favicon</label>
                 <img src={local.favicon} className="w-10 h-10 rounded-xl object-cover border-2 border-slate-100 shadow-sm" />
              </div>
           </div>
           <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Display Hub Name</label>
              <input value={local.storeName} onChange={e => setLocal({...local, storeName: e.target.value})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
           </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
           <h3 className="text-xl font-black flex items-center gap-3"><Megaphone size={20} className="text-indigo-600"/> News Matrix</h3>
           <label className="flex items-center justify-between p-6 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer">
              <span className="font-black text-sm">Visible to User Hub</span>
              <input 
                type="checkbox" 
                checked={local.announcementBar.enabled} 
                onChange={e => setLocal({...local, announcementBar: {...local.announcementBar, enabled: e.target.checked}})} 
                className="w-6 h-6 accent-indigo-600" 
              />
           </label>
           <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Announcement Feed</label>
              <input 
                value={local.announcementBar.text} 
                onChange={e => setLocal({...local, announcementBar: {...local.announcementBar, text: e.target.value}})} 
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" 
                placeholder="e.g. FREE SHIPPING TODAY!"
              />
           </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8 col-span-1 lg:col-span-2">
           <h3 className="text-xl font-black flex items-center gap-3"><Globe size={20} className="text-indigo-600"/> Hero Matrix</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-6">
                <div>
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Hero Backdrop URL</label>
                   <input value={local.hero.bgImage} onChange={e => setLocal({...local, hero: {...local.hero, bgImage: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
                </div>
               <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Main CTA Logic</label>
                  <input value={local.hero.ctaText} onChange={e => setLocal({...local, hero: {...local.hero, ctaText: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
               </div>
             </div>
             <div className="space-y-6">
                <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Primary Heading</label>
                    <input value={local.hero.title} onChange={e => setLocal({...local, hero: {...local.hero, title: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
                </div>
                <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Sub-Context Feed</label>
                    <textarea value={local.hero.subtitle} onChange={e => setLocal({...local, hero: {...local.hero, subtitle: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold h-24 resize-none outline-none focus:ring-4 focus:ring-indigo-100"></textarea>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const LegalManager = ({ config, onUpdate }: any) => {
  const [local, setLocal] = useState(config);
  const { addToast } = useToast();
  const save = () => { onUpdate(local); addToast("Legal Policies Synced"); };

  return (
    <div className="fade-in space-y-12 pb-20">
      <div className="flex justify-between items-start">
        <div>
          <BackLink />
          <h1 className="text-3xl font-black tracking-tight">Legal Terminal</h1>
        </div>
        <button onClick={save} className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black flex items-center gap-3 mt-6 shadow-lg shadow-indigo-100"><Save size={20}/> <span>Save Policies</span></button>
      </div>
      
      <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Service Protocols</label>
          <textarea value={local.policies.terms} onChange={e => setLocal({...local, policies: {...local.policies, terms: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold h-32 resize-none outline-none focus:ring-4 focus:ring-indigo-100"></textarea>
        </div>
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Privacy Protocols</label>
          <textarea value={local.policies.privacy} onChange={e => setLocal({...local, policies: {...local.policies, privacy: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold h-32 resize-none outline-none focus:ring-4 focus:ring-indigo-100"></textarea>
        </div>
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Refund & Return Protocols</label>
          <textarea value={local.policies.refund} onChange={e => setLocal({...local, policies: {...local.policies, refund: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold h-32 resize-none outline-none focus:ring-4 focus:ring-indigo-100"></textarea>
        </div>
      </div>
    </div>
  );
};

const SecurityTerminal = ({ adminCreds, onUpdate }: any) => {
  const [local, setLocal] = useState(adminCreds);
  const { addToast } = useToast();
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(local);
    addToast("Staff Credentials Synced");
  };

  return (
    <div className="fade-in space-y-12 pb-20">
      <div className="flex justify-between items-start">
        <div>
          <BackLink />
          <h1 className="text-3xl font-black tracking-tight">Security Hub</h1>
        </div>
      </div>
      
      <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm max-w-xl">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3"><ShieldAlert size={20} className="text-red-500"/> Staff Identity</h3>
        <form onSubmit={save} className="space-y-6">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Master ID</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
              <input value={local.username} onChange={e => setLocal({...local, username: e.target.value})} className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Access Protocol</label>
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
              <input type="password" value={local.password} onChange={e => setLocal({...local, password: e.target.value})} className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none focus:ring-4 focus:ring-indigo-100" />
            </div>
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-red-600 transition-all shadow-xl flex items-center justify-center gap-3">
            <Lock size={18}/> Update Staff Protocols
          </button>
        </form>
      </div>
    </div>
  );
};

const SystemSettings = ({ config, onUpdate }: any) => {
  const [local, setLocal] = useState(config);
  const { addToast } = useToast();
  const save = () => { onUpdate(local); addToast("System Config Deployed"); };

  const testOneSignalSDK = () => {
    if (!local.notifications.oneSignalAppId) {
        addToast("ID Missing", "error");
        return;
    }
    if (window.OneSignal) {
        window.OneSignal.push(async () => {
            try {
              if (Notification.permission === 'denied') {
                addToast("Permission Denied", "error");
                return;
              }
              const subscriptionId = window.OneSignal.User.PushSubscription.id;
              if (!subscriptionId) {
                  addToast("Activating...", "info");
                  await window.OneSignal.User.PushSubscription.optIn();
              } else {
                  addToast("Matrix Verified", "success");
              }
            } catch (err) {
              addToast("Sync Error", "error");
            }
        });
    }
  };

  return (
    <div className="fade-in space-y-12 pb-20">
      <div className="flex justify-between items-start">
        <div>
          <BackLink />
          <h1 className="text-3xl font-black tracking-tight">System Config</h1>
        </div>
        <button onClick={save} className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black flex items-center gap-3 mt-6 shadow-lg shadow-indigo-100"><Save size={20}/> <span>Deploy Matrix</span></button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
           <div className="flex justify-between items-center">
              <h3 className="text-xl font-black flex items-center gap-3"><Radio size={20} className="text-orange-500"/> Push Matrix</h3>
              <button onClick={testOneSignalSDK} className="text-[10px] font-black text-indigo-600 border border-indigo-200 px-3 py-1 rounded-full hover:bg-indigo-50">Sync SDK</button>
           </div>
           <div className="flex flex-col gap-4">
              <label className="flex items-center justify-between p-6 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer">
                 <span className="font-black text-sm">Enterprise Broadcast</span>
                 <input type="checkbox" checked={local.notifications.oneSignalEnabled} onChange={e => setLocal({...local, notifications: {...local.notifications, oneSignalEnabled: e.target.checked}})} className="w-6 h-6 accent-orange-600" />
              </label>
              {local.notifications.oneSignalEnabled && (
                <div className="space-y-4 animate-scale-in">
                   <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Matrix App ID</label>
                      <input value={local.notifications.oneSignalAppId} onChange={e => setLocal({...local, notifications: {...local.notifications, oneSignalAppId: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-mono text-xs outline-none" />
                   </div>
                   <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Secret Key</label>
                      <input type="password" value={local.notifications.oneSignalRestApiKey} onChange={e => setLocal({...local, notifications: {...local.notifications, oneSignalRestApiKey: e.target.value}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-mono text-xs outline-none" />
                   </div>
                </div>
              )}
           </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
           <h3 className="text-xl font-black flex items-center gap-3"><Truck size={20} className="text-indigo-600"/> Logistic Matrix</h3>
           <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Base Shipping (₹)</label>
                <input type="number" value={local.shipping.baseFee} onChange={e => setLocal({...local, shipping: {...local.shipping, baseFee: Number(e.target.value)}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Free Tier Hub (₹)</label>
                <input type="number" value={local.shipping.freeThreshold} onChange={e => setLocal({...local, shipping: {...local.shipping, freeThreshold: Number(e.target.value)}})} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-black outline-none" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
