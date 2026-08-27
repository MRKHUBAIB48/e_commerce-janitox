import React from 'react';
import { Eye, ShoppingCart } from 'lucide-react';

// Reusable Cosmetic Image component with automatic dewy gradient fallback
function CosmeticImage({ src, alt, className }) {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);
  
  if (failed || !src) {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF2EE] to-[#EFE8E4] text-[#C46A55] p-4 text-center select-none ${className}`}>
        <svg className="w-7 h-7 opacity-35 mb-2 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 21c-4.418 0-8-3.582-8-8 0-4.5 4-8.5 8-11 4 2.5 8 6.5 8 11 0 4.418-3.582 8-8 8z" />
        </svg>
        <span className="text-[7.5px] uppercase tracking-widest font-extrabold opacity-40 leading-snug truncate max-w-[130px]">{alt}</span>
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

export default function Features({ 
  products, 
  addToCart, 
  activeCategory, 
  setActiveCategory, 
  search, 
  setNotification 
}) {
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [selectedSize, setSelectedSize] = React.useState('');
  const [sortOption, setSortOption] = React.useState('default');

  // Sync selected size with product default on modal open
  React.useEffect(() => {
    if (selectedProduct) {
      setSelectedSize(selectedProduct.sizes[0]);
    }
  }, [selectedProduct]);

  const categories = [
    { id: 'all', label: 'Lobby' },
    { id: 'lips', label: 'Lips Glow' },
    { id: 'skincare', label: 'Skincare' },
    { id: 'face', label: 'Face Glow' },
  ];

  // Filters & Sorting logic
  const filteredProducts = products
    .filter((p) => activeCategory === 'all' || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.designerName.toLowerCase().includes(search.toLowerCase()));

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-asc') return a.price - b.price;
    if (sortOption === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div id="catalog-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans text-[#2D221E] bg-[#FAF2EE]">
      
      {/* Category Navigation Tabs */}
      <div className="flex border-b border-[#E5DDD9] overflow-x-auto pb-0.5 justify-center scrollbar-none mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`font-display text-[11px] font-bold tracking-widest px-5 py-3.5 border-b-2 transition-all mr-2 whitespace-nowrap cursor-pointer uppercase ${
              activeCategory === cat.id
                ? 'border-[#C46A55] text-[#C46A55]'
                : 'border-transparent text-[#7A6F6A] hover:text-[#2D221E]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid Filter Subtitle */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 text-left border-b border-[#E5DDD9] pb-3 text-xs">
        <span className="font-display italic text-[#7A6F6A]">
          Showing {sortedProducts.length} aesthetic beauty items
        </span>

        {/* Simple Sort option */}
        <div className="flex items-center space-x-2 font-sans text-xs">
          <span className="text-[#7A6F6A]">Sort:</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="bg-[#EFE8E4] text-[#2D221E] border border-[#E5DDD9] rounded-full px-3 py-1 outline-none text-xs"
          >
            <option value="default">Default Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Catalog Grid — vertical cards matching design reference */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {sortedProducts.map((p) => {
          const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
          const BADGE_COLORS = {
            default: 'bg-[#C46A55] text-white',
            skincare: 'bg-[#C46A55] text-white',
            lips: 'bg-[#2D221E] text-white',
            face: 'bg-[#C46A55] text-white',
            kids: 'bg-[#E9B949] text-[#2D221E]',
          };
          return (
            <div
              key={p.id}
              className="group flex flex-col bg-white border-2 border-[#E5DDD9] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-[#2D221E] transition-all duration-300 cursor-pointer"
            >
              {/* Image area */}
              <div className="relative aspect-square overflow-hidden bg-[#FAF2EE]">
                <CosmeticImage
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Badge top-left */}
                {p.originalPrice > p.price && (
                  <div className={`absolute top-3 left-3 text-[9px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase ${BADGE_COLORS[p.category] || BADGE_COLORS.default}`}>
                    {discountPercent}% OFF
                  </div>
                )}

                {/* Category chip top-right */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm border border-[#E5DDD9] text-[#2D221E] text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
                  {p.category}
                </div>

                {/* Quick view on hover */}
                <div className="absolute inset-0 bg-[#2D221E]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => setSelectedProduct(p)}
                    className="bg-white text-[#2D221E] hover:bg-[#2D221E] hover:text-white text-[9px] font-black tracking-widest px-4 py-2 rounded-full uppercase transition-all duration-200 shadow-lg"
                  >
                    <Eye className="w-3 h-3 inline mr-1" /> Quick View
                  </button>
                </div>
              </div>

              {/* Card body */}
              <div className="p-4 flex flex-col flex-1">
                {/* Shade label */}
                <span className="block text-[8px] font-black tracking-widest text-[#7A6F6A] uppercase mb-1">
                  {p.sizes && p.sizes[0]}
                </span>

                {/* Product name */}
                <h4 className="font-black text-sm text-[#2D221E] leading-tight mb-1">
                  {p.name}
                </h4>

                {/* Tagline / description short */}
                <p className="text-[#7A6F6A] text-[10px] leading-snug mb-3 line-clamp-2 flex-1">
                  {p.description ? p.description.slice(0, 60) + '…' : p.designerName}
                </p>

                {/* Star rating */}
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className="w-3 h-3" viewBox="0 0 24 24" fill={i <= 4 ? '#C46A55' : 'none'} stroke="#C46A55" strokeWidth="2">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-[9px] text-[#7A6F6A] font-semibold">(128)</span>
                </div>

                {/* Price row */}
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-base font-black text-[#C46A55]">Rs. {p.price.toLocaleString()}</span>
                  {p.originalPrice > p.price && (
                    <span className="text-[11px] text-[#B8ADA9] line-through">Rs. {p.originalPrice.toLocaleString()}</span>
                  )}
                </div>

                {/* ADD TO BAG button */}
                <button
                  onClick={() => {
                    addToCart(p);
                    setNotification(`${p.name} added to bag!`);
                  }}
                  className="w-full bg-[#2D221E] hover:bg-[#C46A55] text-white text-[10px] font-black tracking-widest uppercase py-3 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          );
        })}
      </div>


      {/* Cosmetics Spec Sheet Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D221E]/60 backdrop-blur-xs animate-fadeIn font-sans">
          <div className="w-full max-w-lg bg-[#FAF2EE] rounded-2xl overflow-hidden shadow-2xl relative border border-[#E5DDD9]">
            {/* Top Dusty Rose indicator */}
            <div className="h-[3px] w-full bg-[#C46A55]"></div>

            <div className="p-6 space-y-6">
              
              {/* Header */}
              <div className="flex justify-between items-start border-b border-[#E5DDD9] pb-4">
                <div className="text-left">
                  <span className="font-sans text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">
                    {selectedProduct.designerName} | INGREDIENTS SHEET
                  </span>
                  <h2 className="font-display text-base font-bold text-[#2D221E] tracking-wide mt-1">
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

              {/* Grid content */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="aspect-[3/4] rounded-lg border border-[#E5DDD9] overflow-hidden relative">
                  <CosmeticImage 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 font-mono text-[8px] text-[#FAF2EE] bg-[#2D221E]/80 px-1.5 py-0.5 rounded border border-[#E5DDD9]">
                    CODE: {selectedProduct.assetCode}
                  </div>
                </div>

                <div className="space-y-4 text-left font-sans text-xs">
                  <div className="space-y-1">
                    <span className="block text-[#7A6F6A] uppercase text-[9px] tracking-wider font-bold">PRODUCT DESCRIPTION</span>
                    <p className="text-[#7A6F6A] leading-relaxed text-[11px]">
                      {selectedProduct.description}
                    </p>
                  </div>

                  {/* Shade Selection / Bottle Size */}
                  <div className="space-y-1.5">
                    <span className="block text-[#7A6F6A] uppercase text-[9px] tracking-wider font-bold">SELECT SHADE / VOLUME</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`px-3 py-1.5 border text-[9px] font-sans font-bold rounded-full transition-all cursor-pointer ${
                            selectedSize === s
                              ? 'border-[#C46A55] bg-[#C46A55]/5 text-[#C46A55] shadow-xs'
                              : 'border-[#E5DDD9] hover:border-gray-400 text-[#7A6F6A] bg-white'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 border-t border-[#E5DDD9] pt-3 text-[10px]">
                    <div>
                      <span className="block text-[#7A6F6A] uppercase text-[7.5px]">Ingredients</span>
                      <span className="font-bold text-[#2D221E] truncate block max-w-[120px]">{selectedProduct.fabric || 'Organic Carrier Oils'}</span>
                    </div>
                    <div>
                      <span className="block text-[#7A6F6A] uppercase text-[7.5px]">Coverage / Vibe</span>
                      <span className="font-bold text-[#2D221E]">{selectedProduct.fit || 'Dewy Finish'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing Footer */}
              <div className="flex justify-between items-center border-t border-[#E5DDD9] pt-4 bg-[#EFE8E4]/50 -mx-6 -mb-6 p-6">
                <div className="text-left font-sans">
                  <span className="block text-[8px] text-[#7A6F6A] uppercase">ESTIMATED PRICE</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-base font-bold text-[#C46A55]">Rs. {selectedProduct.price.toLocaleString()}</span>
                    {selectedProduct.originalPrice > selectedProduct.price && (
                      <span className="text-[#7A6F6A] line-through text-[10px]">Rs. {selectedProduct.originalPrice.toLocaleString()}</span>
                    )}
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
