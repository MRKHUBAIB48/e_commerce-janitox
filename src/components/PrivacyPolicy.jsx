import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 font-sans text-[#2D221E]">
      <div className="text-center mb-12">
        <span className="text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">Legal Documentation</span>
        <h1 className="font-display text-4xl font-extrabold mt-3 mb-4">Privacy Policy</h1>
        <p className="text-[#7A6F6A] text-sm max-w-2xl mx-auto">
          Last updated: August 2026. Your privacy is critically important to us at JANITOX Beauty.
        </p>
      </div>
      
      <div className="space-y-8 bg-[#FAF6F4] p-8 md:p-12 rounded-[32px] border border-[#E5DDD9] text-sm leading-relaxed text-[#5A514D]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, and other information you choose to provide.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">2. How We Use Your Data</h2>
          <p>We may use the information we collect about you to provide, maintain, and improve our services, including, for example, to facilitate payments, send receipts, provide products and services you request, develop new features, provide customer support to Users and Drivers, develop safety features, authenticate users, and send product updates and administrative messages.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">3. Data Sharing</h2>
          <p>We do not share your personal information with third parties except as described in this privacy policy. We may share your personal information with vendors, consultants, marketing partners, and other service providers who need access to such information to carry out work on our behalf.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#2D221E] mb-3">4. Security Measures</h2>
          <p>JANITOX takes reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.</p>
        </section>
      </div>
    </div>
  );
}
