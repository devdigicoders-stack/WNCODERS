import React from 'react';
import Image from 'next/image';
import { LuArrowRight } from 'react-icons/lu';

export interface ServiceOfferingItem {
  title: string;
  desc: string;
  image: string;
}

interface ServiceOfferingGridProps {
  offerings: ServiceOfferingItem[];
  badgeLabel: string;
  onSelect: (offeringTitle: string) => void;
}

/** Shared responsive 3-column card grid for service offering banners. */
export default function ServiceOfferingGrid({
  offerings,
  badgeLabel,
  onSelect,
}: ServiceOfferingGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
      {offerings.map((offer, idx) => (
        <div
          key={idx}
          onClick={() => onSelect(offer.title)}
          className="bg-white rounded-none border border-gray-100 hover:border-[#00C265]/50 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group cursor-pointer"
        >
          <div className="relative w-full aspect-[2/1] bg-slate-50 border-b border-gray-100 overflow-hidden">
            <Image
              src={offer.image}
              alt={offer.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
              unoptimized
            />
          </div>

          <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between text-left">
            <div>
              <h3 className="text-lg sm:text-[19px] font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                {offer.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                {offer.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[11px] font-semibold uppercase tracking-wider">
                {badgeLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#00C265] font-bold text-xs uppercase tracking-wider group-hover:gap-2.5 transition-all">
                Get Quote <LuArrowRight size={14} />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
