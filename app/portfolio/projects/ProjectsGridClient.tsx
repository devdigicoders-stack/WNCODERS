"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight, LuExternalLink, LuFilter } from 'react-icons/lu';
import DemoModal from '@/components/DemoModal';

interface Project {
  title: string;
  category: string;
  image: string;
  desc?: string;
  projectLink?: string;
}

interface ProjectsGridClientProps {
  projects: Project[];
}

const categories = ['All', 'Web Development', 'Mobile Apps', 'Graphic Design', 'Enterprise Solutions', 'Other'];

export default function ProjectsGridClient({ projects }: ProjectsGridClientProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getImageUrl = (url?: string) => {
    if (!url) return "/wncoders-innovative-software-projects.png";
    const backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
    const uploadsMatch = url.match(/^(?:https?:\/\/[^\/]+)?(\/uploads\/.+)$/i);
    if (uploadsMatch) {
      return `${backendUrl}${uploadsMatch[1]}`;
    }
    if (url.startsWith('http')) return url;
    if (url.startsWith('/')) return url;
    return `${backendUrl}/uploads/${url}`;
  };

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => {
        const cat = (p.category || '').toLowerCase();
        const active = activeCategory.toLowerCase();
        return cat.includes(active) || (active.includes('web') && cat.includes('website'));
      });

  return (
    <div className="w-full flex flex-col items-center">
      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 w-full">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#00C265] text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-[#00C265] hover:text-[#00C265]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Projects Grid matching Home Page Portfolio style */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white border border-gray-100 w-full">
          <p className="text-gray-500 text-sm sm:text-base font-medium">No projects available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              onClick={() => {
                if (project.projectLink && project.projectLink !== '#' && project.projectLink !== '/') {
                  window.open(project.projectLink, '_blank');
                } else {
                  setIsModalOpen(true);
                }
              }}
              className="bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 p-5 flex flex-col group cursor-pointer"
            >
              {/* Mockup Preview Image Container (Clean Uncut Frame) */}
              <div className="w-full h-[210px] sm:h-[225px] overflow-hidden bg-slate-50 border border-gray-100 relative flex items-center justify-center p-2">
                <Image
                  src={getImageUrl(project.image)}
                  alt={project.title || "Project Mockup"}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  unoptimized
                />
              </div>

              {/* Title */}
              <h3 className="text-gray-900 font-bold text-[16px] sm:text-[17px] mt-4 mb-2 line-clamp-1 group-hover:text-[#00C265] transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              {project.desc && (
                <p className="text-gray-500 text-[13px] leading-relaxed line-clamp-2 mb-4">
                  {project.desc}
                </p>
              )}

              {/* Bottom Row: Category Pill + Action Buttons */}
              <div className="flex items-center justify-between pt-2 mt-auto border-t border-gray-50">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[11px] font-semibold uppercase tracking-wider">
                  {project.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsModalOpen(true);
                    }}
                    className="px-3.5 py-1.5 bg-[#e05822] hover:bg-[#c2410c] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    Enquiry
                  </button>
                  <div className="w-7 h-7 bg-[#00C265] group-hover:bg-[#00a355] text-white flex items-center justify-center transition-colors shadow-sm shrink-0">
                    <LuArrowRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
