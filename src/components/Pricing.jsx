import React from 'react';
import { Check, Cpu, HelpCircle, ArrowRight, Shield } from 'lucide-react';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = React.useState('monthly');
  const [monthlyRevenue, setMonthlyRevenue] = React.useState(25000);

  // ROI Calculator constants
  const hoursSaved = Math.round(monthlyRevenue / 400);
  const dollarsSaved = Math.round(monthlyRevenue * 0.028);

  const tiers = [
    {
      name: 'Starter Node',
      price: billingCycle === 'monthly' ? 19 : 15,
      desc: 'Essential AI inventory forecasts for growing shops.',
      features: [
        'Up to 1,000 monthly transactions',
        'Basic AI Supply Forecasting (3-mo horizon)',
        'Shopify Integration Node',
        'Standard Email support (24h)',
      ],
      popular: false,
    },
    {
      name: 'Professional Protocol',
      price: billingCycle === 'monthly' ? 49 : 39,
      desc: 'Full supply control and automation for scaling brands.',
      features: [
        'Up to 10,000 monthly transactions',
        'Advanced Supply Forecasting (6-mo horizon)',
        'Multi-channel Sync (Shopify + WooCommerce)',
        'Cargo Cost Shield (Freight optimization)',
        'Priority Slack support channel',
      ],
      popular: true,
    },
    {
      name: 'Enterprise Sync',
      price: billingCycle === 'monthly' ? 149 : 119,
      desc: 'Dedicated custom routing and security validation.',
      features: [
        'Unlimited monthly transactions',
        'Custom AI training on stock variables',
        'Dedicated carrier account bypass API',
        'Custom SLAs & security ledger validation',
        'Dedicated Solutions Architect node',
      ],
      popular: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 font-sans">
      
      {/* Header */}
      <div className="mb-16 text-center max-w-xl mx-auto space-y-4">
        <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold block">
          SUBSCRIPTION NODES
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
          Sleek Pricing for E-commerce Leaders
        </h2>
        <p className="text-text-secondary text-sm">
          No hidden fees or tariff surcharges. Scale up or down as your volume shifts.
        </p>

        {/* Toggle Switch */}
        <div className="inline-flex items-center justify-center p-1 rounded-full bg-card-bg border border-border mt-4">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold font-display tracking-wider transition-all cursor-pointer ${
              billingCycle === 'monthly' ? 'bg-primary text-[#0A0E17] font-bold' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            MONTHLY
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold font-display tracking-wider transition-all cursor-pointer ${
              billingCycle === 'yearly' ? 'bg-primary text-[#0A0E17] font-bold' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            ANNUAL (-20%)
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
        {tiers.map((tier, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border bg-card-bg/40 p-6 flex flex-col justify-between saas-card relative overflow-hidden transition-all duration-300 ${
              tier.popular 
                ? 'border-primary/50 shadow-[0_0_30px_rgba(6,182,212,0.08)] ring-1 ring-primary/20 scale-[1.02]' 
                : 'border-border hover:border-primary/20'
            }`}
          >
            {tier.popular && (
              <div className="absolute top-4 right-4 bg-primary/10 border border-primary/30 text-primary font-mono text-[9px] font-bold tracking-wider px-2 py-0.5 rounded">
                MOST POPULAR
              </div>
            )}

            <div className="space-y-4 text-left">
              <h3 className="font-display text-base font-bold text-text-primary uppercase tracking-wide">
                {tier.name}
              </h3>
              
              <div className="flex items-baseline">
                <span className="font-display text-4xl font-extrabold text-text-primary">
                  ${tier.price}
                </span>
                <span className="font-mono text-xs text-text-secondary ml-1">
                  / month
                </span>
              </div>

              <p className="font-sans text-xs text-text-secondary leading-snug">
                {tier.desc}
              </p>

              {/* Feature List */}
              <ul className="space-y-2.5 pt-4 border-t border-border/80 text-xs">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start space-x-2 text-text-secondary">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing Button CTA */}
            <div className="pt-6 mt-6 border-t border-border/80">
              <button
                className={`w-full flex items-center justify-center space-x-2 py-3 rounded-xl font-display text-xs font-bold tracking-wider transition-all cursor-pointer ${
                  tier.popular
                    ? 'bg-primary text-[#0A0E17] hover:bg-primary/90 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                    : 'bg-card-bg hover:bg-border/30 text-text-primary border border-border hover:border-primary/25'
                }`}
              >
                <span>Deploy Node</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ROI Calculator Section */}
      <div className="rounded-2xl border border-border bg-card-bg/20 p-8 saas-card max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Calculator Inputs */}
          <div className="md:col-span-7 text-left space-y-5">
            <div>
              <span className="font-mono text-[9px] text-primary uppercase font-bold tracking-widest block mb-1">INTERACTIVE ROI ESTIMATOR</span>
              <h3 className="font-display text-lg font-bold text-text-primary uppercase tracking-wide">
                Calculate your savings payload
              </h3>
              <p className="text-text-secondary text-xs font-sans leading-relaxed mt-1">
                Enter your average monthly shop revenue. See how many operational hours and carrier costs 
                Janitox’s automation blocks will save you.
              </p>
            </div>

            {/* Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between font-mono text-[10px] text-text-secondary">
                <span>ESTIMATED SHOP REVENUE</span>
                <span className="text-primary font-bold">${monthlyRevenue.toLocaleString()} / mo</span>
              </div>
              <input
                type="range"
                min="5000"
                max="250000"
                step="5000"
                value={monthlyRevenue}
                onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>
          </div>

          {/* Right Calculator Outputs */}
          <div className="md:col-span-5 grid grid-cols-1 gap-4 font-mono text-[10px]">
            <div className="p-4 bg-background/50 border border-border/80 rounded-xl text-left space-y-1">
              <span className="block text-text-secondary/60 uppercase text-[8px]">Monthly hours saved</span>
              <span className="block text-xl font-bold text-primary tracking-wide text-glow">
                ~ {hoursSaved} Hours
              </span>
              <span className="block text-text-secondary text-[8.5px]">Automated catalog matching</span>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/25 rounded-xl text-left space-y-1">
              <span className="block text-primary/60 uppercase text-[8px]">ESTIMATED VALUE RECOVERY</span>
              <span className="block text-xl font-bold text-primary tracking-wide text-glow">
                + ${dollarsSaved.toLocaleString()} / mo
              </span>
              <span className="block text-text-secondary text-[8.5px]">Tariff optimization protection</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
