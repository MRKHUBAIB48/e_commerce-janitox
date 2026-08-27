import React from 'react';
import { ShoppingBag, Search, User, Heart, Menu, X } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, cart, setWishlistOpen, search, setSearch, isInsideHero }) {
  const cartItemCount = cart ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'new-arrivals', label: 'New Arrival' },
    { id: 'women', label: 'Women' },
    { id: 'kids', label: 'Kids' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <header className={`w-full font-sans transition-all duration-300 relative z-50 ${
      isInsideHero 
        ? 'bg-transparent text-white border-none' 
        : 'bg-[#2D221E] text-white rounded-[24px] border border-[#3D322E]'
    }`}>
      
      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Mobile hamburger menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#E9B949] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Left: Cosmetics Catalog Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`font-sans text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                  activeTab === item.id 
                    ? 'text-[#E9B949]' 
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Center: Brand Custom SVG Logo (Gold for dark look) */}
          <div 
            onClick={() => setActiveTab('catalog')} 
            className="flex items-center space-x-2 select-none cursor-pointer hover:opacity-90 transition-opacity"
          >
            <svg className="w-5.5 h-5.5 text-[#E9B949]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 21c-4.418 0-8-3.582-8-8 0-4.5 4-8.5 8-11 4 2.5 8 6.5 8 11 0 4.418-3.582 8-8 8z" />
              <path d="M12 6a7 7 0 0 0-4 6" strokeDasharray="1.5 1.5" />
            </svg>
            <div className="flex flex-col items-start leading-none text-left">
              <span className="font-display text-base sm:text-lg font-extrabold tracking-[0.2em] text-white uppercase">
                JANITOX
              </span>
              <span className="text-[6px] font-sans tracking-[0.4em] font-semibold text-[#E9B949] uppercase mt-0.5 ml-0.5">
                BEAUTY & GLOW
              </span>
            </div>
          </div>

          {/* Right: Search + Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Search Input widget */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search beauty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white/10 text-xs text-white placeholder-white/40 border border-white/15 focus:border-[#E9B949] focus:bg-white/20 rounded-full py-1.5 px-4 pl-9 w-44 outline-none transition-all font-sans"
              />
              <Search className="absolute left-3.5 top-2.5 w-3.5 h-3.5 text-white/50" />
            </div>

            {/* Profile */}
            <button 
              onClick={() => setActiveTab('profile')}
              className={`p-1.5 transition-colors cursor-pointer ${activeTab === 'profile' ? 'text-white' : 'text-white/75 hover:text-white'}`}
            >
              <User className="w-4.5 h-4.5" />
            </button>



            {/* Shopping Bag Capsule Button (Matching Waybetter Mockup) */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="flex items-center space-x-2 bg-white/10 text-white hover:bg-white/20 rounded-full px-4 py-2 border border-white/20 cursor-pointer transition-all text-xs font-bold font-sans uppercase tracking-wider"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">CART</span>
              {cartItemCount > 0 && (
                <span className="bg-[#E9B949] text-[#2D221E] font-sans text-[8.5px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full shadow-sm ml-1.5">
                  {cartItemCount}
                </span>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#2D221E] py-3 px-4 space-y-1 shadow-md animate-fadeIn font-sans rounded-b-2xl">
          {/* Mobile search bar */}
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search beauty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white/15 text-xs text-white placeholder-white/40 border border-white/10 focus:border-[#E9B949] rounded-full py-2 px-4 pl-9 w-full outline-none"
            />
            <Search className="absolute left-3.5 top-2.5 w-3.5 h-3.5 text-white/50" />
          </div>

          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2.5 font-bold text-xs uppercase tracking-widest rounded transition-colors ${
                activeTab === item.id
                  ? 'text-[#E9B949] bg-white/5'
                  : 'text-white/70 hover:text-[#E9B949] hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
