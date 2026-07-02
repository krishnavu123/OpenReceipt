import React from "react";
import { QrCode, Printer, FileText, FileCode } from "lucide-react";
import phoneImage from "../../assets/phone.png";

const GridPlusIcon = () => (
  <svg className="w-10 h-10 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <line x1="17.5" y1="14" x2="17.5" y2="21" />
    <line x1="14" y1="17.5" x2="21" y2="17.5" />
  </svg>
);

function Dashboard() {
  return (
    <section className="w-full bg-white flex flex-col items-center pt-8 md:pt-12 pb-8 md:pb-12">
      <div className="w-full max-w-[800px] px-6">
        
        {/* Card Container - Hidden on Mobile */}
        <div className="hidden md:flex bg-white border border-[#E5E7EB] rounded-2xl p-2 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] h-[140px] mb-10">
          <div className="flex-[4] flex flex-col items-center justify-center gap-2">
            <GridPlusIcon />
            <span className="text-[12px] font-bold text-[#111827] uppercase tracking-widest">
              Dashboard Preview
            </span>
          </div>
          <div className="w-[1px] bg-[#E5E7EB] my-4" />
          <div className="flex-[1] flex items-center justify-center">
            <QrCode size={32} className="text-[#111827] stroke-[1.5]" />
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center overflow-hidden">
          <img
            src={phoneImage}
            alt="Phone Preview"
            className="w-full max-w-[450px] md:max-w-[550px] h-auto object-contain transition-transform duration-500 hover:scale-[1.02] select-none"
            loading="eager"
          />
        </div>

        {/* Subtext */}
        <p className="text-center text-[#9CA3AF] text-[13px] mt-6 font-medium">
          One scan from paper to pocket.
        </p>

        {/* Printer compatibility formats */}
        <div className="mt-8 flex flex-col md:flex-row md:justify-between items-center md:items-end gap-6 md:gap-0">
          <div className="hidden md:flex flex-col gap-2">
            <h2 className="text-[20px] font-bold text-[#111827]">
              Works with the printer you already have.
            </h2>
            <p className="text-[13px] text-[#6B7280]">
              ESC/POS · PDF · PCL · PostScript · plain text — whatever your POS speaks.
            </p>
          </div>
          <div className="flex items-center justify-center gap-8 text-[#374151] font-semibold text-[14px]">
            <div className="flex items-center gap-2">
              <Printer size={18} className="text-[#9A6EFF]" /> ESC/POS
            </div>
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-[#9A6EFF]" /> PDF
            </div>
            <div className="flex items-center gap-2">
              <FileCode size={18} className="text-[#9A6EFF]" /> PCL
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Dashboard;
