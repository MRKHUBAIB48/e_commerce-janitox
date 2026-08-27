import React from "react";
import { Send, MapPin, Mail, Phone, Clock, ChevronDown, ChevronUp, Sparkles, MessageCircle, Star } from "lucide-react";

const FAQS = [
  { q: "What is your shipping timeline and fee?", a: "We deliver nationwide across Pakistan. Deliveries take 2-4 business days. Free shipping on orders above Rs. 5,000, flat Rs. 300 under that." },
  { q: "Can I adjust or exchange my shade selections?", a: "Yes! We offer a 7-day exchange window for all unopened products. Reach out to support@janitox-beauty.com with your Order ID." },
];

const INFO_CARDS = [
  { icon: MapPin, label: "Flagship Boutique", value: "CCA Block 2, Phase 5 DHA, Lahore", color: "from-[#2D221E] to-[#3D2E26]", accent: "text-[#E9B949]" },
  { icon: Mail, label: "Email Us", value: "support@janitox-beauty.com", color: "from-[#2D221E] to-[#4A3830]", accent: "text-[#E9B949]" },
  { icon: Phone, label: "Helpline", value: "+92 300 1234567", color: "from-[#2D221E] to-[#3D2E26]", accent: "text-[#E9B949]" },
  { icon: Clock, label: "Lab Hours", value: "Mon – Sat: 11AM – 8PM", color: "from-[#2D221E] to-[#4A3830]", accent: "text-[#E9B949]" },
];

export function ContactHero() {
  return (
    <div className="relative overflow-hidden py-16 px-6 md:px-12 lg:px-20 pb-20 mt-4 md:mt-8">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#C46A55]/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#E9B949]/5 blur-[60px] pointer-events-none" />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Big Text */}
        <div className="lg:col-span-7 text-left space-y-5">
          <span className="inline-flex items-center gap-2 border border-white/20 text-white bg-white/5 text-[9px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-2">
            <Sparkles size={10} /> Connect With Us
          </span>
          <div className="font-display text-5xl sm:text-7xl lg:text-8xl font-black text-[#E9B949] tracking-tighter leading-[0.9] uppercase">
            <h1 className="block">LET'S</h1>
            <h1 className="block">TALK</h1>
            <h1 className="block">BEAUTY</h1>
          </div>
          <p className="text-white/60 text-[11px] uppercase tracking-widest leading-relaxed max-w-md pt-2">
            QUESTIONS ABOUT ORDERS, CUSTOM SHADES, INGREDIENTS, OR BULK REQUESTS? OUR TEAM RESPONDS WITHIN 24 HOURS.
          </p>
        </div>

        {/* Right Side: Stats Panel */}
        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-8 lg:gap-10 border-t lg:border-t-0 lg:border-l border-white/10 pt-10 lg:pt-0 lg:pl-16 lg:text-right lg:items-end">
          {[
            { num: "24h", label: "Response Time", desc: "Always here for you" },
            { num: "98%", label: "Satisfaction", desc: "Based on 5K+ reviews" },
            { num: "50K+", label: "Happy Clients", desc: "Across the globe" }
          ].map(s => (
            <div key={s.num} className="flex-1">
              <div className="text-4xl sm:text-5xl font-black text-[#E9B949] mb-1">{s.num}</div>
              <div className="text-white font-bold text-[10px] tracking-widest uppercase mb-1">{s.label}</div>
              <div className="text-white/40 text-[9px] uppercase tracking-widest">{s.desc}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default function Contact({ setNotification }) {
  const [formData, setFormData] = React.useState({ name: "", email: "", subject: "", message: "" });
  const [activeFaq, setActiveFaq] = React.useState(null);
  const [sending, setSending] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (setNotification) setNotification("Please fill in all required fields.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      if (setNotification) setNotification("Message sent! We will reply within 24 hours.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="font-sans text-[#2D221E] bg-[#FAF2EE] pt-12">


      {/* INFO CARDS ROW */}
      <section className="max-w-6xl mx-auto px-6 -mt-4 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INFO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className={"group relative bg-gradient-to-br " + card.color + " rounded-3xl p-5 text-white overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"}>
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/10 pointer-events-none" />
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                  <Icon size={18} className={card.accent} />
                </div>
                <div className={`text-[9px] font-bold tracking-widest uppercase mb-1 ${card.accent}`}>{card.label}</div>
                <div className="text-white text-xs font-bold leading-snug">{card.value}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* MAIN: FORM + FAQ */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* CONTACT FORM */}
          <div className="relative">
            {/* Decorative accent */}
            <div className="absolute -top-3 -left-3 w-24 h-24 rounded-full bg-[#E9B949]/20 pointer-events-none" />

            <div className="relative bg-white rounded-3xl shadow-lg border border-[#E5DDD9] overflow-hidden">
              {/* Top accent bar */}
              <div className="h-1.5 w-full bg-[#E9B949]" />

              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#2D221E] flex items-center justify-center text-[#E9B949]">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="text-[9px] font-black tracking-widest uppercase text-[#E9B949]">Direct Line</div>
                    <h2 className="font-black text-lg text-[#2D221E] leading-tight">Send a Message</h2>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black tracking-widest uppercase text-[#7A6F6A] mb-1.5">Your Name *</label>
                      <input
                        type="text" name="name" required value={formData.name} onChange={handleChange}
                        placeholder="Ayesha Ali"
                        className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#E9B949] focus:bg-white rounded-xl px-4 py-3 text-xs outline-none text-[#2D221E] transition-all placeholder:text-[#B8ADA9]"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black tracking-widest uppercase text-[#7A6F6A] mb-1.5">Email *</label>
                      <input
                        type="email" name="email" required value={formData.email} onChange={handleChange}
                        placeholder="you@email.com"
                        className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#E9B949] focus:bg-white rounded-xl px-4 py-3 text-xs outline-none text-[#2D221E] transition-all placeholder:text-[#B8ADA9]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-black tracking-widest uppercase text-[#7A6F6A] mb-1.5">Subject</label>
                    <input
                      type="text" name="subject" value={formData.subject} onChange={handleChange}
                      placeholder="Order inquiry, shade advice..."
                      className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#E9B949] focus:bg-white rounded-xl px-4 py-3 text-xs outline-none text-[#2D221E] transition-all placeholder:text-[#B8ADA9]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-black tracking-widest uppercase text-[#7A6F6A] mb-1.5">Message *</label>
                    <textarea
                      name="message" required rows={5} value={formData.message} onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#E9B949] focus:bg-white rounded-xl px-4 py-3 text-xs outline-none text-[#2D221E] resize-none transition-all placeholder:text-[#B8ADA9]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 bg-[#E9B949] hover:bg-[#2D221E] disabled:bg-[#E9B949]/60 text-[#2D221E] hover:text-white font-black text-xs py-4 rounded-xl cursor-pointer transition-all shadow-lg shadow-[#E9B949]/20 tracking-widest uppercase"
                  >
                    {sending ? (
                      <span className="animate-pulse">Sending...</span>
                    ) : (
                      <><Send size={14} /> Send Message</>
                    )}
                  </button>
                </form>

                {/* Guarantee note */}
                <div className="mt-5 flex items-center gap-2 text-[#7A6F6A] text-[10px] bg-[#FAF2EE] rounded-xl px-4 py-3 border border-[#E5DDD9]">
                  <Star size={12} className="text-[#E9B949]" fill="#E9B949" />
                  <span>We reply to every message within <strong className="text-[#E9B949]">24 hours</strong>. Your data is never shared.</span>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ SECTION */}
          <div>
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 text-[#E9B949] text-[10px] font-black tracking-widest uppercase mb-2">
                <Sparkles size={10} /> Common Questions
              </span>
              <h2 className="text-3xl font-black leading-tight text-[#2D221E]">QUICK<br /><span className="text-[#E9B949]">ANSWERS</span></h2>
              <p className="text-[#7A6F6A] text-sm mt-2 leading-relaxed">Everything you need to know before reaching out.</p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => (
                <div key={idx} className={"rounded-2xl border overflow-hidden transition-all duration-300 " + (activeFaq === idx ? "border-[#E9B949]/50 shadow-md" : "border-[#E5DDD9]")}>
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className={"w-full flex items-center justify-between text-left px-5 py-4 gap-3 transition-all cursor-pointer " + (activeFaq === idx ? "bg-[#2D221E] text-white" : "bg-white text-[#2D221E] hover:bg-[#FAF2EE]")}
                  >
                    <span className="font-bold text-sm leading-snug">{faq.q}</span>
                    <div className={"w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors " + (activeFaq === idx ? "bg-[#E9B949]" : "bg-[#FAF2EE]")}>
                      {activeFaq === idx
                        ? <ChevronUp size={13} className="text-[#2D221E]" />
                        : <ChevronDown size={13} className="text-[#2D221E]" />}
                    </div>
                  </button>
                  {activeFaq === idx && (
                    <div className="bg-white px-5 py-4 border-t border-[#E9B949]/15">
                      <p className="text-[#7A6F6A] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Pure guarantee card */}
            <div className="mt-6 bg-[#2D221E] rounded-3xl p-6 text-white relative overflow-hidden shadow-xl border border-white/10">
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#E9B949]/10 pointer-events-none" />
              <div className="relative z-10">
                <div className="text-[#E9B949] text-[9px] font-black tracking-widest uppercase mb-2">Our Commitment</div>
                <h3 className="font-black text-xl mb-2 text-[#E9B949]">Pure Guarantee</h3>
                <p className="text-white/80 text-xs leading-relaxed">All JTX drops are safety tested inside our DHA Lahore labs. Organic, cruelty-free certification files available upon inquiry.</p>
                <div className="flex gap-3 mt-4">
                  {["Vegan", "Cruelty-Free", "Lab Tested"].map(tag => (
                    <span key={tag} className="text-[9px] font-bold text-[#2D221E] bg-[#E9B949] px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
