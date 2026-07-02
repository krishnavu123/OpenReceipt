import React from "react";
import { IndianRupee, CreditCard, MessageSquare } from "lucide-react";

function Statistics() {
  return (
    <section className="w-full py-8 md:py-12 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Statistics Grid */}
        <div className="text-center">
          <h3 className="text-[14px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-12">
            Small footprint. Big reach.
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: "< 3s", label: "From print to claimed" },
              { val: "5+", label: "Print formats supported" },
              { val: "0", label: "New devices to buy" },
              { val: "100%", label: "Prints, online or off" },
            ].map((stat, i) => (
              <div key={i} className="bg-[#9A6EFF]/5 border border-[#9A6EFF]/10 rounded-2xl p-6 flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
                <div className="text-[36px] font-extrabold text-[#9A6EFF] mb-1">{stat.val}</div>
                <div className="text-[13px] text-slate-600 font-semibold text-center">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Statistics;