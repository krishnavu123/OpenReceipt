
function Hero() {
  return (
    <section className="w-full bg-white flex flex-col items-center pb-8 md:pb-12">
      <div className="w-full max-w-[1200px] px-6 flex flex-col items-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
        <div className="w-full max-w-[800px] text-center flex flex-col items-center">
          
          {/* Badge */}
          <p className="mb-5 font-space-grotesk text-[12px] font-medium uppercase tracking-[4px] text-[#9A6EFF]">
            THE DIGITAL RECEIPT LAYER
          </p>

          {/* Heading */}
          <h1 className="font-space-grotesk text-[48px] md:text-[72px] font-extrabold leading-[52px] tracking-[-2px] text-[#111827] md:text-[72px] md:leading-[76px]">
            Every receipt.
            <br />
            Digital. Automatic.
          </h1>

          

          {/* Description */}
          <p className="hidden md:block mt-8 max-w-[604px] font-lexend text-[20px] font-light leading-[34px] text-[#6B7280]">
            OpenReceipt turns any printed receipt into a digital invoice your
            customers keep — a QR prints, they scan, they own it. No new
            hardware. No typing. Works even when the internet doesn't.
          </p>

          {/* Button Container */}
          <div className="hidden md:flex mt-10 flex-col items-center gap-5 sm:flex-row">

            <button className="h-[48px] rounded-full bg-[#9A6EFF] px-8 text-white shadow-[0_10px_25px_-5px_rgba(154,110,255,0.4)] hover:bg-[#8758F7] hover:-translate-y-[1px] transition-all duration-300 font-semibold text-[15px]">
              Get Early Access
            </button>

            <button className="flex items-center gap-2 font-lexend text-[15px] font-semibold text-[#111827] transition-colors duration-300 hover:text-[#9A6EFF]">
              See how it works <span className="text-[18px]">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;