import React, { useState } from "react";
import { Sparkles, Star, Zap, Shield, Leaf, Clock } from "lucide-react";

const NEW_ARRIVALS_PRODUCTS = [
  { id: "na1", name: "VELVET HYDRA SERUM", tagline: "Instant skin plumping formula", price: "Rs. 3,200", originalPrice: "Rs. 4,500", badge: "JUST IN", stars: 4.9, reviews: 128, image: "/velvet_hydra_serum.jpg?v=2", shade: "Universal", category: "Skincare" },
  { id: "na2", name: "SILK LIP OIL GLOSS", tagline: "Cherry seed and squalane blend", price: "Rs. 1,800", originalPrice: "Rs. 2,400", badge: "BESTSELLER", stars: 5.0, reviews: 312, image: "/silk_lip_oil_gloss.jpg?v=2", shade: "6 Shades", category: "Lips" },
  { id: "na3", name: "DEWY GLOW PRIMER", tagline: "Zero-pore, luminous base", price: "Rs. 2,600", originalPrice: "Rs. 3,200", badge: "NEW", stars: 4.8, reviews: 95, image: "/dewy_glow_primer.jpg?v=2", shade: "Translucent", category: "Face" },
  { id: "na4", name: "ROSE CLOUD MIST", tagline: "Bulgarian rose water toner", price: "Rs. 2,200", originalPrice: "Rs. 2,900", badge: "TRENDING", stars: 4.9, reviews: 204, image: "/rose_cloud_mist.jpg?v=2", shade: "Rose Mist", category: "Skincare" },
];

const PROMISES = [
  { icon: Leaf, title: "Clean Formula", desc: "Free from sulfates, parabens and mineral oils" },
  { icon: Shield, title: "Derma Tested", desc: "Clinically tested on all skin types" },
  { icon: Zap, title: "Fast Results", desc: "Visible glow within 7 days, guaranteed" },
  { icon: Clock, title: "Limited Drop", desc: "Seasonal quantities - stock runs out fast" },
];

function StarRating({ value }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={12} fill={i <= Math.round(value) ? "#C46A55" : "transparent"} stroke="#C46A55" />
      ))}
    </div>
  );
}

export default function NewArrivals({ addToCart, setNotification }) {
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleAdd = (product) => {
    if (addToCart) addToCart({ ...product, price: parseInt(product.price.replace(/\D/g, "")), quantity: 1, sizes: [product.shade] });
    if (setNotification) setNotification(product.name + " added to bag!");
  };

  return (
    <div className="bg-[#FAF2EE] text-[#2D221E] font-sans">


      {/* PROMISE STRIP */}
      <section className="bg-[#FAF2EE] border-y border-[#C46A55]/15 py-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {PROMISES.map(p => { const Icon = p.icon; return (
            <div key={p.title} className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C46A55]/10 flex items-center justify-center text-[#C46A55] shrink-0"><Icon size={22} /></div>
              <div>
                <div className="font-bold text-sm">{p.title}</div>
                <div className="text-[#2D221E]/55 text-xs leading-snug">{p.desc}</div>
              </div>
            </div>
          ); })}
        </div>
      </section>

      {/* FEATURED DROPS GRID */}
      <section id="na-products" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[#C46A55] text-xs font-bold tracking-widest uppercase mb-3"><Sparkles size={12} /> Fresh This Season</div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">THIS SEASON&apos;S<br />FEATURED DROPS</h2>
          </div>
          <p className="text-[#2D221E]/55 text-base leading-relaxed max-w-sm">Handpicked from our labs. Every formula is a statement. Shop before quantities run out.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEW_ARRIVALS_PRODUCTS.map(product => (
            <div key={product.id} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer" onMouseEnter={() => setHoveredCard(product.id)} onMouseLeave={() => setHoveredCard(null)}>
              <div className="absolute top-4 left-4 z-10">
                <span className={"text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full uppercase " + (product.badge === "BESTSELLER" ? "bg-[#2D221E] text-white" : product.badge === "TRENDING" ? "bg-amber-400 text-[#2D221E]" : "bg-[#C46A55] text-white")}>{product.badge}</span>
              </div>
              <div className="relative h-64 overflow-hidden bg-[#FAF6F4]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-[#2D221E]">{product.category}</div>
              </div>
              <div className="p-5">
                <div className="text-[10px] text-[#2D221E]/50 tracking-widest uppercase mb-1">{product.shade}</div>
                <h3 className="font-black text-base mb-1 leading-tight">{product.name}</h3>
                <p className="text-[#2D221E]/55 text-xs mb-3 leading-snug">{product.tagline}</p>
                <div className="flex items-center gap-2 mb-4"><StarRating value={product.stars} /><span className="text-xs text-[#2D221E]/50">({product.reviews})</span></div>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-black text-lg text-[#C46A55]">{product.price}</span>
                  <span className="text-xs text-[#2D221E]/40 line-through">{product.originalPrice}</span>
                </div>
                <button onClick={() => handleAdd(product)} className="w-full bg-[#2D221E] hover:bg-[#C46A55] text-white py-3 rounded-2xl text-xs font-bold tracking-widest uppercase transition-all duration-300">Add to Bag</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL STRIP */}
      <section className="bg-[#2D221E] py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[#C46A55] text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2"><Sparkles size={12} /> The Philosophy</div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">SKIN THAT<br />SPEAKS FOR<br /><span className="text-[#C46A55]">ITSELF.</span></h2>
            <p className="text-white/60 text-base leading-relaxed mb-8">Every new formula we drop is the result of months of testing, reformulating, and obsessing over the details because your skin deserves nothing less than perfection.</p>
            <div className="grid grid-cols-2 gap-4">
              {[{ num: "98%", label: "Clean Ingredients" }, { num: "12Mo", label: "R&D Per Product" }, { num: "50K+", label: "Happy Customers" }, { num: "0", label: "Toxic Additives" }].map(s => (
                <div key={s.num} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="text-3xl font-black text-[#C46A55]">{s.num}</div>
                  <div className="text-white/50 text-xs tracking-widest uppercase mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden h-60 bg-[#3D322E]"><img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80" alt="Skincare" className="w-full h-full object-cover opacity-90" /></div>
              <div className="rounded-3xl overflow-hidden h-60 mt-8 bg-[#3D322E]"><img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" alt="Beauty" className="w-full h-full object-cover opacity-90" /></div>
            </div>
            <div className="bg-[#C46A55] rounded-2xl px-6 py-5 shadow-xl mt-4">
              <div className="text-white/70 text-xs tracking-widest uppercase mb-1">This Week Pick</div>
              <div className="text-white font-black text-xl">Silk Lip Oil Gloss</div>
              <div className="flex items-center justify-between mt-2"><StarRating value={5} /><span className="text-white font-bold text-sm">Rs. 1,800</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative overflow-hidden py-20 px-6 bg-gradient-to-br from-[#FAF2EE] to-[#F0DDD7]">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C46A55]/10 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-[#C46A55] text-xs font-bold tracking-widest uppercase mb-6"><Sparkles size={12} /> Limited Stock Alert</div>
          <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">DON&apos;T MISS<br />YOUR DROP</h2>
          <p className="text-[#2D221E]/60 text-lg mb-10">New arrivals sell out fast. Subscribe and be the first to know when we restock plus get 10% off your first order.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input type="email" placeholder="Enter your email address" className="flex-1 bg-white border border-[#2D221E]/15 rounded-full px-6 py-4 text-sm outline-none focus:border-[#C46A55] transition-colors" />
            <button className="bg-[#C46A55] hover:bg-[#B35A45] text-white px-8 py-4 rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 whitespace-nowrap hover:scale-105 shadow-lg">Notify Me</button>
          </div>
          <p className="text-[#2D221E]/40 text-xs mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

    </div>
  );
}
