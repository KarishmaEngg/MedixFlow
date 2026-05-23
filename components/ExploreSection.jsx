"use client";

import Link from "next/link";

export default function InteractiveExplore() {
  return (
    <section className="w-full bg-[#f7f5f2] py-16 md:py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* --- LEFT SIDE: TEXT CONTENT (Explore Content) --- */}
        <div className="w-full lg:w-3/5 space-y-8">
          <div className="space-y-4">
            {/* Minimal Icon */}
            <div className="w-10 h-10 border border-gray-400 rounded-full flex items-center justify-center mb-6">
              <span className="text-xs text-gray-500 font-serif">AM</span>
            </div>
            
            <p className="text-[10px] md:text-xs tracking-[0.3em] text-gray-500 uppercase font-medium">
              Your Trusted Healthcare Partner
            </p>

            <h2 className="text-[38px] md:text-[52px] font-serif uppercase tracking-tight text-black leading-[1.1]">
              Explore the World of <br/> 
              <span className="text-[#e11d48]">MadixFlow Medical</span>
            </h2>
          </div>

          <div className="space-y-6 text-gray-700 text-[16px] md:text-[18px] leading-relaxed font-light max-w-2xl">
            <p>
              We know it’s not easy to stay healthy in a world like ours. It means
              eating the right things, taking time off, and putting in the hours. It
              means living in harmony with your mind, body, and soul.
            </p>
            
            <p className="italic">
              Our hope is to make this path to wellness easier with a little help from our{" "}
              <Link href="/healthcare" className="text-[#1f5fa9] cursor-pointer font-bold hover:underline transition">
                Healthcare products
              </Link>.
            </p>

            <p>
              There’s a lot that goes into choosing the right medicine. It begins with 
              extensive quality checks and ensuring we only stock the most trusted brands. 
              We gather the best pharmaceutical supplies to ensure your recovery is fast 
              and safe.
            </p>
            
            <p className="text-[13px] text-gray-500 border-t border-gray-200 pt-6">
              This commitment to your health is what keeps us going every day at MadixFlow Medical.
            </p>
          </div>
        </div>

        {/* --- RIGHT SIDE: IMAGE (PS Decor Style) --- */}
        <div className="w-full lg:w-2/5">
          <div className="relative rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[580px]">
            <img 
              src="https://images.unsplash.com/photo-1639772823849-6efbd173043c?q=80&w=687&auto=format&fit=crop" 
              alt="Healthcare Illustration" 
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
            />
          </div>
        </div>

      </div>

      {/* --- STATS SECTION (Clean & Minimal) --- */}
      <div className="mt-20 max-w-7xl mx-auto border-t border-gray-200 pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { stat: "500+", text: "TRUSTED MEDICINES" },
            { stat: "15+", text: "YEARS OF TRUST" },
            { stat: "10k+", text: "HAPPY CUSTOMERS" },
            { stat: "24/7", text: "AVAILABILITY" }
          ].map((item, idx) => (
            <div key={idx} className="space-y-2 group">
              <h3 className="text-[34px] md:text-[44px] font-serif text-[#e11d48] group-hover:text-[#e11d48] transition-colors">
                {item.stat}
              </h3>
              <p className="text-[10px] tracking-widest text-gray-400 uppercase font-bold">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}