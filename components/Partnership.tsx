import React from 'react';
import { FaUsers, FaBullseye, FaRocket, FaChartLine } from 'react-icons/fa';
import { LuCheck } from 'react-icons/lu';

const partnershipFeatures = [
  {
    number: "01",
    title: "Stronger Together",
    description: "Two elite engineering cultures unified into one agile force, dedicated to delivering seamless digital outcomes in Qatar.",
    icon: FaUsers,
    highlight: "Collaborative Teamwork"
  },
  {
    number: "02",
    title: "Client-Centric Focus",
    description: "Your business metrics are our priority. We engineer custom architectures tailored specifically to your revenue and operational goals.",
    icon: FaBullseye,
    highlight: "Dedicated Qatar Account"
  },
  {
    number: "03",
    title: "Future-Ready Architecture",
    description: "Harnessing cloud-native microservices, AI automation, and scalable Next.js stacks built to thrive over the next decade.",
    icon: FaRocket,
    highlight: "Modern Cloud-Native"
  },
  {
    number: "04",
    title: "Long-Term Value Creation",
    description: "We go beyond initial deployment with continuous SLA support, security monitoring, and incremental feature evolution.",
    icon: FaChartLine,
    highlight: "Continuous SLA Support"
  }
];

export default function Partnership() {
  return (
    <section className="w-full pt-14 pb-12 px-6 sm:px-10 lg:px-12 bg-white border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-2xl reveal-left">
            <span className="text-[#00C265] text-sm font-bold tracking-[0.15em] uppercase mb-3 block">
              OUR PARTNERSHIP
            </span>
            <h2 className="text-[#040f1a] text-2xl sm:text-3xl md:text-[38px] font-bold leading-tight">
              Empowering Business Growth with <br className="hidden md:block" />
              <span className="text-[#00C265]">Digital Solutions in Qatar</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-lg text-[14.5px] leading-relaxed reveal-right">
            Our partnership in custom software development is built on a shared commitment: uniting technology, human-centric design, and strategic execution to fuel business transformation in Doha.
          </p>
        </div>

        {/* 4 Modern Clean Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partnershipFeatures.map((item, idx) => {
            const Icon = item.icon;
            const isLeft = idx % 2 === 0;
            return (
              <div 
                key={idx}
                className={`${isLeft ? 'reveal-left' : 'reveal-right'} delay-${((idx % 4) + 1) * 100} bg-white rounded-none border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.11)] hover:-translate-y-1.5 transition-all duration-300 p-7 flex flex-col justify-between group relative overflow-hidden`}
              >
                {/* Top Green Accent Bar on Hover */}
                <div className="h-[3px] w-0 group-hover:w-full bg-[#00C265] transition-all duration-300 absolute top-0 left-0" />

                {/* Card Top Row: Icon + Watermark Number */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] group-hover:bg-[#00C265] group-hover:text-white flex items-center justify-center transition-all duration-300 text-xl shadow-xs">
                      <Icon />
                    </div>
                    <span className="text-gray-200 group-hover:text-[#00C265]/30 font-black text-2xl font-mono transition-colors">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-[#040f1a] text-lg sm:text-[19px] font-bold mb-3 leading-snug group-hover:text-[#00C265] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Highlight Tag */}
                <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-[#00C265]">
                  <LuCheck size={15} strokeWidth={2.5} />
                  <span>{item.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
