import React from 'react';
import { Link } from 'react-router';
import { Product, SiteConfig } from '../types';
import { ShoppingCart, Zap, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react';

interface Props {
  products: Product[];
  addToCart: (p: Product) => void;
  config: SiteConfig;
}

const HomePage: React.FC<Props> = ({ products, addToCart, config }) => {
  const visibleProducts = products.filter(p => p.status !== 'hidden').slice(0, 8);
  const cleanPhone = config.contact.phone.replace(/\D/g, '');

  return (
    <div className="fade-in">
      {/* Hero Section - Scaled to Medium */}
      <section className="relative h-[60vh] md:h-[75vh] flex items-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0 scale-105">
          <img src={config.hero.bgImage} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <div className="max-w-xl">
            <h1 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter leading-tight animate-fade-in-up">
              {config.hero.title}
            </h1>
            <p className="text-base md:text-lg text-slate-300 mb-8 font-medium max-w-lg leading-relaxed animate-fade-in-up delay-100">
              {config.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-200">
              <Link to="/products" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-base hover:bg-indigo-700 transition-all shadow-xl active:scale-95 flex items-center gap-2">
                {config.hero.ctaText} <ArrowRight size={18}/>
              </Link>
              <a href={`https://wa.me/${cleanPhone}`} target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-2 hover:bg-white/20 transition-all">
                <MessageCircle size={18} className="text-[#25D366] fill-[#25D366]"/> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges - Reduced Padding */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex items-center gap-5 group">
            <div className="bg-indigo-100 p-4 rounded-2xl text-indigo-600 group-hover:rotate-12 transition-transform"><Zap size={24}/></div>
            <div>
              <h3 className="text-lg font-black tracking-tight">Express Logistics</h3>
              <p className="text-gray-400 font-bold text-xs">Direct fulfillment & tracking.</p>
            </div>
          </div>
          <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex items-center gap-5 group">
            <div className="bg-emerald-100 p-4 rounded-2xl text-emerald-600 group-hover:rotate-12 transition-transform"><ShieldCheck size={24}/></div>
            <div>
              <h3 className="text-lg font-black tracking-tight">Verified Payments</h3>
              <p className="text-gray-400 font-bold text-xs">Encrypted UPI & COD.</p>
            </div>
          </div>
          <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex items-center gap-5 group">
            <div className="bg-amber-100 p-4 rounded-2xl text-amber-600 group-hover:rotate-12 transition-transform"><MessageCircle size={24}/></div>
            <div>
              <h3 className="text-lg font-black tracking-tight">Priority Help</h3>
              <p className="text-gray-400 font-bold text-xs">24/7 WhatsApp support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Grid - Scaled down spacing and sizes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10 gap-4">
            <div>
              <p className="text-[9px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-2">Curated</p>
              <h2 className="text-2xl md:text-3xl font-black tracking-tighter">New Arrivals.</h2>
            </div>
            <Link to="/products" className="text-indigo-600 font-black text-[10px] uppercase tracking-widest border-b-2 border-indigo-100 pb-1">View All</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {visibleProducts.map(product => (
              <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col border border-white">
                <Link to={`/product/${product.id}`} className="block relative h-40 md:h-64 overflow-hidden bg-gray-50">
                  <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  {product.discount > 0 && <span className="absolute top-3 left-3 bg-red-600 text-white text-[9px] font-black px-3 py-1 rounded-full shadow-lg">-{product.discount}%</span>}
                </Link>
                <div className="p-4 md:p-6 flex flex-col flex-grow">
                  <p className="text-[8px] font-black text-indigo-500 uppercase tracking-widest mb-1">{product.category}</p>
                  <Link to={`/product/${product.id}`} className="text-sm md:text-base font-black mb-3 truncate group-hover:text-indigo-600 transition-colors">{product.name}</Link>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg md:text-xl font-black">₹{product.price.toLocaleString()}</span>
                    <span className="text-[10px] text-gray-300 line-through font-bold">₹{product.originalPrice.toLocaleString()}</span>
                  </div>
                  <button onClick={() => addToCart(product)} className="w-full bg-slate-900 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg active:scale-95">Add to Bag</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;