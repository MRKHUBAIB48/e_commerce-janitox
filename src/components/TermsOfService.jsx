import React from 'react';

export default function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 font-sans text-[#2D221E]">
      <div className="text-center mb-12">
        <span className="text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">Legal Documentation</span>
        <h1 className="font-display text-4xl font-extrabold mt-3 mb-4">Terms of Services</h1>
        <p className="text-[#7A6F6A] text-sm max-w-2xl mx-auto">
          Please read these terms carefully before using our botanical cosmetic services.
        </p>
      </div>
      
      <div className="space-y-8 bg-[#FAF6F4] p-8 md:p-12 rounded-[32px] border border-[#E5DDD9] text-sm leading-relaxed text-[#5A514D]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">1. Acceptance of Terms</h2>
          <p>By accessing or using the JANITOX Beauty website and services, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">2. Products and Purchases</h2>
          <p>All purchases through our site or other transactions for the sale of goods formed through the Website, or resulting from visits made by you, are governed by our Terms of Sale. We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">3. Medical Disclaimer</h2>
          <p>The products and claims made about specific products on or through this Site have not been evaluated by the United States Food and Drug Administration and are not approved to diagnose, treat, cure or prevent disease. The information provided on this site is for informational purposes only.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">4. Intellectual Property</h2>
          <p>The Service and its original content, features, and functionality are and will remain the exclusive property of JANITOX and its licensors. The Service is protected by copyright, trademark, and other laws of both the Pakistan and foreign countries.</p>
        </section>
      </div>
    </div>
  );
}
