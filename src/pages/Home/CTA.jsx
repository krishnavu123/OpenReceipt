import React from "react";

function CTA() {
  return (
    <section className="w-full py-8 md:py-12 px-6">
      <div className="max-w-[1000px] mx-auto bg-[#9A6EFF]/5 rounded-[32px] md:rounded-[40px] p-8 md:p-16 text-center border border-[#9A6EFF]/10">
        <h2 className="text-[32px] md:text-[48px] font-bold text-[#111827] mb-4">
          Join the future of receipts.
        </h2>
        <p className="text-[15px] md:text-[18px] text-[#6B7280] mb-8 max-w-[600px] mx-auto">
          Join the waitlist and be the first to put OpenReceipt on your counter.
        </p>
        
        <div className="flex flex-col md:flex-row justify-center gap-4 max-w-[500px] mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full md:flex-1 h-[52px] px-6 rounded-full border border-[#E5E7EB] bg-white focus:outline-none focus:ring-2 focus:ring-[#9A6EFF]/20"
          />
          <button className="w-full md:w-auto h-[52px] px-8 rounded-full bg-[#9A6EFF] text-white font-semibold hover:bg-[#8758F7] transition shadow-[0_6px_20px_rgba(154,110,255,0.25)]">
            Get Early Access
          </button>
        </div>
        <p className="text-[11px] text-slate-400 mt-6 uppercase tracking-widest">
          No spam. Just the launch.
        </p>
      </div>
    </section>
  );
}

export default CTA;