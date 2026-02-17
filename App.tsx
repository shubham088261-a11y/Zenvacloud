import React, { useState, useEffect, createContext, useContext, useCallback, useRef } from 'react';
// Fix: Use 'react-router' for core routing components and hooks to resolve export errors
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router';
import { ShoppingCart, ShoppingBag, Menu, X, CheckCircle, AlertCircle, Info, Search, Mail, Phone, MapPin, ShieldCheck, Lock, Hammer, Plus, Minus, Settings, Ticket, Palette, Trash2, Bell, Radio } from 'lucide-react';
import { Product, CartItem, Order, OrderStatus, Coupon, SiteConfig, Review } from './types';
import { DUMMY_PRODUCTS, INITIAL_COUPONS, DEFAULT_SITE_CONFIG, INITIAL_REVIEWS, ADMIN_CREDENTIALS } from './constants';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import SuccessPage from './pages/SuccessPage';
import AdminDashboard from './pages/AdminDashboard';
import OrderTrackingPage from './pages/OrderTrackingPage';

declare global {
  interface Window {
    OneSignal: any;
  }
}

// ScrollToTop component to fix the "page showing at bottom" issue on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ToastContext = createContext<{ 
  addToast: (msg: string, type?: 'success' | 'error' | 'info') => void,
  triggerNotification: (title: string, body: string, url?: string) => void
}>({ 
  addToast: () => {}, 
  triggerNotification: () => {} 
});

export const useToast = () => useContext(ToastContext);

const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<{id: number, message: string, type: string}[]>([]);
  const navigate = useNavigate();

  const addToast = useCallback((message: string, type: string = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  const triggerNotification = useCallback((title: string, body: string, url?: string) => {
    if (!("Notification" in window)) return;

    if (Notification.permission === "granted") {
      const notification = new Notification(title, {
        body: body,
        icon: 'https://cdn-icons-png.flaticon.com/512/3144/3144456.png',
        badge: 'https://cdn-icons-png.flaticon.com/512/3144/3144456.png',
        tag: 'order-update'
      });

      notification.onclick = () => {
        window.focus();
        if (url) {
          const route = url.replace('#', '');
          navigate(route);
        }
        notification.close();
      };
    }
  }, [navigate]);

  return (
    <ToastContext.Provider value={{ addToast, triggerNotification }}>
      <div className="fixed top-24 right-6 z-[200] flex flex-col gap-3 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className={`pointer-events-auto px-6 py-4 rounded-2xl shadow-2xl border fade-in bg-white flex items-center gap-3 ${t.type === 'success' ? 'border-emerald-100 text-emerald-800' : 'border-red-100 text-red-800'}`}>
            {t.type === 'success' ? <CheckCircle className="text-emerald-500 w-5 h-5"/> : <AlertCircle className="text-red-500 w-5 h-5"/>}
            <span className="font-bold text-sm">{t.message}</span>
          </div>
        ))}
      </div>
      {children}
    </ToastContext.Provider>
  );
};

const MainApp: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [adminCreds, setAdminCreds] = useState(ADMIN_CREDENTIALS);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { addToast, triggerNotification } = useToast();
  const location = useLocation();

  useEffect(() => {
    // OneSignal Client Initialization
    if (siteConfig.notifications.oneSignalEnabled && siteConfig.notifications.oneSignalAppId) {
      window.OneSignal = window.OneSignal || [];
      window.OneSignal.push(function() {
        if (!window.OneSignal.initialized) {
          window.OneSignal.init({
            appId: siteConfig.notifications.oneSignalAppId,
            safari_web_id: "web.onesignal.auto.1042531a-6419-4598-a83d-042531a6419a",
            notifyButton: {
              enable: true,
              position: 'bottom-right',
              size: 'medium',
              theme: 'default'
            },
            allowLocalhostAsSecureOrigin: true,
          });
        }
      });
    }

    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3');
    
    const saved = localStorage.getItem('quickdrop_v7');
    if (saved) {
      const data = JSON.parse(saved);
      if (data.products) setProducts(data.products);
      if (data.orders) setOrders(data.orders);
      if (data.config) setSiteConfig(data.config);
      if (data.coupons) setCoupons(data.coupons);
      if (data.reviews) setReviews(data.reviews);
      if (data.adminCreds) setAdminCreds(data.adminCreds);
    }
  }, [siteConfig.notifications.oneSignalEnabled, siteConfig.notifications.oneSignalAppId]);

  useEffect(() => {
    localStorage.setItem('quickdrop_v7', JSON.stringify({ 
      products, 
      orders, 
      config: siteConfig, 
      coupons, 
      reviews,
      adminCreds 
    }));
  }, [products, orders, siteConfig, coupons, reviews, adminCreds]);

  const sendOneSignalNotification = async (title: string, message: string, url: string = "") => {
    if (!siteConfig.notifications.oneSignalEnabled || !siteConfig.notifications.oneSignalRestApiKey) return;

    try {
      await fetch("https://onesignal.com/api/v1/notifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Authorization": `Basic ${siteConfig.notifications.oneSignalRestApiKey}`
        },
        body: JSON.stringify({
          app_id: siteConfig.notifications.oneSignalAppId,
          included_segments: ["Total Subscriptions"],
          headings: { "en": title },
          contents: { "en": message },
          url: url || window.location.origin
        })
      });
    } catch (e) {
      console.error("OneSignal broadcast failed", e);
    }
  };

  const createOrder = (data: any) => {
    const o = {
      ...data,
      id: 'ORD' + Date.now().toString().slice(-6),
      status: OrderStatus.PENDING,
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [o, ...prev]);
    
    triggerNotification(
      "Order Confirmed! 🚀", 
      `Order ${o.id} for ₹${o.totalAmount.toLocaleString()} has been placed successfully.`,
      "#/track-order"
    );

    sendOneSignalNotification(
      "New Order Placed! 🛍️",
      `Order ${o.id} received for ₹${o.totalAmount.toLocaleString()}. Tap to view.`,
      "#/admin/orders"
    );

    return o;
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => {
      const updated = prev.map(o => o.id === id ? { ...o, status } : o);
      const order = updated.find(o => o.id === id);
      
      if (order) {
        triggerNotification(
          `Order ${status}! 📦`, 
          `Your order ${id} is now ${status.toLowerCase()}. Click to track.`,
          "#/track-order"
        );
        
        sendOneSignalNotification(
          `Order ${status}! 📦`,
          `Your order ${id} is now ${status.toLowerCase()}. Tap to track live.`,
          "#/track-order"
        );
      }
      return updated;
    });
    addToast(`Order ${id} updated to ${status}`);
  };

  const addToCart = (p: Product, size?: string, color?: string) => {
    if (p.status === 'out_of_stock') return addToast("Out of stock", "error");
    setCart(prev => {
      const existing = prev.find(i => i.id === p.id && i.selectedSize === size && i.selectedColor === color);
      if (existing) return prev.map(i => i === existing ? {...i, quantity: i.quantity + 1} : i);
      return [...prev, {...p, quantity: 1, selectedSize: size, selectedColor: color}];
    });
    setIsCartOpen(true);
    addToast(`${p.name} added!`);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => prev.map(i => i.id === id ? {...i, quantity: Math.max(1, i.quantity + delta)} : i));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const playSuccessSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  const handleAddReview = (review: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: 'R' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newReview, ...prev]);
    addToast("Review submitted! Thank you.");
  };

  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);

  if (siteConfig.maintenanceMode && !location.pathname.startsWith('/admin')) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-10 text-center text-white">
        <div className="max-w-md">
          <Hammer size={80} className="mx-auto mb-8 text-indigo-400 animate-bounce" />
          <h1 className="text-5xl font-black mb-4 tracking-tighter">Maintenance</h1>
          <p className="text-slate-400 font-bold mb-8">We are upgrading our terminal. Check back soon!</p>
          <div className="bg-indigo-500/10 p-4 rounded-2xl border border-indigo-50/20 font-black text-indigo-400">{siteConfig.contact.phone}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      {siteConfig.announcementBar.enabled && (
        <div className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.3em] py-3 text-center">
          {siteConfig.announcementBar.text}
        </div>
      )}
      <nav className="bg-white/90 backdrop-blur-xl shadow-sm sticky top-0 z-50 border-b border-gray-100 h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-100">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black text-gray-900 tracking-tighter">{siteConfig.storeName}<span className="text-indigo-600">.</span></span>
          </Link>

          <div className="hidden md:flex space-x-10 items-center">
            <Link to="/" className="text-gray-600 hover:text-indigo-600 font-black text-xs uppercase tracking-widest">Home</Link>
            <Link to="/products" className="text-gray-600 hover:text-indigo-600 font-black text-xs uppercase tracking-widest">Catalog</Link>
            <Link to="/track-order" className="text-gray-600 hover:text-indigo-600 font-black text-xs uppercase tracking-widest">Tracking</Link>
            <button onClick={() => setIsCartOpen(true)} className="relative p-3 bg-gray-50 rounded-2xl hover:bg-indigo-50 transition-all">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full ring-4 ring-white animate-bounce">{cartCount}</span>}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsCartOpen(true)} className="relative p-2.5 bg-gray-50 rounded-xl">
              <ShoppingCart size={20}/>
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[9px] h-4 w-4 flex items-center justify-center rounded-full">{cartCount}</span>}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-gray-50 rounded-xl"><Menu size={20}/></button>
          </div>
        </div>
      </nav>

      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-black tracking-tight">My Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X/></button>
            </div>
            <div className="flex-grow overflow-y-auto p-8 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-20"><ShoppingBag size={80} className="mx-auto mb-4"/><p className="font-black">Bag is empty</p></div>
              ) : (
                cart.map(item => (
                  <div key={item.id + (item.selectedSize || '') + (item.selectedColor || '')} className="flex gap-4 group">
                    <img src={item.images[0]} className="w-20 h-20 rounded-2xl object-cover bg-gray-50"/>
                    <div className="flex-grow">
                      <h4 className="font-black text-sm truncate">{item.name}</h4>
                      <p className="text-indigo-600 font-black text-sm">₹{item.price.toLocaleString()}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button onClick={() => updateCartQty(item.id, -1)} className="p-1 bg-gray-50 rounded-lg"><Minus size={12}/></button>
                        <span className="text-xs font-black">{item.quantity}</span>
                        <button onClick={() => updateCartQty(item.id, 1)} className="p-1 bg-gray-50 rounded-lg"><Plus size={12}/></button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500"><Trash2 size={18}/></button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-8 border-t border-gray-100 bg-gray-50 space-y-4">
                <div className="flex justify-between font-black"><span>Total</span><span>₹{cart.reduce((a, b) => a + (b.price * b.quantity), 0).toLocaleString()}</span></div>
                <Link to="/cart" onClick={() => setIsCartOpen(false)} className="block w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-center shadow-xl">Full Bag View</Link>
                <Link to="/checkout" onClick={() => setIsCartOpen(false)} className="block w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-center shadow-xl">Checkout Now</Link>
              </div>
            )}
          </div>
        </div>
      )}

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white p-10 animate-fade-in md:hidden">
          <div className="flex justify-between items-center mb-10">
            <span className="text-2xl font-black">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)}><X/></button>
          </div>
          <div className="flex flex-col gap-8">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-black">Home</Link>
            <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-black">Catalog</Link>
            <Link to="/track-order" onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-black">Tracking</Link>
            <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-black text-indigo-600 pt-10 border-t flex items-center gap-2"><Lock size={20}/> Terminal</Link>
          </div>
        </div>
      )}

      <Routes>
        <Route path="/" element={<HomePage products={products} addToCart={addToCart} config={siteConfig} />} />
        <Route path="/products" element={<ProductsPage products={products} addToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetailPage products={products} reviews={reviews} addToCart={addToCart} onAddReview={handleAddReview} />} />
        <Route path="/cart" element={<CartPage cart={cart} updateQty={updateCartQty} remove={removeFromCart} config={siteConfig} />} />
        <Route path="/checkout" element={<CheckoutPage cart={cart} coupons={coupons} config={siteConfig} onComplete={() => { playSuccessSound(); setCart([]); }} createOrder={createOrder} />} />
        <Route path="/track-order" element={<OrderTrackingPage orders={orders} onUpdateStatus={updateOrderStatus} />} />
        <Route path="/success/:orderId" element={<SuccessPage orders={orders} />} />
        <Route path="/admin/*" element={<AdminDashboard products={products} orders={orders} coupons={coupons} siteConfig={siteConfig} adminCreds={adminCreds} onUpdateAdminCreds={setAdminCreds} onUpdateProducts={setProducts} onUpdateOrders={setOrders} onUpdateCoupons={setCoupons} onUpdateConfig={setSiteConfig} />} />
      </Routes>

      <footer className="bg-white border-t border-gray-100 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <span className="text-xl font-black">{siteConfig.storeName}<span className="text-indigo-600">.</span></span>
            <p className="text-gray-400 font-bold text-sm leading-relaxed">The next generation of dropshipping. Quality finds, directly to you.</p>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-widest text-[10px] mb-8 text-indigo-600">Explore</h4>
            <ul className="space-y-4 font-bold text-sm text-gray-500">
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/track-order">Track My Parcel</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black uppercase tracking-widest text-[10px] mb-8 text-indigo-600">Support</h4>
            <ul className="space-y-4 font-bold text-sm text-gray-500">
              <li>{siteConfig.contact.email}</li>
              <li>{siteConfig.contact.phone}</li>
            </ul>
          </div>
          <div className="bg-slate-50 p-8 rounded-3xl">
            <ShieldCheck className="text-emerald-500 mb-4" />
            <h4 className="font-black text-sm mb-2">Secure Gateway</h4>
            <p className="text-[10px] font-bold text-gray-400">Your data is encrypted using 256-bit SSL technology. Safe & Secure.</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">&copy; 2026 {siteConfig.storeName} OS. All rights reserved.</p>
          <Link to="/admin" className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2 border-b border-indigo-600 pb-1"><Lock size={12}/> Staff Login</Link>
        </div>
      </footer>
    </>
  );
};

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <MainApp />
      </ToastProvider>
    </Router>
  );
}