import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { Product, Review } from '../types';
import { ShoppingCart, ChevronLeft, ShieldCheck, Truck, Star, User, Play, X, Share2, MessageCircle } from 'lucide-react';
import { useToast } from '../App';

interface Props {
  products: Product[];
  reviews: Review[];
  addToCart: (p: Product, size?: string, color?: string) => void;
  onAddReview: (r: Omit<Review, 'id' | 'date'>) => void;
}

const ProductDetailPage: React.FC<Props> = ({ products, reviews, addToCart, onAddReview }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const product = products.find(p => p.id === id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-black mb-4 tracking-tight">Product Discontinued</h2>
        <Link to="/products" className="text-indigo-600 font-black uppercase text-xs tracking-widest border-b-2 border-indigo-100">Back to Catalog</Link>
      </div>
    );
  }

  const productReviews = reviews.filter(r => r.productId === product.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;
    onAddReview({
      productId: product.id,
      customerName: reviewName,
      rating: reviewRating,
      comment: reviewComment
    });
    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
  };

  const shareOnWhatsApp = () => {
    const text = `Check out this find: ${product.name} @ ₹${product.price.toLocaleString()}! ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const isYoutube = product.videoUrl?.includes('youtube.com') || product.videoUrl?.includes('youtu.be');
  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 fade-in text-slate-900">
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-400 hover:text-indigo-600 font-black text-[10px] uppercase tracking-widest transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back
        </button>
        <button onClick={shareOnWhatsApp} className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all">
          <Share2 size={12}/> Share Listing
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden mb-12 border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Media Section */}
          <div className="p-6 md:p-8 space-y-4">
            <div className="relative aspect-square rounded-[1.5rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-inner group">
              <img src={product.images[activeImageIdx]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              {product.videoUrl && (
                <button 
                  onClick={() => setShowVideo(true)}
                  className="absolute bottom-6 right-6 bg-red-600 text-white p-4 rounded-2xl shadow-xl hover:bg-red-700 transition-all flex items-center gap-2 font-black text-xs uppercase tracking-widest active:scale-95"
                >
                  <Play size={18} fill="currentColor"/> Watch
                </button>
              )}
            </div>
            
            {/* Gallery Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${activeImageIdx === idx ? 'border-indigo-600 scale-95 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <div className="flex justify-between items-start mb-4">
              <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-[9px] font-black rounded-full uppercase tracking-widest">{product.category}</span>
              <div className="flex items-center text-amber-500 bg-amber-50 px-3 py-1 rounded-full">
                 <Star className="w-3 h-3 fill-current mr-1" />
                 <span className="text-[10px] font-black">4.9</span>
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 tracking-tighter leading-tight">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-3xl font-black text-indigo-600 tracking-tighter">₹{product.price.toLocaleString()}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-sm text-gray-300 line-through font-bold">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="bg-red-50 text-red-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">-{product.discount}%</span>
                </>
              )}
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 border-b border-gray-50 pb-8 font-medium">{product.description}</p>
            
            <div className="grid grid-cols-2 gap-3 mb-10">
              <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                <Truck className="w-4 h-4 text-indigo-500" />
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Insured Delivery</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Secured Pay</span>
              </div>
            </div>

            <button 
              onClick={() => addToCart(product)} 
              disabled={product.status === 'out_of_stock'}
              className={`w-full py-5 rounded-2xl font-black text-base flex items-center justify-center space-x-3 transition-all shadow-xl active:scale-95 ${product.status === 'out_of_stock' ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-indigo-600 shadow-indigo-100'}`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{product.status === 'out_of_stock' ? 'Sold Out' : 'Add to Bag'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reviews & Social Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Verified Feedback</h2>
          <div className="space-y-4">
            {productReviews.length > 0 ? productReviews.map(review => (
              <div key={review.id} className="bg-white p-6 rounded-[1.5rem] border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-slate-50 p-2 rounded-full"><User className="w-4 h-4 text-slate-400" /></div>
                    <div>
                      <p className="font-black text-xs text-gray-900">{review.customerName}</p>
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-current' : 'text-gray-100'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">"{review.comment}"</p>
              </div>
            )) : <p className="text-gray-300 font-black py-10 text-center text-xs uppercase tracking-widest">No feedback yet.</p>}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 sticky top-24">
            <h3 className="text-lg font-black mb-6 tracking-tight">Post Experience</h3>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Customer Alias</label>
                <input required type="text" value={reviewName} onChange={e => setReviewName(e.target.value)} className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-indigo-100 outline-none font-black text-xs" placeholder="e.g. Rahul V." />
              </div>
              <div>
                <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Satisfaction Matrix</label>
                <div className="flex items-center gap-2">
                  {[1,2,3,4,5].map(val => (
                    <button type="button" key={val} onClick={() => setReviewRating(val)} className={`p-2 rounded-lg transition-all ${reviewRating >= val ? 'text-amber-500 bg-amber-50' : 'text-gray-200 bg-gray-50'}`}>
                      <Star className={`w-4 h-4 ${reviewRating >= val ? 'fill-current' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Detailed Context</label>
                <textarea required rows={3} value={reviewComment} onChange={e => setReviewComment(e.target.value)} className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-indigo-100 outline-none font-bold text-xs resize-none" placeholder="Quality feedback..."></textarea>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-600 transition-all shadow-lg active:scale-95">Push Review</button>
            </form>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button onClick={() => setShowVideo(false)} className="absolute top-6 right-6 text-white p-3 hover:bg-white/10 rounded-full transition-colors z-[210]">
            <X size={32} />
          </button>
          <div className="w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl animate-scale-in">
            {isYoutube ? (
              <iframe 
                width="100%" 
                height="100%" 
                src={`https://www.youtube.com/embed/${getYoutubeId(product.videoUrl!)}?autoplay=1`} 
                title="Product Video" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              <video 
                controls 
                autoPlay 
                className="w-full h-full"
                src={product.videoUrl}
              ></video>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
