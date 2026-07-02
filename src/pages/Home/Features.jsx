import React from "react";
import { Cpu, RefreshCw, Smartphone } from "lucide-react";

const steps = [
  {
    icon: Cpu,
    title: "Plug & Play",
    description: "Connect OpenReceipt in-line between POS and printer in seconds."
  },
  {
    icon: RefreshCw,
    title: "Auto-Replace",
    description: "Voucher prints, QR is generated and printed instantly."
  },
  {
    icon: Smartphone,
    title: "Push to Apps",
    description: "The digital copy is claimed, saved, and synced instantly."
  }
];

function Features() {
  return (
    <section className="w-full py-8 md:py-12 bg-white px-6">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <h2 className="text-[36px] md:text-[44px] font-bold text-[#111827] mb-12">
          How it works.
        </h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="border border-[#E5E7EB] rounded-2xl p-8 bg-white hover:shadow-md transition-shadow">
              <div className="w-10 h-10 flex items-center justify-center bg-[#9A6EFF]/10 rounded-lg text-[#9A6EFF] mb-6">
                <step.icon size={20} />
              </div>
              <h3 className="text-[18px] font-bold text-[#111827] mb-3">{step.title}</h3>
              <p className="text-[14px] text-[#6B7280] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;