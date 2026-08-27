import React from 'react';
import { Check, Star, Mail, ChevronDown, ChevronUp, ShieldCheck, Sparkles, Truck, Heart } from 'lucide-react';

export default function BrandStory() {
  const [openFaq, setOpenFaq] = React.useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Which website is best for makeup in Pakistan?",
      a: "One of the best websites for makeup in Pakistan is Janitox Cosmetics' official site. It offers a wide range of organic-certified, high-quality beauty products designed to enhance your natural beauty with premium ingredients."
    },
    {
      q: "Which is the best makeup in Pakistan?",
      a: "Janitox Cosmetics is renowned for providing some of the best makeup in Pakistan. Our products are organic-certified, ensuring high quality and safety, with a variety of options suitable for different skin tones and preferences."
    },
    {
      q: "What is the most popular makeup store?",
      a: "Janitox Cosmetics is among the most popular makeup stores in Pakistan. Known for its luxurious, skin-friendly and organic-certified products, it has become a favorite destination for makeup enthusiasts looking for quality and elegance."
    },
    {
      q: "Which brand is best for makeup in Pakistan?",
      a: "Janitox Cosmetics is considered one of the best makeup brands in Pakistan, offering a wide range of high-quality, organic-certified cosmetics that cater to diverse beauty needs, including Lips, Skincare, and Face Glow."
    }
  ];

  return (
    <section className="bg-[#FAF2EE] py-16 border-t border-[#E5DDD9]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-12 text-[#2D221E] font-sans">
        
        {/* 1. Main Brand Description */}
        <div className="space-y-4 text-center sm:text-left">
          <h2 className="font-display text-xl sm:text-2xl font-black uppercase tracking-wider text-[#2D221E]">
            Janitox Cosmetics - Shop Our Best-Selling Makeup Products Online
          </h2>
          <div className="h-[2px] w-16 bg-[#C46A55] mx-auto sm:mx-0"></div>
          <p className="text-xs sm:text-sm text-[#7A6F6A] leading-relaxed pt-2">
            Discover the true essence of beauty with Janitox Cosmetics, the premier destination for high-quality, organic-certified makeup products online. Founded by visionary beauty entrepreneurs, our brand embodies the values of passion, innovation, and skin empowerment.
          </p>
          <p className="text-xs sm:text-sm text-[#7A6F6A] leading-relaxed">
            Explore our extensive range of makeup products designed to enhance your natural beauty. Whether you're looking for the perfect skin tint, a saturated organic lip oil, or pediatrician-safe kids care, we have everything you need.
          </p>

          {/* Core Offerings List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left">
            <div className="bg-[#FAF6F4] border border-[#E5DDD9] p-4 rounded-xl space-y-1.5">
              <span className="font-display text-[10.5px] font-black uppercase tracking-wider text-[#C46A55] block">
                ✦ Flawless Foundations
              </span>
              <p className="text-[10px] text-[#7A6F6A] leading-relaxed">
                Our skin tints and illuminators offer long-lasting coverage and a natural, dewy finish for all skin types.
              </p>
            </div>
            <div className="bg-[#FAF6F4] border border-[#E5DDD9] p-4 rounded-xl space-y-1.5">
              <span className="font-display text-[10.5px] font-black uppercase tracking-wider text-[#C46A55] block">
                ✦ Saturated Lip Oils
              </span>
              <p className="text-[10px] text-[#7A6F6A] leading-relaxed">
                Make an elegant statement with our mirror gloss cherry seed lip oils. Perfect for hydration and custom tints.
              </p>
            </div>
            <div className="bg-[#FAF6F4] border border-[#E5DDD9] p-4 rounded-xl space-y-1.5">
              <span className="font-display text-[10.5px] font-black uppercase tracking-wider text-[#C46A55] block">
                ✦ Organic Essentials
              </span>
              <p className="text-[10px] text-[#7A6F6A] leading-relaxed">
                Complete your routine with cold-pressed rosehip seed extracts, purifiers, and chamomile-infused daily washes.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Why Choose Section */}
        <div className="space-y-4 pt-4 text-left">
          <h3 className="font-display text-lg font-black uppercase tracking-wider">
            Why Choose Janitox Cosmetics?
          </h3>
          <p className="text-xs text-[#7A6F6A]">
            At Janitox Cosmetics, we are committed to providing you with the best cosmetic store experience. Here is why you should choose us:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#C46A55]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">Organic & Cruelty-Free</h4>
                <p className="text-[10.5px] text-[#7A6F6A] mt-0.5 leading-relaxed">
                  We are proud to be organic-certified, ensuring all products are made with pure botanical oils.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#C46A55]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">Quality Assurance</h4>
                <p className="text-[10.5px] text-[#7A6F6A] mt-0.5 leading-relaxed">
                  Our products are clinically formulated to guarantee safety, hypoallergenic purity, and skin wellness.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#C46A55]">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">Convenient Online Delivery</h4>
                <p className="text-[10.5px] text-[#7A6F6A] mt-0.5 leading-relaxed">
                  Shop comfortably from home with fast nationwide delivery and free shipping on orders above Rs. 5,000.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#C46A55]">
                <Heart className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">Customer Satisfaction</h4>
                <p className="text-[10.5px] text-[#7A6F6A] mt-0.5 leading-relaxed">
                  We value your feedback and strive to provide premium customer support. Read our reviews to learn more!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. User Testimonials */}
        <div className="space-y-4 pt-4 text-left">
          <h3 className="font-display text-lg font-black uppercase tracking-wider">
            User Testimonials
          </h3>
          <p className="text-xs text-[#7A6F6A] italic">
            Don't just take our word for it. Here is what our customers have to say:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="bg-[#FAF6F4] p-5 rounded-2xl border border-[#E5DDD9] relative">
              <div className="flex text-[#E9B949] space-x-0.5 mb-2">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <p className="text-[11px] text-[#2D221E] italic leading-relaxed">
                "The best cosmetics store I have ever shopped from! The products are amazing, hydrating, and the quality is unmatched."
              </p>
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#C46A55] mt-3">
                — Sarah K.
              </span>
            </div>
            <div className="bg-[#FAF6F4] p-5 rounded-2xl border border-[#E5DDD9] relative">
              <div className="flex text-[#E9B949] space-x-0.5 mb-2">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <p className="text-[11px] text-[#2D221E] italic leading-relaxed">
                "I am in love with the Lip Glow Oils and Hydra-Serums. They make my skin look flawless, glossy, and vibrant all day."
              </p>
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#C46A55] mt-3">
                — Ayesha M.
              </span>
            </div>
          </div>
        </div>

        {/* 4. Join Our Community (Newsletter banner) */}
        <div className="bg-[#2D221E] text-white p-8 rounded-[24px] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5 max-w-md">
            <h4 className="font-display text-sm font-black uppercase tracking-widest text-[#E9B949]">
              Join Our Community
            </h4>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Stay updated with the latest beauty trends, organic product launches, and exclusive drops by subscribing to our journal.
            </p>
          </div>
          <div className="flex w-full md:w-auto items-center space-x-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/10 text-xs text-white placeholder-white/40 border border-white/15 rounded-lg py-2.5 px-4 outline-none w-full md:w-56 focus:border-[#E9B949]"
            />
            <button className="bg-[#C46A55] hover:bg-[#b05e4a] text-white text-xs font-bold tracking-wider px-5 py-2.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap">
              SUBSCRIBE
            </button>
          </div>
        </div>

        {/* 5. CTA Ready */}
        <div className="text-center py-4 space-y-3">
          <h3 className="font-display text-base font-black uppercase tracking-wider">
            Ready to Enhance Your Beauty Routine?
          </h3>
          <p className="text-[11px] text-[#7A6F6A] leading-relaxed max-w-xl mx-auto">
            Ready to enhance your beauty routine? Shop now at Janitox Cosmetics and discover the perfect products to make you feel confident and beautiful. Buy your favorite makeup products online in Pakistan and experience the quality and innovation that Janitox Cosmetics is known for. Don't miss out on our exclusive offers - start shopping today!
          </p>
        </div>

        {/* 6. Interactive FAQ Accordion */}
        <div className="space-y-4 text-left">
          <h3 className="font-display text-lg font-black uppercase tracking-wider text-center sm:text-left">
            Frequently Asked Questions (FAQs)
          </h3>
          
          <div className="border border-[#E5DDD9] rounded-2xl overflow-hidden divide-y divide-[#E5DDD9]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-[#FAF6F4] transition-colors">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-4 font-bold text-xs uppercase tracking-wider text-[#2D221E] hover:text-[#C46A55] transition-colors cursor-pointer text-left"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#C46A55]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 text-[11px] text-[#7A6F6A] leading-relaxed border-t border-[#E5DDD9]/40 bg-[#FAF6F4]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
