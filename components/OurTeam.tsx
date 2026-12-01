"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { LuMail } from 'react-icons/lu';

interface TeamMemberItem {
  _id?: string;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  category?: string;
  socialLinks?: {
    facebook?: string;
    whatsapp?: string;
  };
}

const defaultTeamMembers: TeamMemberItem[] = [
  {
    name: "Vivek Raj",
    role: "Lead Full Stack & Cloud Architect",
    description: "Specializes in high-performance Next.js architectures, scalable microservices, and enterprise cloud deployments in Qatar.",
    imageUrl: "/wncoders-expert-development-team.png",
    category: "Leadership",
    socialLinks: {
      facebook: "https://www.facebook.com/wncoders/about",
      whatsapp: "https://wa.me/97431175515"
    }
  },
  {
    name: "Tariq Al-Mansoor",
    role: "Senior Mobile App Engineer",
    description: "Expert in Flutter and native iOS/Android development, delivering smooth 60fps mobile experiences across the GCC.",
    imageUrl: "/mobile-app-development-services-wncoders.png",
    category: "Team",
    socialLinks: {
      facebook: "https://www.facebook.com/wncoders/about",
      whatsapp: "https://wa.me/97431175515"
    }
  },
  {
    name: "Amina Al-Kuwari",
    role: "Head of UI/UX & Design Systems",
    description: "Designs user-centric digital journeys and accessible Arabic/English bilingual interfaces for Qatar's leading brands.",
    imageUrl: "/ui-ux-design-services-wncoders.png",
    category: "Leadership",
    socialLinks: {
      facebook: "https://www.facebook.com/wncoders/about",
      whatsapp: "https://wa.me/97431175515"
    }
  },
  {
    name: "Hamad Al-Subaey",
    role: "DevOps & Cloud Security Specialist",
    description: "Designs fault-tolerant AWS & Azure architectures, automated CI/CD pipelines, and local data compliance systems.",
    imageUrl: "/cloud-devops-services-wncoders.png",
    category: "Team",
    socialLinks: {
      facebook: "https://www.facebook.com/wncoders/about",
      whatsapp: "https://wa.me/97431175515"
    }
  },
  {
    name: "Kareem Mostafa",
    role: "AI & Machine Learning Engineer",
    description: "Builds custom LLM agents, automated document parsers, and intelligent predictive algorithms for Qatar enterprises.",
    imageUrl: "/database_api_graphic.jpg",
    category: "Team",
    socialLinks: {
      facebook: "https://www.facebook.com/wncoders/about",
      whatsapp: "https://wa.me/97431175515"
    }
  },
  {
    name: "Sara Al-Thani",
    role: "SEO & Growth Marketing Strategist",
    description: "Drives top Google Qatar rankings and local lead-generation campaigns for tech and corporate clients in Doha.",
    imageUrl: "/digital-marketing-seo-services-wncoders.png",
    category: "Team",
    socialLinks: {
      facebook: "https://www.facebook.com/wncoders/about",
      whatsapp: "https://wa.me/97431175515"
    }
  }
];

export default function OurTeam() {
  const [team, setTeam] = useState<TeamMemberItem[]>(defaultTeamMembers);

  const getTeamImageUrl = (url?: string) => {
    if (!url) return "/wncoders-expert-development-team.png";
    const backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
    const uploadsMatch = url.match(/^(?:https?:\/\/[^\/]+)?(\/uploads\/.+)$/i);
    if (uploadsMatch) {
      return `${backendUrl}${uploadsMatch[1]}`;
    }
    if (url.startsWith('http')) return url;
    if (url.startsWith('/')) return url;
    return `${backendUrl}/uploads/${url}`;
  };

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${apiUrl}/team-members`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const mapped = data.map((item: any) => ({
              ...item,
              imageUrl: getTeamImageUrl(item.imageUrl),
            }));
            // Merge with defaults if fewer than 5 members so marquee scrolls smoothly
            if (mapped.length < 5) {
              setTeam([...mapped, ...defaultTeamMembers.slice(mapped.length)]);
            } else {
              setTeam(mapped);
            }
          }
        }
      } catch (err) {
        // Fallback already set
      }
    };

    fetchTeam();
  }, []);

  // Duplicate list to achieve continuous infinite marquee loop
  const marqueeItems = [...team, ...team];

  return (
    <section className="w-full bg-[#f8f9fa] pt-16 sm:pt-20 pb-10 sm:pb-12 border-t border-gray-200 overflow-hidden relative">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes team-carousel-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-team-carousel {
          display: flex;
          width: max-content;
          animation: team-carousel-scroll 45s linear infinite;
        }
        .animate-team-carousel:hover {
          animation-play-state: paused;
        }
      `}} />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 mb-14 text-center">
        <span className="text-[#00C265] text-sm font-bold tracking-[0.15em] uppercase mb-3 block">
          OUR TEAM
        </span>
        <h2 className="text-[#040f1a] text-3xl md:text-[38px] font-bold leading-tight mb-4">
          Meet the Minds Behind <span className="text-[#00C265]">WNCoders</span>
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-[15px] leading-relaxed">
          Passionate software engineers, cloud architects, and UI/UX designers dedicated to building scalable digital solutions in Qatar.
        </p>
      </div>

      {/* Infinite Auto-Scroll Track */}
      <div className="w-full relative">
        {/* Left & Right Gradient Fade Masks */}
        <div className="absolute top-0 left-0 w-16 sm:w-32 h-full bg-gradient-to-r from-[#f8f9fa] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-16 sm:w-32 h-full bg-gradient-to-l from-[#f8f9fa] to-transparent z-10 pointer-events-none" />

        <div className="animate-team-carousel flex gap-6 sm:gap-8 px-6 py-4">
          {marqueeItems.map((member, idx) => (
            <div 
              key={`${member._id || idx}-${idx}`}
              className="w-[280px] sm:w-[320px] shrink-0 bg-white rounded-none border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 flex flex-col group cursor-pointer"
            >
              {/* Photo Box (Sharp Rectangular) */}
              <div className="w-full h-[240px] sm:h-[260px] bg-slate-900 rounded-none overflow-hidden relative flex items-center justify-center">
                <Image
                  src={member.imageUrl || "/wncoders-expert-development-team.png"}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 280px, 320px"
                  priority={idx < 4}
                  loading={idx < 4 ? "eager" : "lazy"}
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500 will-change-transform"
                  unoptimized
                />
                
                {/* Category Pill Tag on top-right */}
                {member.category && (
                  <span className="absolute top-3.5 right-3.5 px-3 py-1 bg-white/95 backdrop-blur-xs text-[#040f1a] text-[11px] font-bold rounded-none shadow-sm uppercase tracking-wider">
                    {member.category}
                  </span>
                )}
              </div>

              {/* Details Content Box */}
              <div className="p-6 flex flex-col flex-1 justify-between bg-white rounded-none">
                <div>
                  <span className="text-[#00C265] text-xs font-bold uppercase tracking-wider block mb-1">
                    {member.role}
                  </span>
                  <h3 className="text-[#040f1a] text-[18px] sm:text-[19px] font-bold group-hover:text-[#00C265] transition-colors mb-3 line-clamp-1">
                    {member.name}
                  </h3>
                  <p className="text-gray-500 text-[13.5px] leading-relaxed line-clamp-3 mb-6">
                    {member.description}
                  </p>
                </div>

                {/* Social Links Row */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2.5">
                    <a 
                      href={member.socialLinks?.facebook || "https://www.facebook.com/wncoders/about"}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-8 h-8 rounded-none bg-slate-50 border border-slate-200 text-slate-600 hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white flex items-center justify-center transition-colors text-xs"
                      aria-label="Facebook"
                    >
                      <FaFacebookF />
                    </a>
                    <a 
                      href={member.socialLinks?.whatsapp || "https://wa.me/97431175515"}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-8 h-8 rounded-none bg-slate-50 border border-slate-200 text-slate-600 hover:bg-[#00C265] hover:border-[#00C265] hover:text-white flex items-center justify-center transition-colors text-xs"
                      aria-label="WhatsApp"
                    >
                      <FaWhatsapp />
                    </a>
                  </div>

                  <a 
                    href="mailto:info@wncoders.com"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-bold text-gray-400 hover:text-[#00C265] transition-colors flex items-center gap-1"
                  >
                    <LuMail size={14} /> Contact
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
