import React, { useState } from 'react';
import { Link } from 'react-router';
import { Product } from '../types';
import { ShoppingCart, Search, Filter, ShoppingBag } from 'lucide-react';

interface Props {
  products: Product[];
  addToCart: (p: Product) => void;
}

const ProductsPage: React.FC<Props> = ({ products, addToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProducts = products.filter(p => p.status !== 'hidden');
  const categories = ['All', ...new Set(visibleProducts.map(p => p.category))];

  const filteredProducts = visibleProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Store Catalog</h1>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Found {filteredProducts.length} items</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 flex-grow max-w-xl">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input 
              type="text" 
              placeholder="Search items..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none shadow-sm font-bold bg-white text-sm"
            />
          </div>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-6 py-3 rounded-xl border border-gray-100 bg-white focus:ring-4 focus:ring-indigo-500/10 outline-none shadow-sm font-bold text-gray-700 text-sm min-w-[140px] appearance-none cursor-pointer"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 group flex flex-col">
              <Link to={`/product/${product.id}`} className="block relative overflow-hidden h-40 md:h-64 shrink-0">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                {product.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-[8px] font-black px-2 py-1 rounded-lg shadow-lg">
                    -{product.discount}%
                  </span>
                )}
                {product.status === 'out_of_stock' && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center">
                    <span className="text-white font-black text-[9px] uppercase tracking-widest border border-white px-2 py-1">Sold Out</span>
                  </div>
                )}
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <p className="text-[8px] text-indigo-600 font-black mb-1 uppercase tracking-widest">{product.category}</p>
                <Link to={`/product/${product.id}`} className="block text-sm font-black text-gray-900 mb-2 truncate">
                  {product.name}
                </Link>
                <div className="mb-4">
                  <span className="text-base font-black text-gray-900">₹{product.price.toLocaleString()}</span>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  disabled={product.status === 'out_of_stock'}
                  className={`mt-auto w-full py-2.5 rounded-xl font-black flex items-center justify-center space-x-2 transition-all text-[10px] uppercase tracking-widest ${product.status === 'out_of_stock' ? 'bg-gray-50 text-gray-300 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-indigo-600 shadow-lg active:scale-95'}`}
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{product.status === 'out_of_stock' ? 'Sold Out' : 'Add to Bag'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-100">
          <ShoppingBag className="mx-auto h-12 w-12 text-gray-200 mb-4" />
          <h3 className="text-xl font-black text-gray-900 tracking-tight">No items found</h3>
          <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Adjust filters or search term</p>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;