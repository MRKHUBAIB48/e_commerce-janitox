import React from 'react';
import { Eye, ShoppingCart, Heart, Shield, Check, Droplet, Sun } from 'lucide-react';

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
        <span className="text-[7.5px] uppercase tracking-wider font-bold opacity-45 truncate">{alt}</span>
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

export default function KidsPage({ products, addToCart, setNotification }) {
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [selectedSize, setSelectedSize] = React.useState('');

  React.useEffect(() => {
    if (selectedProduct) {
      setSelectedSize(selectedProduct.sizes[0]);
    }
  }, [selectedProduct]);

  // Filter products for Kids category
  const kidsProducts = products.filter(p => p.category === 'kids');

  return (
    <div className="bg-[#FAF2EE] text-[#2D221E] font-sans">
      
      {/* 1. SOFT CHARMING BANNER (Rounded hand-drawn vibe) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-[#FAF6F4] border border-[#E5DDD9] rounded-[32px] overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-8 sm:p-12 text-left relative shadow-sm">
          
          <div className="md:col-span-7 space-y-6">
            <span className="inline-block bg-[#D57E6F]/10 border border-[#D57E6F]/20 text-[#D57E6F] px-3.5 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase">
              🧸 Pediatrician Approved
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#2D221E] leading-tight">
              Gentle Care for<br />
              <span className="text-[#C46A55]">Baby Soft Skin</span>.
            </h1>
            <p className="text-xs sm:text-sm text-[#7A6F6A] max-w-md leading-relaxed">
              Formulated with ultra-pure colloidal oats, cold-pressed calendula oil, and soothing chamomile extracts. 100% hypoallergenic and tear-free.
            </p>
            <div className="flex space-x-3 text-[10px] font-bold text-[#C46A55]">
              <span className="flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Fragrance-Free</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Cruelty-Free</span>
              </span>
            </div>
          </div>

          <div className="md:col-span-5 aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5DDD9] relative">
            <img 
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600" 
              alt="Baby massage oil"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D221E]/15 to-transparent"></div>
          </div>

        </div>
      </div>

      {/* 2. GENTLE GUARANTEES GRID (Certifications) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-[#FAF6F4] border border-[#E5DDD9] p-5 rounded-2xl text-left space-y-2">
            <Shield className="w-5 h-5 text-[#C46A55]" />
            <h3 className="font-display text-[11px] font-bold uppercase tracking-wider">Hypoallergenic</h3>
            <p className="text-[10px] text-[#7A6F6A] leading-relaxed">Tested on sensitive skin metrics to prevent redness.</p>
          </div>
          <div className="bg-[#FAF6F4] border border-[#E5DDD9] p-5 rounded-2xl text-left space-y-2">
            <Droplet className="w-5 h-5 text-[#C46A55]" />
            <h3 className="font-display text-[11px] font-bold uppercase tracking-wider">Tear-Free</h3>
            <p className="text-[10px] text-[#7A6F6A] leading-relaxed">Soap-free formulations gentle on child eye coordinates.</p>
          </div>
          <div className="bg-[#FAF6F4] border border-[#E5DDD9] p-5 rounded-2xl text-left space-y-2">
            <Sun className="w-5 h-5 text-[#C46A55]" />
            <h3 className="font-display text-[11px] font-bold uppercase tracking-wider">Colloidal Oat Base</h3>
            <p className="text-[10px] text-[#7A6F6A] leading-relaxed">Locks in crucial moisture and calms eczema itchiness.</p>
          </div>
          <div className="bg-[#FAF6F4] border border-[#E5DDD9] p-5 rounded-2xl text-left space-y-2">
            <Shield className="w-5 h-5 text-[#C46A55]" />
            <h3 className="font-display text-[11px] font-bold uppercase tracking-wider">Pediatric Approved</h3>
            <p className="text-[10px] text-[#7A6F6A] leading-relaxed">Clinically screened by leading dermatologists.</p>
          </div>
        </div>
      </div>

      {/* 3. PRODUCT CATALOG LIST (Kids safe items) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">GENTLE CATALOG DROPS</span>
          <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
            Soft Formulations
          </h2>
          <p className="text-xs text-[#7A6F6A] max-w-sm mx-auto">
            100% plant-based organic cleansers and protective creams.
          </p>
        </div>

        {/* Catalog grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {kidsProducts.map((p) => {
            const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
            return (
              <div 
                key={p.id} 
                className="bg-white border border-[#E5DDD9] p-4 rounded-3xl shadow-xs flex flex-col justify-between group hover:border-[#C46A55] transition-all duration-300"
              >
                <div className="aspect-square rounded-2xl overflow-hidden relative border border-[#E5DDD9] bg-[#EFE8E4]/20">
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

                  {/* Hover Overlay */}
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

                <div className="pt-4 text-left space-y-1.5">
                  <span className="block text-[8px] font-extrabold text-[#D57E6F] tracking-widest uppercase">
                    {p.designerName}
                  </span>
                  <h3 className="font-display text-[11.5px] font-extrabold text-[#2D221E] leading-tight uppercase">
                    {p.name}
                  </h3>
                  <div className="flex justify-between items-baseline text-[11px] font-sans pt-1 border-t border-[#E5DDD9]/65 pt-2">
                    <span className="font-bold text-[#C46A55]">Rs. {p.price.toLocaleString()}</span>
                    <span className="text-[8.5px] text-[#7A6F6A]">{p.sizes[0]}</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* 4. KIDS DIARY ROUTINE BUILDER */}
      <div className="border-t border-[#E5DDD9] py-16 bg-[#FAF6F4]">
        <div className="max-w-4xl mx-auto px-4 text-left space-y-8">
          <div className="text-center space-y-2 border-b border-[#E5DDD9] pb-4">
            <span className="text-[8.5px] text-[#C46A55] tracking-[0.2em] font-extrabold uppercase">DAILY PROTECTION</span>
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-[#2D221E]">
              Simple Three-Step Baby Routine
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-2.5">
              <div className="w-7 h-7 rounded-full bg-[#C46A55] text-white flex items-center justify-center text-xs font-bold font-mono">
                01
              </div>
              <h3 className="font-display text-[11.5px] font-bold uppercase tracking-wider">Cleanse & Wash</h3>
              <p className="text-[10px] text-[#7A6F6A] leading-relaxed">
                Use the tear-free Oats Baby Cleansing Wash in warm water to gently melt away skin impurities without stripping moisture.
              </p>
            </div>
            <div className="space-y-2.5">
              <div className="w-7 h-7 rounded-full bg-[#C46A55] text-white flex items-center justify-center text-xs font-bold font-mono">
                02
              </div>
              <h3 className="font-display text-[11.5px] font-bold uppercase tracking-wider">Massage & Calm</h3>
              <p className="text-[10px] text-[#7A6F6A] leading-relaxed">
                Gently massage baby cheeks and limbs using the Chamomile Massage Oil to relax muscles and calm dry patches.
              </p>
            </div>
            <div className="space-y-2.5">
              <div className="w-7 h-7 rounded-full bg-[#C46A55] text-white flex items-center justify-center text-xs font-bold font-mono">
                03
              </div>
              <h3 className="font-display text-[11.5px] font-bold uppercase tracking-wider">Nourish & Shield</h3>
              <p className="text-[10px] text-[#7A6F6A] leading-relaxed">
                Seal the skin barrier by applying a thin layer of Sensitive Hydra-Cream to dry spots to prevent chapping.
              </p>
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
                    {selectedProduct.designerName} | INGREDIENTS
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
                <div className="aspect-square rounded-lg border border-[#E5DDD9] overflow-hidden relative">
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
                    <span className="block text-[#7A6F6A] uppercase text-[9px] tracking-wider font-bold">AVAILABLE SIZE</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3.5 py-1.5 border border-[#C46A55] bg-[#C46A55]/5 text-[#C46A55] text-[9.5px] font-sans font-bold rounded-full">
                        {selectedSize}
                      </span>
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
                    setNotification(`ADD TO BAG: ${selectedProduct.name} secured successfully.`);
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
