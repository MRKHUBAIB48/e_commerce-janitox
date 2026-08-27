import React, { useState } from 'react';
import { User, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';

export default function Profile({ setNotification }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      if (setNotification) setNotification('Please fill out all required fields.');
      return;
    }
    
    // Simulate auth
    if (setNotification) {
      setNotification(isLogin ? `Welcome back! Signed in as ${email}` : `Account created for ${name}! Welcome to JANITOX.`);
    }
    
    // Clear form
    setEmail('');
    setPassword('');
    setName('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 font-sans text-[#2D221E]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center max-w-5xl mx-auto">
        
        {/* Left Side: Brand Visual/Text */}
        <div className="order-2 lg:order-1 space-y-6 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 border border-[#C46A55]/30 text-[#C46A55] bg-[#C46A55]/5 text-[9px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-2">
            <Sparkles size={10} /> Exclusive Access
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.9]">
            Join The <br className="hidden lg:block"/> Botanical <br className="hidden lg:block"/> Club
          </h1>
          <p className="text-[#7A6F6A] text-xs sm:text-sm max-w-md mx-auto lg:mx-0 leading-relaxed">
            Create an account to track your orders, save your custom shade selections, and receive early access to new skincare drops and exclusive aesthetic rewards.
          </p>
          
          <div className="hidden lg:flex gap-6 pt-8 border-t border-[#E5DDD9]">
            <div>
              <div className="font-display text-2xl font-black text-[#C46A55]">15%</div>
              <div className="text-[9px] font-bold tracking-widest uppercase text-[#7A6F6A]">Off First Order</div>
            </div>
            <div>
              <div className="font-display text-2xl font-black text-[#C46A55]">Free</div>
              <div className="text-[9px] font-bold tracking-widest uppercase text-[#7A6F6A]">Standard Shipping</div>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="order-1 lg:order-2 bg-[#FAF6F4] p-8 sm:p-12 rounded-[32px] border border-[#E5DDD9] shadow-sm relative overflow-hidden">
          {/* Decorative blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C46A55]/5 rounded-full blur-[60px] pointer-events-none -mr-32 -mt-32"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-8 border-b border-[#E5DDD9] pb-4">
              <button 
                onClick={() => setIsLogin(true)}
                className={`text-sm font-bold uppercase tracking-widest transition-colors cursor-pointer ${isLogin ? 'text-[#2D221E]' : 'text-[#7A6F6A] hover:text-[#C46A55]'}`}
              >
                Sign In
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`text-sm font-bold uppercase tracking-widest transition-colors cursor-pointer ${!isLogin ? 'text-[#2D221E]' : 'text-[#7A6F6A] hover:text-[#C46A55]'}`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#7A6F6A]">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A6F6A]" />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5DDD9] rounded-xl text-sm focus:outline-none focus:border-[#C46A55] transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-[#7A6F6A]">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A6F6A]" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5DDD9] rounded-xl text-sm focus:outline-none focus:border-[#C46A55] transition-colors"
                    placeholder="hello@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#7A6F6A]">Password</label>
                  {isLogin && <button type="button" className="text-[9px] font-bold text-[#C46A55] hover:underline cursor-pointer">Forgot?</button>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A6F6A]" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5DDD9] rounded-xl text-sm focus:outline-none focus:border-[#C46A55] transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#2D221E] text-white py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#C46A55] transition-colors mt-4 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isLogin ? 'Sign In To Account' : 'Create My Account'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
