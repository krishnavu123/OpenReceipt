import React from "react";
import { CheckCircle2, ArrowRight, QrCode } from "lucide-react";

function Customers() {
  return (
    // Added border-t and pt-16 to match the separator and spacing in image_1a0c36.png
    <section className="w-full pt-16 pb-24 px-6 bg-white border-t-2 border-blue-500">
      <div className="max-w-[1200px] mx-auto flex flex-col-reverse md:flex-row items-center gap-20">
        
        {/* Left: Receipt Preview Card Area */}
        <div className="relative flex-1 flex justify-center">
          {/* Main Receipt Card */}
          <div className="w-[320px] bg-white border border-[#E5E7EB] rounded-3xl p-8 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.1)] rotate-[-2deg]">
            <div className="w-full h-40 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
              <QrCode size={64} className="text-[#111827]" />
            </div>
            <h3 className="text-center font-bold text-[#111827] mb-1">The Coffee Club</h3>
            <p className="text-center text-[12px] text-slate-400 mb-6">Dec 14, 2025 · 14:52</p>
            <p className="text-center text-[24px] font-bold text-[#111827] mb-6">₹450.00</p>
            <button className="w-full h-[48px] rounded-xl bg-[#9A6EFF] text-white font-semibold text-[14px] hover:bg-[#8758F7] transition">
              CLAIM INVOICE
            </button>
          </div>
          
          {/* Claimed Badge */}
          <div className="absolute -left-16 top-10 bg-white border border-[#E5E7EB] px-3 py-1.5 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.06)] flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-500" strokeWidth={2.5} />
            <span className="text-[12px] font-bold text-[#111827] tracking-tight">Claimed!</span>
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex-1">
          <span className="text-[#9A6EFF] text-[12px] font-bold tracking-[0.2em] uppercase">
            FOR CUSTOMERS
          </span>
          <h2 className="text-[48px] font-bold text-[#111827] mt-3 mb-6 leading-tight">
            Never lose a receipt again.
          </h2>
          <p className="text-[16px] text-[#6B7280] mb-8 leading-relaxed">
            Scan the code on your receipt and it's yours — no app to download at the counter, no form to fill. Every receipt lands in one place, auto-sorted by shop, date, and category.
          </p>

          <ul className="space-y-4 mb-8">
            {[
              "One scan to claim — that's it.",
              "Auto-organized by merchant, date, and category.",
              "Yours forever, even if the paper's long gone."
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-3 text-[#374151] font-medium text-[15px]">
                <CheckCircle2 size={20} className="text-[#9A6EFF]" /> {text}
              </li>
            ))}
          </ul>

          <a href="#" className="inline-flex items-center gap-2 text-[#9A6EFF] font-semibold hover:gap-3 transition-all">
            Start keeping receipts <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Customers;