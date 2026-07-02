import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    question: "Do I need to buy new hardware?",
    answer: "No. OpenReceipt works with the thermal printer and POS you already have. The agent installs as software."
  },
  {
    question: "What happens if the internet goes down?",
    answer: "OpenReceipt continues to operate offline and will sync the data once your connection is restored."
  },
  {
    question: "Does my customer need to install an app?",
    answer: "No, customers can access their digital receipts directly through their web browser after scanning the QR code."
  }
];

function FAQ() {
  // Set index 0 to be open by default to match image_198fdd.png
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full py-8 md:py-12 px-6 bg-white">
      <div className="max-w-[800px] mx-auto">
        
        {/* Section Header */}
        <h2 className="text-[32px] md:text-[40px] font-bold text-[#111827] mt-3 mb-12">
          Good questions?
        </h2>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-bold text-[#111827] text-[16px]">
                  {item.question}
                </span>
                {/* Changes based on state to match image_198fdd.png */}
                {openIndex === index ? (
                  <ChevronUp size={20} className="text-[#111827]" />
                ) : (
                  <ChevronDown size={20} className="text-[#111827]" />
                )}
              </button>
              
              {/* Only show answer if index matches */}
              {openIndex === index && (
                <div className="px-6 pb-6 pt-0 text-[14px] text-[#6B7280]">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;