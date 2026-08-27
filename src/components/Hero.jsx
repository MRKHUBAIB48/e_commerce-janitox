import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero({ activeTab, setActiveTab }) {
  // Define dynamic content based on activeTab
  const getHeroData = () => {
    if (activeTab === 'kids') {
      return {
        badge: 'NEW KIDS COLLECTION',
        titleLine1: 'GENTLE',
        titleLine2: 'MEETS',
        titleLine3: 'CARE',
        subtitle: '100% PEDIATRIC SAFE AND TEAR-FREE FORMULAS',
        modelImg: '/kids_hero_model.png?v=2',
        quote: "SO GENTLE AND FRAGRANCE-FREE. MY BABY'S SKIN RISES CALM AND SOOTHED EVERY SINGLE DAY!",
        secondaryImg: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?w=400',
        collabs: ['JTX BABY LABS', 'ORGANIC CERTIFIED', 'HYPOALLERGENIC SAFE']
      };
    }

    if (activeTab === 'women') {
      return {
        badge: 'NEW WOMEN COLLECTION',
        titleLine1: 'BEAUTY',
        titleLine2: 'MEETS',
        titleLine3: 'GLOW',
        subtitle: 'SATURATED ORGANIC LIP OILS AND HYDRATING SKIN TINTS',
        modelImg: '/women_hero_model.png',
        quote: "THE SILK LIP GLOW OIL FEELS SO WEIGHTLESS AND DEWY. MY ABSOLUTE GO-TO BEAUTY SHADE!",
        secondaryImg: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
        collabs: ['JTX BOTANICAL LABS', 'VEGAN ASSOCIATIONS', 'DERMA-TESTED CREATIVE']
      };
    }

    if (activeTab === 'new-arrivals') {
      return {
        badge: 'NEW SEASON ARRIVALS',
        titleLine1: 'FRESH',
        titleLine2: 'MEETS',
        titleLine3: 'NEW',
        subtitle: 'DISCOVER OUR LATEST DROPS AND SCIENTIFICALLY BACKED SKINCARE ESSENTIALS',
        modelImg: '/new_arrivals_hero.png',
        quote: "DISCOVER THE REVOLUTIONARY SKIN CARE RELEASES. SPECIALLY CURATED FOR YOU.",
        secondaryImg: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400',
        collabs: ['JTX ADVANCED LABS', 'NEWLY RELEASED FORMULAS', 'CLINICALLY PROVEN RESULTS']
      };
    }

    // Default: 'catalog' (Lobby / Shop All)
    return {
      badge: 'NEW COLLECTION',
      titleLine1: 'STYLE',
      titleLine2: 'MEETS',
      titleLine3: 'ENERGY',
      subtitle: 'STAY RADIANT WITHOUT HAVING TO FEAR SKIN DEHYDRATION',
      modelImg: '/generated_lobby_girl_transparent.png?v=4', // 3d model update
      quote: "JTX HYDRA-SERUM IS THE MOST COMFORTABLE FORMULA I'VE EVER APPLIED. WELL DONE TEAM JTX!",
      secondaryImg: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400',
      collabs: ['JTX CREATIVE LABS', 'ORGANIC INGREDIENTS', 'BOTANICAL PAYLOADS']
    };
  };

  const data = getHeroData();

  return (
    <div className="relative font-sans text-white select-none pt-2 pb-8 sm:pb-10 px-6 sm:px-10 min-h-[400px] lg:min-h-[420px] flex items-center overflow-visible bg-dark rounded-[32px]">
      
      {/* Decorative background grid lines (from mockup) */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="w-[1px] h-full bg-[#E9B949] ml-1/4"></div>
        <div className="w-[1px] h-full bg-[#E9B949] ml-2/4"></div>
        <div className="w-[1px] h-full bg-[#E9B949] ml-3/4"></div>
      </div>

      {/* 12-Column Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full z-10 relative">
        
        {/* Left Side: Slogan, Title, Subtitle, Explore Button (7 Cols) */}
        <div className="lg:col-span-7 text-left space-y-4 lg:space-y-5 z-20">
          
          {/* Badge */}
          <div className="inline-block border border-white/20 px-3 py-0.5 rounded-full text-[9px] font-bold tracking-widest uppercase bg-white/5 animate-fadeIn">
            {data.badge}
          </div>

          {/* Huge Display Yellow Typography */}
          <div className="space-y-0.5 font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-[#E9B949] uppercase animate-fadeIn">
            <h1 className="block">{data.titleLine1}</h1>
            <h1 className="block">{data.titleLine2}</h1>
            <h1 className="block flex items-center">
              <span>{data.titleLine3}</span>
              {activeTab === 'catalog' && (
                <svg className="w-8 h-8 lg:w-12 lg:h-12 ml-2 text-white fill-white inline-block animate-pulse" viewBox="0 0 24 24">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              )}
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-[11px] tracking-widest text-white/70 uppercase max-w-xs leading-relaxed">
            {data.subtitle}
          </p>

          {/* Explore Now Button */}
          <div className="pt-1">
            <button
              onClick={() => {
                const el = document.getElementById('catalog-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex items-center justify-between bg-white text-[#2D221E] hover:bg-[#E9B949] hover:text-[#2D221E] font-bold text-[11px] tracking-wildest px-5 py-3 rounded-lg transition-all cursor-pointer shadow-md w-44 uppercase"
            >
              <span>EXPLORE NOW</span>
              <div className="w-5 h-5 rounded-full bg-[#2D221E] text-white flex items-center justify-center group-hover:bg-[#2D221E] transition-colors">
                <ArrowRight className="w-3 h-3" />
              </div>
            </button>
          </div>

        </div>

        {/* Right Side: Shopping Model Cutout & Graphic Layers (5 Cols) */}
        <div className="lg:col-span-5 flex justify-center items-center z-20 h-[340px] lg:h-[400px] xl:h-[430px] relative select-none">
          
          {/* Main graphic container with absolute position helper */}
          <div className="relative w-full h-full flex justify-center items-end overflow-visible">
            
            {/* Background Graphic Circles - Rendered ONLY on Catalog/Lobby tab */}
            {activeTab === 'catalog' && (
              <>
                {/* Background Graphic Circle 1: Soft Gold/Peach (Back Left) - Scaled Down */}
                <div className="absolute w-28 h-28 lg:w-36 lg:h-36 rounded-full bg-gradient-to-tr from-[#E9B949] to-[#D57E6F] opacity-90 blur-[1px] -left-6 lg:-left-10 top-16 -z-10 animate-pulse" style={{ animationDuration: '4s' }}></div>
                
                {/* Background Graphic Circle 2: Soft Cream/Peach (Back Center) - Scaled Down */}
                <div className="absolute w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gradient-to-tr from-[#FAF2EE]/60 to-[#D57E6F] opacity-90 blur-[1px] left-8 lg:left-12 top-4 -z-10"></div>
                
                {/* Background Graphic Circle 3: Dusty Rose/Peach (Back Right) - Scaled Down */}
                <div className="absolute w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-gradient-to-tr from-[#C46A55] to-[#D57E6F] opacity-95 blur-[1px] right-1 lg:right-4 top-12 -z-10"></div>
              </>
            )}

            {/* Main Shopping Model Cutout PNG - Scaled Up to h-[96%] */}
            <img 
              src={activeTab === 'catalog' ? '/shopping_girl_transparent.png?v=3' : data.modelImg} 
              alt="Model Feature"
              className={`w-auto object-contain object-bottom hover:scale-[1.02] transition-transform duration-500 z-10 ${
                activeTab === 'new-arrivals' ? 'h-[130%] lg:h-[150%] xl:h-[160%] origin-bottom' : 'h-[96%]'
              }`}
            />

          </div>

        </div>



      </div>

    </div>
  );
}
