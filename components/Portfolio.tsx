"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import DemoModal from './DemoModal';

interface PortfolioProps {
  categoryFilter?: string;
  roundedNone?: boolean;
  limit?: number;
}

export default function Portfolio({ categoryFilter, roundedNone = false, limit = 8 }: PortfolioProps = {}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectsData, setProjectsData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${apiUrl}/projects`);
        const data = await res.json();
        let rawProjects: any[] = [];
        if (Array.isArray(data)) {
          rawProjects = data;
        } else if (data.data && Array.isArray(data.data)) {
          rawProjects = data.data;
        }

        if (categoryFilter) {
          const filterLower = categoryFilter.toLowerCase();
          rawProjects = rawProjects.filter((p: any) => {
            const catName = (typeof p.category === 'object' ? p.category?.name : p.category) || '';
            const catLower = catName.toLowerCase();
            return (
              catLower.includes(filterLower) || 
              (filterLower.includes('web') && (catLower.includes('web') || catLower.includes('site'))) ||
              (filterLower.includes('market') && (catLower.includes('market') || catLower.includes('seo') || catLower.includes('digital'))) ||
              (filterLower.includes('seo') && (catLower.includes('seo') || catLower.includes('market')))
            );
          });
        }

        setProjectsData(rawProjects);
      } catch (err) {
        console.error("Failed to fetch projects", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, [categoryFilter]);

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

  const displayProjects = limit ? projectsData.slice(0, limit) : projectsData.slice(0, 8);

  // If loading is done and there are no projects in database, do not render empty section
  if (!isLoading && displayProjects.length === 0) {
    return null;
  }

  return (
    <>
      <section className="w-full bg-[#fbfcfd] pt-12 sm:pt-14 pb-16 px-6 sm:px-10 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto w-full">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div className="reveal-left">
              <h2 className="text-[#040f1a] text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight">
                Our Recent <span className="text-[#00C265]">Projects</span>
              </h2>
              <p className="text-gray-500 text-sm sm:text-[15px] mt-1 font-normal">
                Some of our awesome works
              </p>
            </div>

            <Link 
              href="/portfolio/projects" 
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold text-sm sm:text-[15px] transition-colors group reveal-right"
            >
              <span>View All Projects</span>
              <LuArrowRight className="transition-transform group-hover:translate-x-1" size={17} />
            </Link>
          </div>

          {/* Cards Grid */}
          {isLoading ? (
            <div className="w-full flex justify-center items-center py-20">
              <div className="w-9 h-9 border-4 border-[#00C265] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {displayProjects.map((project, index) => {
                const categoryName = typeof project.category === 'object' 
                  ? project.category?.name 
                  : (project.category || 'Website');

                return (
                  <div 
                    key={project._id || index}
                    onClick={() => {
                      if (project.projectLink && project.projectLink !== '#' && project.projectLink !== '/') {
                        window.open(project.projectLink, '_blank');
                      } else {
                        setIsModalOpen(true);
                      }
                    }}
                    className={`${index % 2 === 0 ? 'reveal-left' : 'reveal-right'} delay-${((index % 4) + 1) * 100} bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.13)] hover:-translate-y-1.5 transition-all duration-300 p-5 flex flex-col group cursor-pointer ${
                      roundedNone ? 'rounded-none' : 'rounded-lg'
                    }`}
                  >
                    {/* Mockup Preview Image Container (Clean Uncut Frame) */}
                    <div className={`w-full h-[215px] sm:h-[230px] overflow-hidden bg-slate-50 border border-gray-100 relative flex items-center justify-center p-2 ${
                      roundedNone ? 'rounded-none' : 'rounded-md'
                    }`}>
                      <Image 
                        src={getImageUrl(project.imageUrl)} 
                        alt={project.title || "Project"} 
                        fill 
                        className="object-contain object-center group-hover:scale-105 transition-transform duration-500" 
                        unoptimized 
                        loading="lazy"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-gray-900 font-bold text-[17px] sm:text-[18px] mt-4 mb-4 line-clamp-1 group-hover:text-[#00C265] transition-colors">
                      {project.title}
                    </h3>

                    {/* Bottom Row: Category Pill + Action Buttons */}
                    <div className="flex items-center justify-between pt-1 mt-auto">
                      <span className={`px-3.5 py-1.5 bg-slate-100 text-slate-600 text-[12px] font-semibold capitalize ${
                        roundedNone ? 'rounded-none' : 'rounded-md'
                      }`}>
                        {categoryName}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsModalOpen(true);
                          }}
                          className={`px-4.5 py-1.5 bg-[#e05822] hover:bg-[#c2410c] text-white text-xs sm:text-[13px] font-bold shadow-sm transition-colors ${
                            roundedNone ? 'rounded-none' : 'rounded-md'
                          }`}
                        >
                          Enquiry
                        </button>
                        <div 
                          className={`w-8 h-8 bg-[#00C265] group-hover:bg-[#00a355] text-white flex items-center justify-center transition-colors shadow-sm shrink-0 ${
                            roundedNone ? 'rounded-none' : 'rounded-md'
                          }`}
                        >
                          <LuArrowRight size={15} />
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom View All Link */}
          <div className="flex justify-center mt-12">
            <Link 
              href="/portfolio/projects" 
              className={`inline-flex items-center gap-2 px-7 py-3 border border-blue-200 text-blue-600 hover:bg-blue-50/70 font-bold text-sm sm:text-[15px] shadow-sm transition-all group ${
                roundedNone ? 'rounded-none' : 'rounded-lg'
              }`}
            >
              <span>View All Projects</span>
              <LuArrowRight className="transition-transform group-hover:translate-x-1" size={16} />
            </Link>
          </div>

        </div>
      </section>

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
