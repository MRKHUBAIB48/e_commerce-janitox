import React from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Blog from './components/Blog';
import Contact, { ContactHero } from './components/Contact';
import WomenPage from './components/WomenPage';
import KidsPage from './components/KidsPage';
import Leaderboard from './components/Leaderboard';
import BrandStory from './components/BrandStory';
import NewArrivals from './components/NewArrivals';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import LabCoordinates from './components/LabCoordinates';
import Profile from './components/Profile';

const INITIAL_PRODUCTS = [
  {
    id: 'c1',
    designerId: 'lips',
    designerName: 'JTX LIPS',
    name: 'SILK LIP GLOW OIL',
    description: 'A revolutionary lip oil that deeply protects and enhances lips. Enriched with cherry oil, it naturally brings out your unique lip color.',
    price: 3200,
    originalPrice: 4000,
    sizes: ['Cherry Glow', 'Rosewood', 'Coral'],
    category: 'lips',
    assetCode: 'JTX-LO01',
    fit: 'High-Shine Non-Sticky Finish',
    fabric: 'Cherry Oil / Squalane',
    image: '/w_silk_lip_glow_oil.jpg?v=2'
  },
  {
    id: 'c2',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'BOTANICAL HYDRA-SERUM DROPS',
    description: 'An intensive hydrating serum that locks in moisture for 48 hours. Formulated with botanical hyaluronic acid and vitamin B5.',
    price: 8500,
    originalPrice: 10500,
    sizes: ['30ml', '50ml'],
    category: 'skincare',
    assetCode: 'JTX-HS02',
    fit: 'Intensive Moisture Layering',
    fabric: 'Botanical HA / Vitamin B5',
    image: '/w_botanical_hydra_serum.jpg?v=2'
  },
  {
    id: 'c3',
    designerId: 'face',
    designerName: 'JTX GLOW',
    name: 'SOFT-FOCUS DEWY CREAM BLUSH',
    description: 'A breathable, buildable cream-to-powder cheek tint that melts seamlessly into the skin for a fresh, post-facial flush. Formulated with wild-harvested fruit oils.',
    price: 6700,
    originalPrice: 7800,
    sizes: ['Dusty Rose', 'Golden Peach'],
    category: 'face',
    assetCode: 'JTX-BL03',
    fit: 'Natural Satin Flush',
    fabric: 'Kaolin Clay / Wild Fruit Oils',
    image: '/w_dewy_cream_blush.jpg?v=2'
  },
  {
    id: 'c4',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'ROSEHIP NUTRIENT GLOW OIL',
    description: '100% cold-pressed organic rosehip seed oil rich in vitamins A and C. Restores skin bounce, fades texture marks, and locks in moisture overnight.',
    price: 10600,
    originalPrice: 13400,
    sizes: ['15ml', '30ml'],
    category: 'skincare',
    assetCode: 'JTX-RO04',
    fit: 'Overnight Nutrition Glow',
    fabric: '100% Cold-Pressed Rosehip Seed Oil',
    image: '/w_rosehip_glow_oil.jpg?v=2'
  },
  {
    id: 'c5',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'PINK CLAY PURIFYING DETOX MASK',
    description: 'French pink clay infused with organic chamomile extracts to gently draw out pore impurities while maintaining hydration. Perfect for sensitive skin.',
    price: 7200,
    originalPrice: 8900,
    sizes: ['80g'],
    category: 'skincare',
    assetCode: 'JTX-MK05',
    fit: 'Soothing Pore Detox',
    fabric: 'French Pink Clay / Chamomile',
    image: ''
  },
  {
    id: 'c6',
    designerId: 'lips',
    designerName: 'JTX LIPS',
    name: 'VELVET HYDRA-MATTE LIPSTICK',
    description: 'Rich velvet matte color payoff without dry cracking. Infused with squalane and organic cupuacu butter to keep lips plump and hydrated for hours.',
    price: 6100,
    originalPrice: 7200,
    sizes: ['Bare Glow', 'Crimson Nectar'],
    category: 'lips',
    assetCode: 'JTX-LS06',
    fit: 'Velvet Hydra-Matte Finish',
    fabric: 'Cupuacu Butter / Squalane',
    image: ''
  },
  {
    id: 'c7',
    designerId: 'lips',
    designerName: 'JTX LIPS',
    name: 'GLAZED PLUMPING LIP GLOSS',
    description: 'Volumizing lip gloss with a tingling mint sensation and a high-shine, glass-like finish. Hydrates lips instantly with avocado oil extracts.',
    price: 4400,
    originalPrice: 5500,
    sizes: ['Clear Shine', 'Sugar Plum', 'Cocoa Glaze'],
    category: 'lips',
    assetCode: 'JTX-GG07',
    fit: 'Volumizing High Shine',
    fabric: 'Avocado Oil / Peppermint Oil',
    image: ''
  },
  {
    id: 'c8',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'SOOTHING ALOE FACIAL MIST',
    description: 'A micro-fine mist containing 90% organic aloe vera juice and cucumber extract to instantly cool, soothe, and refresh makeup or bare skin.',
    price: 5400,
    originalPrice: 6700,
    sizes: ['100ml'],
    category: 'skincare',
    assetCode: 'JTX-FM08',
    fit: 'Refreshing Cooling Mist',
    fabric: 'Aloe Vera / Cucumber Extract',
    image: ''
  },
  {
    id: 'c9',
    designerId: 'face',
    designerName: 'JTX GLOW',
    name: 'HYDRATING LIQUID SKIN TINT',
    description: 'A breathable, lightweight skin tint that evens out complexion while offering SPF 30 protection and a dewy, your-skin-but-better finish.',
    price: 8900,
    originalPrice: 11200,
    sizes: ['Light', 'Medium', 'Deep'],
    category: 'face',
    assetCode: 'JTX-ST09',
    fit: 'Lightweight Dewy Coverage',
    fabric: 'Mineral SPF / Squalane',
    image: ''
  },
  {
    id: 'c10',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'VITAMIN C EYE BALM',
    description: 'Reduces the appearance of dark circles and under-eye puffiness with a highly active caffeine formula and micro-fine pearl pigments.',
    price: 7800,
    originalPrice: 9500,
    sizes: ['15ml'],
    category: 'skincare',
    assetCode: 'JTX-EC10',
    fit: 'Brightening Under-Eye Cream',
    fabric: 'Vitamin C / Caffeine Drops',
    image: ''
  },
  {
    id: 'c11',
    designerId: 'face',
    designerName: 'JTX GLOW',
    name: 'ROSE GOLD LIQUID HIGHLIGHTER',
    description: 'An illuminating liquid highlighter that delivers a customizable rose-gold sheen. Mix with moisturizer or apply directly to high points of the face.',
    price: 6900,
    originalPrice: 8400,
    sizes: ['Opal Glow', 'Bronze Radiance'],
    category: 'face',
    assetCode: 'JTX-LH11',
    fit: 'Liquid Rose-Gold Shimmer',
    fabric: 'Pearl Micro-Pigments / Squalane',
    image: ''
  },
  {
    id: 'c12',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'CLEANSING OAT EMULSION BALM',
    description: 'A comforting oil-based balm that melts away spf, daily oils, and impurities. Emulsifies with warm water to leave skin soft and clean.',
    price: 7500,
    originalPrice: 9500,
    sizes: ['100ml'],
    category: 'skincare',
    assetCode: 'JTX-CB12',
    fit: 'Makeup Melting Balm',
    fabric: 'Colloidal Oat / Sweet Almond Oil',
    image: ''
  },
  {
    id: 'c13',
    designerId: 'lips',
    designerName: 'JTX LIPS',
    name: 'PEACH BLOSSOM TINTED LIP BALM',
    description: 'A deeply conditioning lip treatment balm that deposits a sheer peach tint. Formulated with vitamin E and rich avocado butter.',
    price: 3900,
    originalPrice: 4900,
    sizes: ['Coral Glow', 'Blush Tint'],
    category: 'lips',
    assetCode: 'JTX-TB13',
    fit: 'Conditioning Tinted Balm',
    fabric: 'Avocado Butter / Vitamin E',
    image: ''
  },
  {
    id: 'c14',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'BAKUCHIOL RESURFACING NIGHT SERUM',
    description: 'A plant-based retinol alternative that targets skin texture, fine lines, and blemishes overnight without causing skin flaking or dryness.',
    price: 11700,
    originalPrice: 14500,
    sizes: ['30ml'],
    category: 'skincare',
    assetCode: 'JTX-NS14',
    fit: 'Restorative Resurfacing Treatment',
    fabric: 'Bakuchiol Extract / Squalane',
    image: ''
  },
  {
    id: 'c15',
    designerId: 'face',
    designerName: 'JTX GLOW',
    name: 'SUN-KISSED LIQUID BRONZING DROPS',
    description: 'Antioxidant-rich bronzing drops that add an instant sun-kissed warmth to the skin. Perfect for mixing with daily gel moisturizers.',
    price: 7900,
    originalPrice: 9700,
    sizes: ['Golden Hour', 'Deep Bronze'],
    category: 'face',
    assetCode: 'JTX-BD15',
    fit: 'Customizable Warm Bronzer',
    fabric: 'Antioxidants / Cocoa Extract',
    image: ''
  },
  {
    id: 'c16',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'SQUALANE NOURISHING GEL CREAM',
    description: 'A light gel-cream moisturizer that immediately floods the skin barrier with long-lasting moisture. Never heavy, leaving a velvet-satin base.',
    price: 9900,
    originalPrice: 12200,
    sizes: ['50ml'],
    category: 'skincare',
    assetCode: 'JTX-GC16',
    fit: 'Velvet Gel-Cream Moisturizer',
    fabric: 'Squalane / Bamboo Water',
    image: ''
  },
  {
    id: 'c17',
    designerId: 'lips',
    designerName: 'JTX LIPS',
    name: 'HYDRATING LIP LINER DUO',
    description: 'Creamy, smudge-proof lip pencil to easily define, trace, and contour lips. Enriched with natural jojoba seed wax for silky lines.',
    price: 4200,
    originalPrice: 5300,
    sizes: ['Nude Sand', 'Dusty Mauve'],
    category: 'lips',
    assetCode: 'JTX-LN17',
    fit: 'Silky Waterproof Contour',
    fabric: 'Jojoba Wax / Carnauba Wax',
    image: ''
  },
  {
    id: 'c18',
    designerId: 'face',
    designerName: 'JTX GLOW',
    name: 'MATTIFYING TRANSLUCENT POWDER',
    description: 'An ultra-fine, loose setting powder that controls surface shine and locks makeup in place for all-day oil absorption.',
    price: 6400,
    originalPrice: 7800,
    sizes: ['Translucent'],
    category: 'face',
    assetCode: 'JTX-TP18',
    fit: 'Blurring Translucent Base',
    fabric: 'Silica / Kaolin Clay',
    image: ''
  },
  {
    id: 'c19',
    designerId: 'skincare',
    designerName: 'JTX SKINCARE',
    name: 'EXFOLIATING FRUIT ACID PEEL',
    description: 'Gently breaks down dull skin cells to reveal skin radiance. Formulated with lactic and salicylic fruit-derived acids.',
    price: 8100,
    originalPrice: 9900,
    sizes: ['30ml'],
    category: 'skincare',
    assetCode: 'JTX-PL19',
    fit: 'AHA BHA Radiance Peel',
    fabric: 'Lactic Acid / Salicylic Acid',
    image: ''
  },
  {
    id: 'c20',
    designerId: 'lips',
    designerName: 'JTX LIPS',
    name: 'OVERNIGHT BERRY LIP MASK',
    description: 'A rich leave-on treatment mask that conditions, plumps, and restores lip hydration while you sleep. Infused with wild berry extracts.',
    price: 4700,
    originalPrice: 5900,
    sizes: ['Berry Extract'],
    category: 'lips',
    assetCode: 'JTX-LM20',
    fit: 'Deep Restorative Lip Mask',
    fabric: 'Berry Extracts / Shea Butter',
    image: ''
  },
  {
    id: 'c21',
    designerId: 'kids',
    designerName: 'JTX KIDS',
    name: 'GENTLE OATS BABY CLEANSING WASH',
    description: 'Tear-free, hypoallergenic body and hair wash infused with organic colloidal oats and chamomile extracts. Gentle on baby soft skin.',
    price: 2900,
    originalPrice: 3500,
    sizes: ['250ml'],
    category: 'kids',
    assetCode: 'JTX-KD21',
    fit: 'Tear-Free Formula',
    fabric: 'Colloidal Oat / Chamomile',
    image: '/baby_cleansing_wash.jpg?v=2'
  },
  {
    id: 'c22',
    designerId: 'kids',
    designerName: 'JTX KIDS',
    name: 'SOFT CHAMOMILE BABY MASSAGE OIL',
    description: 'Ultra-pure baby oil for relaxing massage coordinates. Calms dry skin areas with organic calendula and soft jojoba extracts.',
    price: 3400,
    originalPrice: 4200,
    sizes: ['150ml'],
    category: 'kids',
    assetCode: 'JTX-KD22',
    fit: 'Calming Massage Base',
    fabric: 'Calendula Oil / Jojoba Extract',
    image: '/baby_massage_oil.jpg?v=2'
  },
  {
    id: 'c23',
    designerId: 'kids',
    designerName: 'JTX KIDS',
    name: 'SENSITIVE BABY HYDRA-CREAM',
    description: 'Extra mild facial and body cream to protect baby skin barrier. Soothes chapped checks and redness. Fragrance-free.',
    price: 3900,
    originalPrice: 4800,
    sizes: ['100ml'],
    category: 'kids',
    assetCode: 'JTX-KD23',
    fit: 'Fragrance-Free Cream',
    fabric: 'Shea Butter / Bamboo Extract',
    image: '/baby_hydra_cream.jpg?v=2'
  },
  {
    id: 'c24',
    designerId: 'kids',
    designerName: 'JTX KIDS',
    name: 'SWEET CHERRY SOFT LIP BALM',
    description: '100% edible-grade sweet cherry balm to prevent dry lips. Formulated with organic coconut and cocoa butter extracts.',
    price: 1500,
    originalPrice: 1900,
    sizes: ['Cherry Glow'],
    category: 'kids',
    assetCode: 'JTX-KD24',
    fit: 'Organic Cocoa Butter Balm',
    fabric: 'Coconut Base / Cherry Oil',
    image: '/sweet_cherry_lip_balm.jpg?v=2'
  }
];



export default function App() {
  const [activeTab, setActiveTab] = React.useState('catalog');
  const [activeCategory, setActiveCategory] = React.useState('all');
  const [cart, setCart] = React.useState([]);
  const [bagOpen, setBagOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const [notification, setNotification] = React.useState({ show: false, message: '', type: 'info' });

  // Handle self-dismissing notifications
  React.useEffect(() => {
    if (notification.show) {
      const timer = setTimeout(() => {
        setNotification({ show: false, message: '', type: 'info' });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const triggerNotification = (message, type = 'info') => {
    setNotification({ show: true, message, type });
  };

  // Cart operations
  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentCart, { ...product, quantity: 1, size: product.size || product.sizes[0] }];
    });
    setBagOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
    triggerNotification('Shopping bag updated: Item removed.', 'info');
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((currentCart) =>
      currentCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleCheckoutTrigger = () => {
    setBagOpen(false);
    setActiveTab('checkout');
  };

  // Curate products list based on current active tab:
  // - catalog -> all women's cosmetics (Lips, Skincare, Face)
  // - new-arrivals -> newly released premium beauty products
  // - women -> Lips, Skincare, Face
  // - kids -> Kids gentle products
  const getFilteredProducts = () => {
    if (activeTab === 'kids') {
      return INITIAL_PRODUCTS.filter(p => p.category === 'kids');
    }
    if (activeTab === 'new-arrivals') {
      return INITIAL_PRODUCTS.filter(p => ['c1', 'c2', 'c4', 'c6', 'c7', 'c9', 'c11', 'c13'].includes(p.id));
    }
    // catalog and women show Lips, Skincare, and Face categories
    return INITIAL_PRODUCTS.filter(p => p.category !== 'kids');
  };

  return (
    <div className="min-h-screen bg-[#FAF2EE] text-[#2D221E] flex flex-col relative font-sans">
      
      {/* Top brand dusty rose line border */}
      <div className="fixed top-0 left-0 w-full h-[1.5px] bg-[#C46A55] pointer-events-none z-50"></div>

      {/* Navigation Menu & Hero Layout wrapper depending on page context */}
      {(activeTab === 'catalog' || activeTab === 'new-arrivals' || activeTab === 'women' || activeTab === 'kids' || activeTab === 'contact') ? (
        /* Unified Dark Rounded Mockup Card wrapping Navbar + Hero */
        <div className="mx-4 md:mx-8 mt-4 bg-dark rounded-[32px] overflow-visible border border-white/10 shadow-2xl relative">
          <Navbar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            cart={cart}
            setWishlistOpen={setBagOpen}
            search={search}
            setSearch={setSearch}
            isInsideHero={true}
          />
          {activeTab === 'contact' ? (
            <ContactHero />
          ) : (
            <Hero 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          )}
        </div>
      ) : (
        /* Standalone Dark Rounded Header for Blog, Checkout */
        <div className="mx-4 md:mx-8 mt-4">
          <Navbar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            cart={cart}
            setWishlistOpen={setBagOpen}
            search={search}
            setSearch={setSearch}
            isInsideHero={false}
          />
        </div>
      )}


      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* LOBBY / SHOP ALL SUB-PAGE */}
        {activeTab === 'catalog' && (
          <>
            <Features 
              products={getFilteredProducts()}
              addToCart={addToCart}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              search={search}
              activeDesigner="all"
              setNotification={(msg) => triggerNotification(msg, 'success')}
            />
            <BrandStory />
          </>
        )}

        {/* NEW ARRIVALS SUB-PAGE */}
        {activeTab === 'new-arrivals' && (
          <NewArrivals
            addToCart={addToCart}
            setNotification={(msg) => triggerNotification(msg, 'success')}
          />
        )}

        {/* WOMEN SUB-PAGE (Entirely separate layout!) */}
        {activeTab === 'women' && (
          <WomenPage 
            products={INITIAL_PRODUCTS}
            addToCart={addToCart}
            setNotification={(msg) => triggerNotification(msg, 'success')}
          />
        )}

        {/* KIDS SUB-PAGE (Entirely separate layout!) */}
        {activeTab === 'kids' && (
          <KidsPage 
            products={INITIAL_PRODUCTS}
            addToCart={addToCart}
            setNotification={(msg) => triggerNotification(msg, 'success')}
          />
        )}

        {/* BLOG EDITORIAL JOURNAL SUB-PAGE */}
        {activeTab === 'blog' && (
          <Blog 
            products={INITIAL_PRODUCTS}
            addToCart={addToCart}
            setNotification={(msg) => triggerNotification(msg, 'success')}
          />
        )}

        {/* CONTACT US COORDINATES SUB-PAGE */}
        {activeTab === 'contact' && (
          <Contact setNotification={(msg) => triggerNotification(msg, 'success')} />
        )}

        {/* CHECKOUT SUB-PAGE */}
        {activeTab === 'checkout' && (
          <Checkout 
            cart={cart} 
            clearCart={clearCart} 
            setNotification={(msg) => triggerNotification(msg, 'success')} 
            setActiveTab={setActiveTab}
          />
        )}

        {/* LEGAL SUB-PAGES */}
        {activeTab === 'privacy' && <PrivacyPolicy />}
        {activeTab === 'terms' && <TermsOfService />}
        {activeTab === 'coordinates' && <LabCoordinates />}
        
        {/* PROFILE / AUTH SUB-PAGE */}
        {activeTab === 'profile' && (
          <Profile setNotification={(msg) => triggerNotification(msg, 'success')} />
        )}
      </main>

      {/* Slide bag sidebar drawer */}
      <Cart 
        isOpen={bagOpen} 
        onClose={() => setBagOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        checkout={handleCheckoutTrigger}
      />

      {/* Custom Global Alert Toast (Dusty Rose frame) */}
      {notification.show && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-in max-w-sm font-sans">
          <div className="p-4 rounded-xl border border-[#E5DDD9] bg-[#FAF2EE]/95 text-[#2D221E] shadow-2xl relative flex items-start space-x-3">
            {/* Left dusty rose indicator bar */}
            <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#C46A55]"></div>
            
            <div className="flex-1 text-[11px] leading-snug font-medium text-left">
              <span className="font-bold block text-[8px] uppercase tracking-widest text-[#C46A55] mb-0.5">BEAUTY MANIFEST</span>
              {notification.message}
            </div>
            
            <button 
              onClick={() => setNotification({ show: false, message: '', type: 'info' })}
              className="text-gray-400 hover:text-[#2D221E] text-[10px] cursor-pointer"
            >
              [X]
            </button>
          </div>
        </div>
      )}

      {/* New Aesthetic Rounded Card Footer (Matching Mockup Design) */}
      <footer className="mx-4 md:mx-8 mb-8 mt-12 relative z-10 font-sans select-none">
        <div className="bg-dark text-[#FAF2EE] rounded-[32px] overflow-hidden shadow-2xl relative flex flex-col justify-between border border-white/10">
          
          {/* Main Footer Inner Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 p-8 sm:p-12 text-left">
            
            {/* Left Column (Brand Slogan, socials, back to top) - 6 Cols */}
            <div className="md:col-span-6 space-y-6">
              
              {/* Logo block */}
              <div className="flex items-center space-x-2">
                <svg className="w-5.5 h-5.5 text-[#E9B949]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 21c-4.418 0-8-3.582-8-8 0-4.5 4-8.5 8-11 4 2.5 8 6.5 8 11 0 4.418-3.582 8-8 8z" />
                  <path d="M12 6a7 7 0 0 0-4 6" strokeDasharray="1.5 1.5" />
                </svg>
                <div className="flex flex-col items-start leading-none text-left">
                  <span className="font-display text-base font-extrabold tracking-[0.2em] text-white uppercase">
                    JANITOX
                  </span>
                  <span className="text-[6px] font-sans tracking-[0.4em] font-semibold text-[#E9B949] uppercase mt-0.5 ml-0.5">
                    BEAUTY & GLOW
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-[11px] text-[#FAF2EE]/75 leading-relaxed max-w-sm">
                Empowering natural skin health with advanced botanical formulations to improve treatment selection and skin barrier outcomes.
              </p>

              {/* Social icons row */}
              <div className="flex items-center space-x-4 pt-2">
                <a href="#twitter" className="text-[#FAF2EE]/60 hover:text-[#E9B949] transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l5.772 -5.772" />
                  </svg>
                </a>
                <a href="#linkedin" className="text-[#FAF2EE]/60 hover:text-[#E9B949] transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a href="#instagram" className="text-[#FAF2EE]/60 hover:text-[#E9B949] transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="#facebook" className="text-[#FAF2EE]/60 hover:text-[#E9B949] transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>

              {/* Back to top outline button */}
              <div className="pt-2">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center space-x-2 border border-[#FAF2EE]/25 hover:border-white text-white font-semibold text-[10px] tracking-wider px-4 py-2.5 rounded transition-all cursor-pointer uppercase bg-transparent"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>BACK TO TOP</span>
                </button>
              </div>

            </div>

            {/* Middle Column (Site Map links) - 3 Cols */}
            <div className="md:col-span-3 space-y-4">
              <h3 className="font-display text-xs font-bold tracking-widest text-white uppercase border-b border-[#FAF2EE]/10 pb-2">
                Site Map
              </h3>
              <ul className="space-y-2.5 text-[11px] text-[#FAF2EE]/70 font-medium">
                <li>
                  <button 
                    onClick={() => { setActiveTab('catalog'); setActiveCategory('all'); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Lobby
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('new-arrivals'); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    New Arrival
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('women'); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Women Drops
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('kids'); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Kids Skincare
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('blog'); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Resources & News
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('contact'); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Right Column (Legal links) - 3 Cols */}
            <div className="md:col-span-3 space-y-4">
              <h3 className="font-display text-xs font-bold tracking-widest text-white uppercase border-b border-[#FAF2EE]/10 pb-2">
                Legal
              </h3>
              <ul className="space-y-2.5 text-[11px] text-[#FAF2EE]/70 font-medium">
                <li>
                  <button 
                    onClick={() => { setActiveTab('privacy'); window.scrollTo(0,0); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('terms'); window.scrollTo(0,0); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Terms of Services
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('coordinates'); window.scrollTo(0,0); }} 
                    className="hover:text-white cursor-pointer hover:underline transition-all"
                  >
                    Lab Coordinates
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Mustard Yellow Stripe */}
          <div className="bg-[#E9B949] py-3 text-center border-t border-[#FAF2EE]/10 select-none">
            <span className="text-[9px] font-bold text-[#2D221E] tracking-widest uppercase">
              Copyright © 2026 JANITOX. All Rights Reserved.
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}
