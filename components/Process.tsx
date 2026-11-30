import React from 'react';
import { LuSearch, LuFileText, LuPenTool, LuCode, LuRocket, LuHeadphones, LuArrowRight } from 'react-icons/lu';

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Discovery & Audit",
      description: "Deep dive into your Qatar business workflows, user personas, and technical requirements.",
      icon: LuSearch
    },
    {
      number: "02",
      title: "Agile Planning",
      description: "Define sprint milestones, system architecture, database models, and delivery roadmaps.",
      icon: LuFileText
    },
    {
      number: "03",
      title: "UI/UX Design",
      description: "Craft user-centric, bilingual (Arabic & English) interactive prototypes and design systems.",
      icon: LuPenTool
    },
    {
      number: "04",
      title: "Full-Stack Dev",
      description: "Engineer clean, secure code utilizing Next.js, Node.js, and cloud-native microservices.",
      icon: LuCode
    },
    {
      number: "05",
      title: "QA & Cloud Launch",
      description: "Rigorous cross-device testing, security penetration checks, and zero-downtime deployment.",
      icon: LuRocket
    },
    {
      number: "06",
      title: "24/7 SLA Support",
      description: "Continuous proactive monitoring, speed optimizations, and ongoing feature expansion.",
      icon: LuHeadphones
    }
  ];

  return (
    <section className="w-full bg-[#fcfdfd] pt-14 pb-16 px-6 sm:px-10 lg:px-12 border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="reveal-left">
            <span className="text-[#00C265] text-sm font-bold tracking-[0.15em] uppercase mb-3 block">
              OUR PROCESS
            </span>
            <h2 className="text-[#040f1a] text-2xl sm:text-3xl md:text-[38px] font-bold leading-tight">
              From Idea to <span className="text-[#00C265]">Software Innovation</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-lg text-[14.5px] leading-relaxed reveal-right">
            A transparent and battle-tested 6-step engineering methodology engineered for speed, security, and measurable ROI for your business in Qatar.
          </p>
        </div>

        {/* 6 Connected Modern Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLeft = index % 2 === 0;
            return (
              <div 
                key={index}
                className={`${isLeft ? 'reveal-left' : 'reveal-right'} delay-${((index % 6) + 1) * 80} bg-white rounded-none border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.11)] hover:-translate-y-1.5 transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between group relative overflow-hidden`}
              >
                {/* Top Green Accent Bar on Hover */}
                <div className="h-[3px] w-0 group-hover:w-full bg-[#00C265] transition-all duration-300 absolute top-0 left-0" />

                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#00C265] font-black text-2xl font-mono tracking-tight">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-none bg-[#00C265]/10 text-[#00C265] group-hover:bg-[#00C265] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-[#040f1a] text-[16px] font-bold mb-2 leading-snug group-hover:text-[#00C265] transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-[13px] leading-relaxed font-normal mb-4">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Step Indicator */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-400 group-hover:text-[#00C265] transition-colors">
                  <span>Step {step.number}</span>
                  <LuArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
