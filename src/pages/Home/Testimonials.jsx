import React from "react";
import { CreditCard, Landmark, Smartphone } from "lucide-react";

function Testimonials() {
  const methods = [
    {
      icon: <Smartphone className="text-[#9A6EFF]" size={28} />,
      title: "UPI Dynamic QR",
      description: "Generate dynamic UPI QR codes directly on thermal print streams for lightning-fast scanning and immediate payments."
    },
    {
      icon: <CreditCard className="text-[#9A6EFF]" size={28} />,
      title: "Rupay & Cards",
      description: "Seamlessly links with major Indian POS card systems to log Mastercard, Visa, and RuPay transactions."
    },
    {
      icon: <Landmark className="text-[#9A6EFF]" size={28} />,
      title: "Bank Grade Security",
      description: "Direct bank-to-bank settlement verification ensuring no middleware failures, delay latency, or gateway outages."
    }
  ];

  return (
    <section className="w-full py-8 md:py-12 bg-white flex flex-col items-center">
      <div className="w-full max-w-[1200px] px-6 text-center flex flex-col items-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
        
        {/* Header */}
        <div className="max-w-[750px] mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[3px] text-[#9A6EFF] uppercase bg-[#9A6EFF]/10 px-3 py-1 rounded-full">
            PAYMENTS & COMPLIANCE
          </span>
          <h2 className="mt-5 text-[32px] md:text-[42px] font-extrabold text-[#111827] leading-tight tracking-tight">
            UPI, cards, and SMS claims — out of the box.
          </h2>
          <p className="mt-4 text-slate-500 text-[16px] leading-relaxed">
            OpenReceipt works with standard Indian payment methods and checkout environments. Print dynamic UPI codes for instant checkout, deliver claim links via SMS, and ensure bank-grade transaction compliance.
          </p>
        </div>

        {/* Dynamic Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {methods.map((method, idx) => (
            <div 
              key={idx}
              className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(154,110,255,0.04)] hover:border-[#9A6EFF]/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#9A6EFF]/5 border border-[#9A6EFF]/10 flex items-center justify-center mb-6">
                {method.icon}
              </div>
              <h4 className="text-[18px] font-bold text-[#111827] mb-2">
                {method.title}
              </h4>
              <p className="text-slate-500 text-[14px] leading-relaxed">
                {method.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
