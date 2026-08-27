import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ARTICLES = [
  {
    id: 'b1',
    title: 'The Ultimate Dewy Skincare Routine for Autumn',
    category: 'SKINCARE GUIDE',
    date: 'August 24, 2026',
    summary: 'As the weather cools down, learn how to layer molecular weight hyaluronic acid serums with pure rosehip seed oils to lock in critical moisture and maintain a radiant, post-facial flush.',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80',
    associatedProductId: 'c2'
  },
  {
    id: 'b2',
    title: 'Why Cold-Pressed Rosehip Seed Oil is a Skincare Miracle',
    category: 'INGREDIENT DEEP DIVE',
    date: 'August 18, 2026',
    summary: 'Diving deep into the vitamins A and C profile of cold-pressed rosehip seed oil. Discover how it restores skin bounce, fades fine lines, and conditions without clogging pores.',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    associatedProductId: 'c4'
  },
  {
    id: 'b3',
    title: 'How to Select the Perfect Lip Glow Oil Shade for Your Tone',
    category: 'BEAUTY TIPS',
    date: 'August 12, 2026',
    summary: 'From Rosewood to Berry Drop and Peach Fuzz, discover our shade guide to match your natural lip pigment. Learn how squalane and cherry oil keep lips glossy and plump.',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80',
    associatedProductId: 'c1'
  }
];

export default function Blog({ products = [], addToCart, setNotification }) {
  
  const handleAdd = (e, product) => {
    e.stopPropagation();
    if (addToCart) addToCart(product);
    if (setNotification) setNotification(`${product.name} added to your bag.`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 font-sans text-[#2D221E] bg-[#FAF2EE]">
      <div className="text-center space-y-3 mb-12">
        <span className="text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">EDITORIAL JOURNAL</span>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide">
          Aesthetic Beauty & Routine Logs
        </h1>
        <p className="text-xs text-[#7A6F6A] max-w-md mx-auto">
          Read daily notes from our botanical labs about clean ingredients, organic skincare routines, and glowing makeup tricks.
        </p>
      </div>

      <div className="space-y-12">
        {ARTICLES.map((article) => {
          const featuredProduct = products.find(p => p.id === article.associatedProductId);

          return (
            <div 
              key={article.id} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#E5DDD9] bg-[#FAF6F4] p-6 sm:p-8 rounded-[32px] shadow-sm hover:shadow-md hover:border-[#C46A55]/30 transition-all"
            >
              {/* Image (5 Cols) */}
              <div className="lg:col-span-5 aspect-video lg:aspect-[4/5] rounded-2xl overflow-hidden border border-[#E5DDD9]">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content (4 Cols) */}
              <div className="lg:col-span-4 text-left space-y-4">
                <div className="flex justify-between items-center text-[8.5px] font-bold text-[#D57E6F] tracking-widest uppercase">
                  <span>{article.category}</span>
                  <span className="text-[#7A6F6A] font-medium bg-white px-2 py-1 rounded-full shadow-xs border border-[#E5DDD9]">{article.readTime}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D221E] hover:text-[#C46A55] transition-colors cursor-pointer leading-tight">
                  {article.title}
                </h2>
                <p className="text-[12px] text-[#7A6F6A] leading-relaxed">
                  {article.summary}
                </p>
                <div className="pt-4 flex justify-between items-center text-[10px] border-t border-[#E5DDD9] text-[#7A6F6A]">
                  <span>{article.date}</span>
                  <button className="text-[#C46A55] font-bold uppercase tracking-wider hover:translate-x-1 transition-transform cursor-pointer flex items-center gap-1">
                    Read Article <span>→</span>
                  </button>
                </div>
              </div>

              {/* Shop the Story Featured Product (3 Cols) */}
              {featuredProduct && (
                <div className="lg:col-span-3 h-full flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-[1px] flex-1 bg-[#E5DDD9]"></div>
                    <span className="text-[9px] font-bold tracking-widest uppercase text-[#7A6F6A]">Shop The Story</span>
                    <div className="h-[1px] flex-1 bg-[#E5DDD9]"></div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-[#E5DDD9] shadow-xs hover:border-[#C46A55] transition-colors group flex-1 flex flex-col justify-between">
                    <div>
                      <div className="aspect-square bg-[#FAF6F4] rounded-xl overflow-hidden mb-4 relative">
                        <img 
                          src={featuredProduct.image} 
                          alt={featuredProduct.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <button 
                          onClick={(e) => handleAdd(e, featuredProduct)}
                          className="absolute bottom-2 right-2 bg-[#2D221E] text-white p-2 rounded-full hover:bg-[#C46A55] transition-colors cursor-pointer shadow-md"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-[8px] font-bold text-[#D57E6F] tracking-widest uppercase mb-1">{featuredProduct.category}</div>
                      <h3 className="font-display font-bold text-[11px] leading-tight mb-1 truncate">{featuredProduct.name}</h3>
                      <p className="text-[9px] text-[#7A6F6A] truncate">{featuredProduct.fit}</p>
                    </div>
                    <div className="mt-3 font-bold text-[#2D221E] text-xs">
                      Rs. {featuredProduct.price.toLocaleString()}
                    </div>
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}
