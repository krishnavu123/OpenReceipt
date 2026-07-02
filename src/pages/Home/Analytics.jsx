import React from "react";
import { Shield, Sparkles, Sprout, BarChart3, Database, Award } from "lucide-react";

function Analytics() {
  const features = [
    {
      icon: <Sparkles size={20} />,
      title: "e-Receipts",
      description: "Instant mobile-ready receipts optimized for clean readability, sharing, and downloads."
    },
    {
      icon: <Award size={20} />,
      title: "Tax Compliant",
      description: "Fully matches Indian GST standards, itemized CGST/SGST breakdowns, and digital invoice regulations."
    },
    {
      icon: <Sprout size={20} />,
      title: "Eco Friendly",
      description: "Eliminate thermal paper waste completely. Save trees and reduce toxic BPA chemical exposure at checkout."
    },
    {
      icon: <BarChart3 size={20} />,
      title: "Instant Sync",
      description: "Automatically sync transaction logs and feedback data back to your primary merchant database dashboard."
    },
    {
      icon: <Shield size={20} />,
      title: "Secure Storage",
      description: "Bank-grade end-to-end encryption of all receipts. Fully compliant with DPDP, CCPA, and GDPR data laws."
    },
    {
      icon: <Database size={20} />,
      title: "Merchant Portal",
      description: "Track customer feedback, analyze sales metrics, and schedule custom discount campaigns in real time."
    }
  ];

  return (
    <section className="w-full py-8 md:py-12 bg-white flex flex-col items-center" id="for-merchants">
      <div className="w-full max-w-[1200px] px-6 flex flex-col items-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
        
        {/* Header */}
        <div className="text-center max-w-[600px] mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[3px] text-[#9A6EFF] uppercase bg-[#9A6EFF]/10 px-3 py-1 rounded-full">
            REAL-WORLD READY
          </span>
          <h2 className="mt-4 text-[36px] md:text-[44px] font-extrabold text-[#111827] leading-tight tracking-tight">
            Built for the real world
          </h2>
          <p className="mt-4 text-slate-500 text-[16px] leading-relaxed">
            Designed to handle millions of transactions everyday with unmatched security, uptime, and lightning-fast receipt delivery.
          </p>
        </div>

        {/* 6 Grid items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] hover:bg-white hover:border-[#9A6EFF]/30 hover:shadow-[0_10px_25px_rgba(154,110,255,0.04)] transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[#9A6EFF]/10 flex items-center justify-center text-[#9A6EFF] shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <h3 className="text-[17px] font-bold text-[#111827] mb-1.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-[14px] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Analytics;
