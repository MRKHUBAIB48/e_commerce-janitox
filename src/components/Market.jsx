import React from 'react';
import { Search, Info, TrendingUp, TrendingDown, Eye, ShoppingCart, SlidersHorizontal } from 'lucide-react';

export default function Market({ products, addToCart, activeCategory, setActiveCategory, search, setSearch, setNotification }) {
  const [hoveredProduct, setHoveredProduct] = React.useState(null);
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [sortOption, setSortOption] = React.useState('default');
  const [showFilters, setShowFilters] = React.useState(false);

  const categories = [
    { id: 'all', label: 'ALL_NODE' },
    { id: 'clothing', label: 'CYBER_WEAR' },
    { id: 'hardware', label: 'HARDWARE' },
    { id: 'modules', label: 'MODULES' },
  ];

  // Helper to filter and sort
  const filteredProducts = products
    .filter((p) => activeCategory === 'all' || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-asc') return a.price - b.price;
    if (sortOption === 'price-desc') return b.price - a.price;
    if (sortOption === 'volatility') return Math.abs(b.priceChange) - Math.abs(a.priceChange);
    return 0; // default
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Bento Grid Header / Controls */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <span className="font-mono text-xs text-[#42C9CE] uppercase tracking-widest font-semibold block mb-1">REAL-TIME INVENTORY</span>
          <h2 className="font-display text-2xl md:text-3xl font-black text-[#EFE7F0] uppercase tracking-wide">
            AVAILABLE ASSETS
          </h2>
        </div>

        {/* Filters and search wrapper */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search assets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-[#171316]/80 text-[#EFE7F0] placeholder-[#CFB2D2]/50 border border-[#9F8EB6]/20 focus:border-[#42C9CE]/50 focus:ring-1 focus:ring-[#42C9CE] rounded px-4 py-2.5 pl-10 text-xs w-60 font-mono transition-all"
            />
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#CFB2D2]/50" />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 border border-[#9F8EB6]/20 bg-[#171316] text-[#CFB2D2] hover:text-[#42C9CE] hover:border-[#42C9CE]/40 px-3 py-2.5 rounded text-xs font-mono transition-all cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>SORT_FILTER</span>
          </button>
        </div>
      </div>

      {/* Expandable filters drawer */}
      {showFilters && (
        <div className="mb-8 p-4 rounded bg-[#171316]/60 border border-[#9F8EB6]/15 flex flex-wrap gap-4 items-center animate-fadeIn">
          <div>
            <span className="block font-mono text-[10px] text-[#9F8EB6] mb-1.5 uppercase">Sort By Protocol</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-[#090708] text-[#EFE7F0] border border-[#9F8EB6]/25 rounded text-xs px-3 py-1.5 font-mono focus:border-[#42C9CE]"
            >
              <option value="default">INDEX_ORDER</option>
              <option value="price-asc">PRICE: LOW TO HIGH</option>
              <option value="price-desc">PRICE: HIGH TO LOW</option>
              <option value="volatility">VOLATILITY ORDER</option>
            </select>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#9F8EB6] mb-1.5 uppercase">Network Stats</span>
            <div className="font-mono text-xs text-[#42C9CE] bg-[#42C9CE]/5 border border-[#42C9CE]/25 px-3 py-1.5 rounded">
              NODE_FEE: 0.002 ETH // GAS: OPTIMIZED
            </div>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="flex border-b border-[#9F8EB6]/15 mb-8 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`font-display text-xs font-bold tracking-widest px-6 py-3 border-b-2 transition-all mr-2 whitespace-nowrap cursor-pointer ${
              activeCategory === cat.id
                ? 'border-[#42C9CE] text-[#42C9CE]'
                : 'border-transparent text-[#CFB2D2] hover:text-[#EFE7F0]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Bento Grid Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedProducts.map((p, index) => {
          const isHovered = hoveredProduct === p.id;
          const priceChangePercent = p.priceChange;
          const isDip = priceChangePercent < 0;

          // Render miniature inline SVG sparkline
          const drawSparkline = (points) => {
            if (!points || points.length === 0) return '';
            const width = 100;
            const height = 30;
            const min = Math.min(...points);
            const max = Math.max(...points);
            const range = max - min || 1;
            
            const coordinates = points.map((val, idx) => {
              const x = (idx / (points.length - 1)) * width;
              const y = height - ((val - min) / range) * height;
              return `${x},${y}`;
            }).join(' ');

            return (
              <svg width="100%" height="30" viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
                <polyline
                  fill="none"
                  stroke={isDip ? '#A14053' : '#42C9CE'}
                  strokeWidth="1.5"
                  points={coordinates}
                />
              </svg>
            );
          };

          return (
            <div
              key={p.id}
              className={`rounded-xl bg-[#171316] border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg relative group ${
                isHovered
                  ? 'border-[#42C9CE]/65 shadow-[0_0_15px_rgba(66,201,206,0.1)] translate-y-[-4px]'
                  : 'border-[#9F8EB6]/15 hover:border-[#42C9CE]/30'
              }`}
              onMouseEnter={() => setHoveredProduct(p.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Flashing "DIP OFFER" glowing badge if price is down */}
              {isDip && (
                <div className="absolute top-3 left-3 bg-[#A14053]/20 border border-[#A14053]/55 px-2 py-0.5 rounded text-[8px] text-[#A14053] font-mono font-bold tracking-wider uppercase animate-pulse shadow-[0_0_8px_rgba(161,64,83,0.2)]">
                  DIP OFFER: {Math.abs(priceChangePercent).toFixed(1)}% OFF
                </div>
              )}

              {/* Asset Code badge */}
              <div className="absolute top-3 right-3 font-mono text-[9px] text-[#9F8EB6] bg-[#090708] border border-[#9F8EB6]/15 px-1.5 py-0.5 rounded">
                {p.assetCode}
              </div>

              {/* Product Visual Area */}
              <div className="p-6 pt-10 pb-4 bg-gradient-to-b from-[#302235]/15 to-transparent flex flex-col items-center justify-center min-h-[160px] relative border-b border-[#9F8EB6]/5">
                
                {/* 3D simulated wireframe sphere on background */}
                <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none group-hover:opacity-6 transition-all duration-300">
                  <div className="w-24 h-24 rounded-full border border-dashed border-[#42C9CE] animate-spin"></div>
                </div>

                {/* Big Mock Cyber Icon representing product */}
                <div className={`w-20 h-20 rounded-xl border flex items-center justify-center transition-all duration-500 shadow-md ${
                  isHovered 
                    ? 'scale-105 border-[#42C9CE]/50 bg-[#42C9CE]/10 shadow-[0_0_20px_rgba(66,201,206,0.2)]' 
                    : 'border-[#9F8EB6]/20 bg-[#171316]/50'
                }`}>
                  {p.icon && React.createElement(p.icon, {
                    className: `w-10 h-10 transition-colors duration-300 ${
                      isHovered ? 'text-[#42C9CE] drop-shadow-[0_0_8px_#42C9CE]' : 'text-[#CFB2D2]'
                    }`
                  })}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-sm font-extrabold text-[#EFE7F0] tracking-wide leading-tight group-hover:text-[#42C9CE] transition-colors">
                    {p.name}
                  </h3>
                  <p className="font-sans text-[11px] text-[#CFB2D2] mt-1 leading-snug line-clamp-2">
                    {p.description}
                  </p>
                </div>

                {/* Simulated live chart and price stats */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center text-[10px] font-mono bg-[#090708]/60 p-2 rounded border border-[#9F8EB6]/10">
                    <div>
                      <span className="block text-[#9F8EB6] text-[8px] uppercase">Market Ticker</span>
                      {drawSparkline(p.priceHistory)}
                    </div>
                    <div className="text-right pl-3 flex flex-col justify-center">
                      <span className="block text-[#9F8EB6] text-[8px] uppercase">Change</span>
                      <span className={`font-bold flex items-center justify-end ${
                        isDip ? 'text-[#A14053] text-glow-pink' : 'text-[#42C9CE] text-glow-cyan'
                      }`}>
                        {isDip ? <TrendingDown className="w-3 h-3 mr-0.5" /> : <TrendingUp className="w-3 h-3 mr-0.5" />}
                        {isDip ? '' : '+'}{priceChangePercent.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <span className="block font-mono text-[9px] text-[#9F8EB6]">CURRENT PRICE</span>
                      <span className="font-mono text-base font-bold text-[#42C9CE] text-glow-cyan">
                        ${p.price.toFixed(2)}
                      </span>
                    </div>
                    
                    {/* Simulated stock level bar */}
                    <div className="text-right w-1/2">
                      <div className="flex justify-between items-center text-[8px] font-mono text-[#9F8EB6] mb-0.5">
                        <span>STOCK LIMIT</span>
                        <span>{p.stock} units</span>
                      </div>
                      <div className="w-full h-1 bg-[#302235] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#9F8EB6] to-[#42C9CE] rounded-full"
                          style={{ width: `${(p.stock / 50) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-[#9F8EB6]/10 bg-[#171316]/90 p-4 grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSelectedProduct(p)}
                  className="flex items-center justify-center space-x-1 border border-[#9F8EB6]/20 hover:border-[#9F8EB6]/40 hover:bg-[#302235]/20 text-[#CFB2D2] hover:text-[#EFE7F0] rounded py-2 text-[10px] font-mono tracking-wider transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>SPEC_SHEET</span>
                </button>

                <button
                  onClick={() => {
                    addToCart(p);
                    setNotification({
                      show: true,
                      message: `ASSET ENCRYPTED: Added ${p.name} to checkout buffer at $${p.price.toFixed(2)}.`,
                      type: 'success'
                    });
                  }}
                  className="flex items-center justify-center space-x-1 bg-[#42C9CE]/15 hover:bg-[#42C9CE] border border-[#42C9CE]/45 text-[#42C9CE] hover:text-[#090708] rounded py-2 text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer shadow-[0_0_10px_rgba(66,201,206,0.05)] hover:shadow-[0_0_12px_rgba(66,201,206,0.3)]"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>SECURE_CART</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090708]/85 backdrop-blur-md animate-fadeIn">
          <div 
            className="w-full max-w-lg rounded-2xl border border-[#42C9CE]/40 bg-[#171316] overflow-hidden shadow-2xl relative"
            style={{ boxShadow: '0 0 35px rgba(66, 201, 206, 0.2)' }}
          >
            {/* Top scanning bar on modal */}
            <div className="h-[2px] w-full bg-[#42C9CE] shadow-[0_0_10px_#42C9CE] animate-pulse"></div>

            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex justify-between items-start border-b border-[#9F8EB6]/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] text-[#42C9CE] tracking-wider uppercase">SPECIFICATION SHEET</span>
                  <h2 className="font-display text-xl font-extrabold text-[#EFE7F0] tracking-wide">{selectedProduct.name}</h2>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-[#9F8EB6] hover:text-[#42C9CE] font-mono text-xs border border-[#9F8EB6]/20 hover:border-[#42C9CE]/30 px-2 py-1 rounded bg-[#090708]/60 transition-colors cursor-pointer"
                >
                  CLOSE_X
                </button>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="aspect-square rounded-xl border border-[#9F8EB6]/15 bg-[#302235]/15 flex items-center justify-center relative p-6">
                  {selectedProduct.icon && React.createElement(selectedProduct.icon, {
                    className: "w-20 h-20 text-[#42C9CE] drop-shadow-[0_0_10px_rgba(66,201,206,0.4)]"
                  })}
                  <div className="absolute bottom-2 left-2 font-mono text-[9px] text-[#9F8EB6]">
                    NODE_REF: {selectedProduct.assetCode}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="block font-mono text-[9px] text-[#9F8EB6] uppercase">Asset Description</span>
                    <p className="font-sans text-xs text-[#CFB2D2] leading-relaxed">
                      {selectedProduct.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-[#9F8EB6]/15 pt-3 font-mono text-[10px]">
                    <div>
                      <span className="block text-[#9F8EB6] uppercase text-[8px]">Network Tier</span>
                      <span className="font-bold text-[#EFE7F0]">{selectedProduct.tier}</span>
                    </div>
                    <div>
                      <span className="block text-[#9F8EB6] uppercase text-[8px]">Index Weight</span>
                      <span className="font-bold text-[#EFE7F0]">{selectedProduct.weight || '1.2x'}</span>
                    </div>
                    <div>
                      <span className="block text-[#9F8EB6] uppercase text-[8px]">Gas Required</span>
                      <span className="font-bold text-[#42C9CE]">0.001 ETH</span>
                    </div>
                    <div>
                      <span className="block text-[#9F8EB6] uppercase text-[8px]">Price Status</span>
                      <span className={`font-bold ${selectedProduct.priceChange < 0 ? 'text-[#A14053]' : 'text-[#42C9CE]'}`}>
                        {selectedProduct.priceChange < 0 ? 'DIP LOW' : 'BULLISH'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer pricing info */}
              <div className="flex justify-between items-center border-t border-[#9F8EB6]/10 pt-4 bg-[#090708]/30 -mx-6 -mb-6 p-6">
                <div>
                  <span className="block font-mono text-[10px] text-[#9F8EB6]">LIQUIDITY VALUE</span>
                  <span className="font-mono text-xl font-bold text-[#42C9CE]">${selectedProduct.price.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                    setNotification({
                      show: true,
                      message: `ASSET ENCRYPTED: Added ${selectedProduct.name} to checkout buffer.`,
                      type: 'success'
                    });
                  }}
                  className="bg-[#42C9CE] text-[#090708] hover:bg-[#42C9CE]/85 font-display text-xs font-bold tracking-widest px-5 py-3.5 rounded transition-all shadow-[0_0_15px_rgba(66,201,206,0.35)] cursor-pointer"
                >
                  SECURE VALUE NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}
