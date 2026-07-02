import React from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
import mobileImage from "../../assets/mobile.png";

function MobileApp() {
  const integrationBullets = [
    "Automatic digital sync back to merchant database",
    "Every terminal, every transaction tracked.",
    "No complex POS software integrations required"
  ];

  const customerBullets = [
    "Scan to claim in under a second",
    "Export instantly to PDF, CSV, or accounting software",
    "Organized automatically by date, vendor, and category"
  ];

  return (
    <section className="w-full py-8 md:py-12 bg-white flex flex-col items-center" id="for-customers">
      <div className="w-full max-w-[1200px] px-6 flex flex-col items-center space-y-24 md:space-y-32" style={{ marginLeft: "auto", marginRight: "auto" }}>
        
        {/* Section 1: Own your customer experience. (Text on left, Dashboard/Chart on right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Left */}
          <div>
            <span className="text-[11px] font-bold tracking-[3px] text-[#9A6EFF] uppercase bg-[#9A6EFF]/10 px-3 py-1 rounded-full">
              MERCHANT PORTAL
            </span>
            <h2 className="mt-5 text-[32px] md:text-[42px] font-extrabold text-[#111827] leading-tight tracking-tight">
              Own your customer <br />experience.
            </h2>
            <p className="mt-4 text-slate-500 text-[16px] leading-relaxed">
              Understand customer habits without violating privacy. Sync feedback, metrics, and transaction details directly back to your database in real time.
            </p>
            
            <ul className="mt-8 space-y-3.5">
              {integrationBullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-[#9A6EFF] shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-[15px] font-medium">{bullet}</span>
                </li>
              ))}
            </ul>

            <button className="mt-8 font-semibold text-[15px] text-[#9A6EFF] hover:text-[#8758F7] transition flex items-center gap-1 group">
              Explore merchant features 
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Interactive/Mockup Chart Right */}
          <div className="bg-white p-8 rounded-2xl border border-[#E5E7EB] shadow-[0_15px_40px_rgba(0,0,0,0.02)]">
            <div className="flex justify-between items-center pb-6 border-b border-slate-100">
              <div>
                <h4 className="text-[16px] font-bold text-slate-800">Monthly Digital Receipts</h4>
                <p className="text-[12px] text-slate-400">Total paper saved: 2,450 meters</p>
              </div>
              <span className="text-[11px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                +45% this month
              </span>
            </div>

            {/* Simple Dynamic SVG/CSS Chart Mockup */}
            <div className="mt-8 h-[200px] flex items-end justify-between gap-3 px-2">
              <div className="w-full flex flex-col items-center gap-2">
                <div className="w-full bg-[#9A6EFF]/10 rounded-t-md h-[40px] hover:bg-[#9A6EFF] transition-all duration-300"></div>
                <span className="text-[10px] text-slate-400 font-bold">Jan</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2">
                <div className="w-full bg-[#9A6EFF]/10 rounded-t-md h-[80px] hover:bg-[#9A6EFF] transition-all duration-300"></div>
                <span className="text-[10px] text-slate-400 font-bold">Feb</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2">
                <div className="w-full bg-[#9A6EFF]/20 rounded-t-md h-[120px] hover:bg-[#9A6EFF] transition-all duration-300"></div>
                <span className="text-[10px] text-slate-400 font-bold">Mar</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2">
                <div className="w-full bg-[#9A6EFF]/30 rounded-t-md h-[110px] hover:bg-[#9A6EFF] transition-all duration-300"></div>
                <span className="text-[10px] text-slate-400 font-bold">Apr</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2">
                <div className="w-full bg-[#9A6EFF]/45 rounded-t-md h-[150px] hover:bg-[#9A6EFF] transition-all duration-300"></div>
                <span className="text-[10px] text-slate-400 font-bold">May</span>
              </div>
              <div className="w-full flex flex-col items-center gap-2">
                <div className="w-full bg-[#9A6EFF] rounded-t-md h-[180px] shadow-[0_4px_12px_rgba(154,110,255,0.2)]"></div>
                <span className="text-[10px] text-[#9A6EFF] font-bold">Jun</span>
              </div>
            </div>
          </div>

        </div>

        {/* Section 2: Never lose a receipt again (Image Mockup Left, Text Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-0">
          
          {/* Mockup Left */}
          <div className="order-2 lg:order-1 flex justify-center">
            <img 
              src={mobileImage} 
              alt="Mobile App View" 
              className="w-full max-w-[440px] md:max-w-[650px] h-auto object-contain rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.06)] transition-transform duration-500 hover:scale-[1.02] select-none"
            />
          </div>

          {/* Text Right */}
          <div className="order-1 lg:order-2">
            <span className="text-[11px] font-bold tracking-[3px] text-[#9A6EFF] uppercase bg-[#9A6EFF]/10 px-3 py-1 rounded-full">
              CUSTOMER APP
            </span>
            <h2 className="mt-5 text-[32px] md:text-[42px] font-extrabold text-[#111827] leading-tight tracking-tight">
              Never lose a receipt <br />again.
            </h2>
            <p className="mt-4 text-slate-500 text-[16px] leading-relaxed">
              No need to fill out sign-up forms, download app stores, or verify email log-ins. Customers scan the dynamic QR on your printed receipt with their default camera app to claim, share, filter, and organize receipts in less than a second.
            </p>
            
            <ul className="mt-8 space-y-3.5">
              {customerBullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-[#9A6EFF] shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-[15px] font-medium">{bullet}</span>
                </li>
              ))}
            </ul>

            <button className="mt-8 font-semibold text-[15px] text-[#9A6EFF] hover:text-[#8758F7] transition flex items-center gap-1 group">
              See the customer experience 
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MobileApp;
