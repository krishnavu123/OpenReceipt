import React from "react";
import { ReceiptText } from "lucide-react";

function Navbar() {
  return (
    <header className="w-full h-[72px] bg-white border-b border-[#E5E7EB] fixed top-0 z-50">
      <div className="relative w-full flex h-full max-w-[1440px] items-center justify-between px-6 md:px-[48px]" style={{ marginLeft: "auto", marginRight: "auto" }}>

        {/* Logo */}
        <div className="flex items-center gap-[8px]">
          <div className="flex h-[24px] w-[24px] items-center justify-center rounded-[6px] bg-[#9A6EFF]">
            <ReceiptText size={14} className="text-white" />
          </div>

          <h1 className="text-[16px] font-semibold text-[#111827]">
            OpenReceipt
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:block absolute left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-[40px]">
            <li>
              <a
                href="#how-it-works"
                className="text-[14px] font-medium text-[#374151] hover:text-[#9A6EFF] transition"
              >
                How it works
              </a>
            </li>

            <li>
              <a
                href="#for-merchants"
                className="text-[14px] font-medium text-[#374151] hover:text-[#9A6EFF] transition"
              >
                For Merchants
              </a>
            </li>

            <li>
              <a
                href="#for-customers"
                className="text-[14px] font-medium text-[#374151] hover:text-[#9A6EFF] transition"
              >
                For Customers
              </a>
            </li>

            <li>
              <a
                href="#faq"
                className="text-[14px] font-medium text-[#374151] hover:text-[#9A6EFF] transition"
              >
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        {/* Button */}
        <button className="h-[40px] rounded-full bg-[#9A6EFF] px-[24px] text-[14px] font-semibold text-white shadow-[0_6px_20px_rgba(154,110,255,0.35)] transition-all duration-300 hover:bg-[#8758F7] hover:shadow-[0_8px_24px_rgba(154,110,255,0.45)]">
          Get Early Access
        </button>

      </div>
    </header>
  );
}

export default Navbar;