"use client";

import React, { useState } from 'react';
import { LuMessageSquarePlus } from 'react-icons/lu';
import DemoModal from './DemoModal';

export default function EnquirySidebar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Floating Enquiries Tab on Right Side */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 select-none">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="group relative flex flex-col items-center gap-2 py-3.5 px-2 sm:px-2.5 bg-gradient-to-b from-[#00D66E] via-[#00C265] to-[#00964D] text-white rounded-l-2xl shadow-[-5px_6px_25px_rgba(0,194,101,0.45)] border-l-2 border-y-2 border-white/30 hover:border-white/60 hover:-translate-x-1.5 hover:shadow-[-8px_8px_32px_rgba(0,194,101,0.65)] transition-all duration-300 cursor-pointer"
          aria-label="Send Enquiry"
          title="Click to Send Enquiry"
        >
          {/* Top Icon Badge */}
          <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white shadow-inner group-hover:bg-white group-hover:text-[#00C265] group-hover:scale-110 transition-all duration-300">
            <LuMessageSquarePlus size={15} />
          </span>

          {/* Vertical Text */}
          <span className="[writing-mode:vertical-rl] text-[11px] sm:text-[12px] font-black tracking-[0.22em] text-white uppercase py-1">
            Enquiries
          </span>
        </button>
      </div>

      {/* Consultation / Enquiry Modal */}
      <DemoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Send an Enquiry"
        subtitle="Fill out the form below and our team will get back to you shortly."
      />
    </>
  );
}
