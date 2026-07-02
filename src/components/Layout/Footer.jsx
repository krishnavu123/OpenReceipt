import React from "react";
import { ReceiptText } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full py-16 px-6 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8">
          
          {/* Logo Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <ReceiptText size={20} className="text-[#9A6EFF]" />
              <span className="font-bold text-[18px]">OpenReceipt</span>
            </div>
            <p className="text-[12px] text-slate-400">NEVER LOSE A RECEIPT AGAIN.</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] font-medium text-slate-600">
            {["How it works", "For Merchants", "For Customers", "FAQ", "Privacy"].map(link => (
              <a key={link} href="#" className="hover:text-[#9A6EFF] transition">{link}</a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[#F3F4F6] text-[12px] text-slate-400 gap-4 sm:gap-0">
          <p>© 2026 OPENRECEIPT. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600">TWITTER (X)</a>
            <a href="#" className="hover:text-slate-600">LINKEDIN</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;