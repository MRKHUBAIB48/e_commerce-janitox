import React from 'react';
import { Eye, ShoppingCart, Star, Heart, ArrowRight, Sparkles } from 'lucide-react';

function CosmeticImage({ src, alt, className }) {
  const [failed, setFailed] = React.useState(false);
  
  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF2EE] to-[#EFE8E4] text-[#C46A55] p-4 text-center select-none ${className}`}>
        <svg className="w-6 h-6 opacity-30 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 21c-4.418 0-8-3.582-8-8 0-4.5 4-8.5 8-11 4 2.5 8 6.5 8 11 0 4.418-3.582 8-8 8z" />
        </svg>
        <span className="text-[7px] uppercase tracking-wider font-bold opacity-45 truncate">{alt}</span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      onError={() => setFailed(true)} 
      className={className} 
    />
  );
}

export default function WomenPage({ products, addToCart, setNotification }) {
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [selectedSize, setSelectedSize] = React.useState('');

  React.useEffect(() => {
    if (selectedProduct) {
      setSelectedSize(selectedProduct.sizes[0]);
    }
  }, [selectedProduct]);

  // Filter products for women (Lips, Skincare, Face Glow)
  const womenProducts = products.filter(p => p.category !== 'kids');

  return (
    <div className="bg-[#FAF2EE] text-[#2D221E] font-sans">
      


      {/* ELEGANT INTRO SECTION */}
      <div className="max-w-4xl mx-auto px-6 pt-20 pb-12 text-center border-b border-[#E5DDD9] mb-12">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#2D221E] uppercase tracking-tighter leading-tight mb-6">
          The Women's <span className="text-[#C46A55] italic font-light">Edit</span>
        </h1>
        <p className="text-sm md:text-base text-[#7A6F6A] leading-relaxed max-w-2xl mx-auto font-medium">
          Elevate your daily ritual with our meticulously crafted collection. 
          From intensely hydrating lip oils to breathable skin tints, each formula is 
          designed to enhance your natural radiance without compromise. 
          Experience weightless, clinical-grade beauty.
        </p>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-[9px] sm:text-[10px] tracking-[0.2em] font-bold text-[#2D221E] uppercase">
          <span className="flex items-center gap-2"><Sparkles size={12} className="text-[#C46A55]"/> Clean Beauty</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-[#C46A55]"></span>
          <span className="flex items-center gap-2"><Heart size={12} className="text-[#C46A55]"/> Cruelty Free</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-[#C46A55]"></span>
          <span className="flex items-center gap-2"><Star size={12} className="text-[#C46A55]"/> Dermatologist Approved</span>
        </div>
      </div>

      {/* 3. VERTICAL MINIMALIST POLAROID LIST (Separate layout) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">SIGNATURE DROPS</span>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
            Saturate & Hydrate
          </h2>
        </div>

        {/* Polaroid grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {womenProducts.map((p) => {
            const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
            return (
              <div 
                key={p.id} 
                className="bg-white border border-[#E5DDD9] p-3 rounded-2xl shadow-xs flex flex-col justify-between group hover:border-[#C46A55] transition-all duration-300"
              >
                {/* Image Card Container */}
                <div className="aspect-[4/5] rounded-xl overflow-hidden relative border border-[#E5DDD9] bg-[#EFE8E4]/20">
                  <CosmeticImage 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  
                  {p.originalPrice > p.price && (
                    <span className="absolute top-3 left-3 bg-[#C46A55] text-white px-2 py-0.5 rounded-full text-[8px] font-bold tracking-wider uppercase">
                      {discountPercent}% OFF
                    </span>
                  )}

                  {/* Actions drawer */}
                  <div className="absolute inset-0 bg-[#FAF2EE]/85 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2 duration-300">
                    <button 
                      onClick={() => setSelectedProduct(p)}
                      className="p-3 bg-[#2D221E] hover:bg-[#C46A55] text-white rounded-full transition-colors cursor-pointer shadow"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => {
                        addToCart(p);
                        setNotification(`ADD TO BAG: ${p.name} secured successfully.`);
                      }}
                      className="p-3 bg-[#C46A55] hover:bg-[#2D221E] text-white rounded-full transition-colors cursor-pointer shadow"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Polaroid label text */}
                <div className="pt-3 text-left space-y-1">
                  <span className="block text-[8px] font-extrabold text-[#D57E6F] tracking-widest uppercase">
                    {p.designerName}
                  </span>
                  <h3 className="font-display text-[11px] font-bold text-[#2D221E] truncate uppercase">
                    {p.name}
                  </h3>
                  <div className="flex justify-between items-baseline text-[11px] font-sans pt-1">
                    <span className="font-bold text-[#C46A55]">Rs. {p.price.toLocaleString()}</span>
                    {p.originalPrice > p.price && (
                      <span className="text-[#7A6F6A] line-through text-[9.5px]">
                        Rs. {p.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* 4. EDITORIAL SPOTLIGHT (Story Section) */}
      <div className="border-t border-[#E5DDD9] py-16 bg-[#EFE8E4]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Story image (5 Cols) */}
            <div className="md:col-span-5 aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5DDD9]">
              <img 
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500" 
                alt="Formulation Texture"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Story Text (7 Cols) */}
            <div className="md:col-span-7 text-left space-y-4 md:pl-6">
              <span className="text-[8.5px] text-[#C46A55] tracking-[0.2em] font-extrabold uppercase">FORMULATION PHILOSOPHY</span>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider text-[#2D221E]">
                Dewy, Weightless, Active
              </h2>
              <p className="text-xs sm:text-sm text-[#7A6F6A] leading-relaxed">
                We believe makeup should condition your skin. All JTX drops feature skin-nourishing active ingredients, including pure jojoba seed wax, cold-pressed rosehip extract, and high-performance humectants that protect and replenish your natural barrier hours after application.
              </p>
              <div className="pt-2">
                <span className="inline-block border-b border-[#C46A55] pb-1 text-[9px] font-bold tracking-widest text-[#C46A55] uppercase">
                  100% VEGAN & CRUELTY-FREE CERTIFIED
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Spec Sheet Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D221E]/60 backdrop-blur-xs animate-fadeIn font-sans">
          <div className="w-full max-w-lg bg-[#FAF2EE] rounded-2xl overflow-hidden shadow-2xl relative border border-[#E5DDD9]">
            <div className="h-[3px] w-full bg-[#C46A55]"></div>

            <div className="p-6 space-y-6">
              <div className="flex justify-between items-start border-b border-[#E5DDD9] pb-4">
                <div className="text-left">
                  <span className="font-sans text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">
                    {selectedProduct.designerName} | SPECIFICATION
                  </span>
                  <h2 className="font-display text-base font-bold text-[#2D221E] mt-1 uppercase">
                    {selectedProduct.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-[#7A6F6A] hover:text-[#2D221E] font-sans text-xs border border-[#E5DDD9] px-2 py-1 rounded transition-colors cursor-pointer bg-white"
                >
                  CLOSE_X
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="aspect-[3/4] rounded-lg border border-[#E5DDD9] overflow-hidden relative">
                  <CosmeticImage 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 text-left font-sans text-xs">
                  <div className="space-y-1">
                    <span className="block text-[#7A6F6A] uppercase text-[9px] tracking-wider font-bold">DESCRIPTION</span>
                    <p className="text-[#7A6F6A] leading-relaxed text-[11px]">
                      {selectedProduct.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-[#7A6F6A] uppercase text-[9px] tracking-wider font-bold">SELECT VOLUME / COLOR</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`px-3 py-1.5 border text-[9px] font-sans font-bold rounded-full transition-all cursor-pointer ${
                            selectedSize === s
                              ? 'border-[#C46A55] bg-[#C46A55]/5 text-[#C46A55]'
                              : 'border-[#E5DDD9] hover:border-gray-400 text-[#7A6F6A] bg-white'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-[#E5DDD9] pt-4 bg-[#EFE8E4]/50 -mx-6 -mb-6 p-6">
                <div className="text-left font-sans">
                  <span className="block text-[8px] text-[#7A6F6A] uppercase">ESTIMATED PRICE</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-base font-bold text-[#C46A55]">Rs. {selectedProduct.price.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    addToCart({ ...selectedProduct, size: selectedSize });
                    setSelectedProduct(null);
                    setNotification(`ADD TO BAG: ${selectedProduct.name} (Shade: ${selectedSize}) secured successfully.`);
                  }}
                  className="bg-[#C46A55] hover:bg-[#2D221E] text-white font-sans text-[11px] font-bold tracking-widest px-5 py-3 rounded-full transition-all shadow cursor-pointer uppercase"
                >
                  ADD TO BAG
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
