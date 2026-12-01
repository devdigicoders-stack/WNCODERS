"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LuArrowRight } from 'react-icons/lu';
import DemoModal from './DemoModal';
import { useRouter } from 'next/navigation';

const services = [
  {
    title: 'Web Development',
    description: 'Bespoke, high-speed corporate websites, web portals, and custom web applications engineered with Next.js and React.',
    image: '/Serivices/WhatsApp Image 2026-12-01 at 14.01.40.jpeg',
    href: '/services/web-development',
    tags: ['Next.js', 'React', 'Node.js', 'Bilingual RTL'],
  },
  {
    title: 'Mobile App Development',
    description: 'High-performance native and cross-platform iOS & Android mobile apps with smooth 60fps UI and robust cloud backends.',
    image: '/Serivices/WhatsApp Image 2026-12-01 at 14.02.19.jpeg',
    href: '/services/app-development',
    tags: ['Flutter', 'iOS & Android', 'React Native', 'API Sync'],
  },
  {
    title: 'Cloud Solutions & DevOps',
    description: 'Enterprise-grade cloud infrastructure, automated CI/CD pipelines, containerization, and 99.99% uptime guarantees.',
    image: '/Serivices/WhatsApp Image 2026-12-01 at 14.04.35.jpeg',
    href: '/services/cloud-devops',
    tags: ['AWS', 'Azure Cloud', 'Docker', 'Kubernetes'],
  },
  {
    title: 'UI/UX Design & Prototyping',
    description: 'User-centric wireframes, modern design systems, and clickable prototypes crafted to maximize customer retention.',
    image: '/Serivices/WhatsApp Image 2026-12-01 at 14.06.26.jpeg',
    href: '/services/ui-ux-design',
    tags: ['Figma', 'Design Systems', 'User Journey', 'Wireframing'],
  },
  {
    title: 'Database & API Integration',
    description: 'Secure microservices, high-concurrency database architecture, and seamless integrations with Qatar payment gateways.',
    image: '/Serivices/WhatsApp Image 2026-12-01 at 14.12.13.jpeg',
    href: '/services/database-api-integration',
    tags: ['REST & GraphQL', 'PostgreSQL', 'MongoDB', 'QPay'],
  },
  {
    title: 'Digital Marketing & SEO',
    description: 'Data-driven search engine optimization, Google Ads management, and growth marketing to dominate Qatar search rankings.',
    image: '/Serivices/WhatsApp Image 2026-12-01 at 14.08.10.jpeg',
    href: '/services/digital-marketing',
    tags: ['Qatar SEO', 'Google Ads', 'Local Ranking', 'Lead Gen'],
  },
];

export default function Services() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <section className="w-full bg-[#f8f9fa] py-20 px-6 sm:px-10 lg:px-12 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="reveal-left">
              <span className="text-[#00C265] text-sm font-bold tracking-[0.15em] uppercase mb-3 block">
                OUR SERVICES
              </span>
              <h2 className="text-[#040f1a] text-2xl sm:text-3xl md:text-[36px] font-bold leading-tight">
                Empowering Business Growth with <span className="text-[#00C265]">Digital Solutions in Qatar</span>
              </h2>
            </div>
            <Link 
              href="/services" 
              className="inline-flex items-center gap-2 px-6 py-2.5 border-[1.5px] border-[#00C265] text-[#00C265] hover:bg-[#00C265] hover:text-white rounded-lg font-bold transition-all shadow-xs shrink-0 reveal-right"
            >
              <span>View All Services</span>
              <LuArrowRight size={18} />
            </Link>
          </div>

          {/* Services Grid: Exactly 3 Cards per Row, in 2 Rows (Bigger, Richer Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                onClick={() => service.href ? router.push(service.href) : setIsModalOpen(true)}
                className={`${index % 2 === 0 ? 'reveal-left' : 'reveal-right'} delay-${((index % 3) + 1) * 100} bg-white rounded-lg overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_42px_rgba(0,0,0,0.11)] hover:-translate-y-1.5 border border-gray-100 hover:border-[#00C265] transition-all duration-300 group flex flex-col justify-between cursor-pointer relative`}
              >
                {/* Top Service Banner Image */}
                <div className="relative w-full aspect-[2/1] bg-slate-50 border-b border-gray-100 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Title */}
                    <h3 className="text-[#040f1a] text-xl sm:text-[22px] font-bold mb-3 leading-snug group-hover:text-[#00C265] transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 text-[14.5px] leading-relaxed mb-6 font-normal">
                      {service.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.tags.map((tag, tagIdx) => (
                        <span 
                          key={tagIdx}
                          className="px-2.5 py-1 bg-slate-50 border border-slate-100 text-slate-600 text-[11.5px] font-semibold rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Row */}
                  <div className="pt-5 border-t border-gray-100 flex items-center justify-between mt-auto">
                    <span className="text-[#00C265] font-bold text-[14px] flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                      Explore Service
                    </span>
                    <div className="w-8 h-8 rounded-md bg-[#00C265]/10 text-[#00C265] group-hover:bg-[#00C265] group-hover:text-white flex items-center justify-center transition-all shadow-xs shrink-0">
                      <LuArrowRight size={15} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
