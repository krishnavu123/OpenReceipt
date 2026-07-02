import React from "react";
import { WifiOff, Zap, Code, BarChart3, Monitor, Wallet } from "lucide-react";

const features = [
  { icon: WifiOff, title: "Offline-first", desc: "The receipt and its QR always print — internet or not. The digital copy syncs the second you're back online." },
  { icon: Zap, title: "Zero-typing claim", desc: "No amount to key in, no phone number at the till. The QR carries everything." },
  { icon: Code, title: "Universal format support", desc: "ESC/POS, PDF, PCL, PostScript, plain text — OpenReceipt reads them all and renders a clean invoice." },
  { icon: BarChart3, title: "Merchant dashboard", desc: "Every invoice, every terminal, one view. Track what's been issued and claimed." },
  { icon: Monitor, title: "Smart counter display", desc: "A second screen at the till shows the QR big and bright — customers scan without touching paper." },
  { icon: Wallet, title: "Mobile wallet + OCR", desc: "Every receipt auto-organized by merchant, date, and category. Snap paper ones too.", isComingSoon: true }
];

function Companies() {
  return (
    <section className="w-full py-8 md:py-12 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <span className="text-[#9A6EFF] text-[12px] font-bold tracking-[0.2em] uppercase">
          Why OpenReceipt
        </span>
        <h2 className="text-[32px] md:text-[40px] font-bold text-[#111827] mt-3 mb-12">
          Designed for reality.
        </h2>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div key={index} className={`p-8 border border-[#E5E7EB] rounded-2xl ${item.isComingSoon ? "bg-gray-50" : "bg-white"}`}>
              <div className="w-10 h-10 flex items-center justify-center bg-[#F3F4F6] rounded-lg text-[#9A6EFF] mb-6">
                <item.icon size={20} />
              </div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[18px] font-bold text-[#111827]">{item.title}</h3>
                {item.isComingSoon && (
                  <span className="text-[10px] font-bold bg-[#EDE9FE] text-[#7C3AED] px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Coming Soon
                  </span>
                )}
              </div>
              <p className="text-[14px] text-[#6B7280] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Companies;