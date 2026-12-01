"use client";
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { 
  LuArrowRight, LuCalendar, LuClock, LuLoader,
  LuLayers, LuShieldCheck, LuCpu, LuCode, 
  LuCircleCheck, LuBookOpen, LuFileText, LuTrendingUp, 
  LuServer, LuGlobe
} from 'react-icons/lu';

function BlogContent() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get('category');

  const [activeTab, setActiveTab] = useState('All');
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (categoryFromUrl) {
      setActiveTab(categoryFromUrl);
      setTimeout(() => {
        document.getElementById('latest-articles')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [categoryFromUrl]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        const response = await fetch(`${apiUrl}/blogs`);
        if (!response.ok) throw new Error('Failed to fetch blogs');
        const data = await response.json();
        setBlogs(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Format date helper
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getBlogImageUrl = (url?: string) => {
    if (!url) return "/blog/react_code.png";
    const backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
    const uploadsMatch = url.match(/^(?:https?:\/\/[^\/]+)?(\/uploads\/.+)$/i);
    if (uploadsMatch) {
      return `${backendUrl}${uploadsMatch[1]}`;
    }
    if (url.startsWith('http')) return url;
    if (url.startsWith('/')) return url;
    return `${backendUrl}/uploads/${url}`;
  };

  // Derived state
  const categories = ['All', ...Array.from(new Set(blogs.map(blog => blog.category)))];
  const allTags = Array.from(new Set(blogs.flatMap(blog => blog.tags || [])));

  const filteredBlogs = activeTab === 'All'
    ? blogs
    : blogs.filter(blog => blog.category === activeTab);

  const featuredBlog = blogs.length > 0 ? blogs[0] : null; // Most recent blog

  const popularBlogs = [...blogs].sort((a, b) => b.views - a.views).slice(0, 5);

  const categoryCounts = blogs.reduce((acc, blog) => {
    acc[blog.category] = (acc[blog.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <main className="w-full flex flex-col items-center justify-center min-h-screen bg-[#f8f9fa]">

      {/* Hero Section */}
      <section className="w-full bg-[#040f1a] relative overflow-hidden pt-10 pb-14 md:py-16 px-6 sm:px-8">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1480px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center relative z-10">
          {/* Left Column: Text & Search */}
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                OUR BLOG
              </span>
              <div className="flex gap-[2px]">
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
              </div>
            </div>

            <h1 className="text-white text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight mb-4">
              Insights, Ideas & <br className="hidden sm:block" />
              <span className="text-[#00C265]">IT & Software Innovation in Qatar</span>
            </h1>

            <p className="text-gray-400 text-[15px] sm:text-[16px] leading-relaxed mb-8 max-w-[520px]">
              Stay ahead with production-tested software architecture, enterprise cloud blueprints, and digital engineering insights from our Doha tech team.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-[620px]">
              <div className="flex items-center gap-3 border border-gray-800 p-3 bg-white/5">
                <div className="w-9 h-9 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                  <LuFileText size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base leading-none mb-1">500+</h4>
                  <p className="text-gray-400 text-[11px] font-medium">Articles</p>
                </div>
              </div>

              <div className="flex items-center gap-3 border border-gray-800 p-3 bg-white/5">
                <div className="w-9 h-9 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                  <LuLayers size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base leading-none mb-1">25+</h4>
                  <p className="text-gray-400 text-[11px] font-medium">Categories</p>
                </div>
              </div>

              <div className="flex items-center gap-3 border border-gray-800 p-3 bg-white/5">
                <div className="w-9 h-9 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                  <LuBookOpen size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base leading-none mb-1">10K+</h4>
                  <p className="text-gray-400 text-[11px] font-medium">Readers</p>
                </div>
              </div>

              <div className="flex items-center gap-3 border border-gray-800 p-3 bg-white/5">
                <div className="w-9 h-9 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                  <LuTrendingUp size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-base leading-none mb-1">1M+</h4>
                  <p className="text-gray-400 text-[11px] font-medium">Views</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="relative h-[280px] lg:h-[380px] w-full block">
            <Image
              src="/wncoders-software-technology-blog.png"
              alt="Blog Hero Image"
              fill
              className="object-contain"
              priority
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* New Blog Grid Layout */}
      <section id="latest-articles" className="w-full bg-[#f8f9fa] py-14 sm:py-16 px-6 sm:px-8 border-b border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col gap-10">
          {loading ? (
            <div className="flex justify-center items-center h-[300px]">
              <LuLoader className="animate-spin text-[#00C265]" size={40} />
            </div>
          ) : error ? (
            <div className="flex justify-center items-center h-[300px] text-red-500">
              {error}
            </div>
          ) : blogs.length === 0 ? (
            <div className="flex justify-center items-center h-[300px] text-gray-500 text-lg">
              No blogs found.
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {/* Header and Filters */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                    LATEST ARTICLES
                  </span>
                  <div className="flex gap-[2px]">
                     <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                     <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-6 leading-tight">
                  Explore Technology Insights & <span className="text-[#00C265]">Engineering Deep Dives</span>
                </h2>
                
                <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
                  {categories.map((tab) => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-5 py-2 font-bold text-xs uppercase tracking-wider shrink-0 transition-all cursor-pointer ${
                        activeTab === tab 
                          ? 'bg-[#00C265] text-white shadow-sm' 
                          : 'bg-white text-gray-700 border border-gray-200 hover:border-[#00C265] hover:text-[#00C265]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid */}
              {filteredBlogs.length === 0 ? (
                <div className="text-center py-20 text-gray-500 text-lg">No articles found in this category.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredBlogs.map((item, index) => (
                <Link href={`/blog/${item.slug}`} key={item._id || index} className="bg-white border border-gray-100 rounded-none overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex flex-col group block transition-all hover:shadow-[0_14px_36px_rgba(0,0,0,0.14)] hover:-translate-y-1">
                  <div className="relative w-full aspect-video bg-slate-50 overflow-hidden rounded-none border-b border-gray-100">
                    <Image
                      src={getBlogImageUrl(item.image)}
                      fill
                      className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                      alt={item.title}
                      unoptimized
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-gray-500 text-[12px] font-bold mb-4 uppercase tracking-wider">
                      <LuCalendar size={14} className="text-gray-400" />
                      {formatDate(item.createdAt)}
                    </div>

                    <h3 className="text-[#040f1a] font-bold text-[19px] leading-snug mb-3 group-hover:text-[#00C265] transition-colors line-clamp-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 text-[14px] leading-relaxed mb-6 line-clamp-3">
                      {item.excerpt || item.description || "Read this amazing article to learn more about our latest insights and technology trends."}
                    </p>

                    <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[#00C265] font-bold text-[14px] flex items-center gap-1.5 group-hover:gap-2 transition-all">
                        Read More <LuArrowRight size={16} />
                      </span>
                      <span className="text-gray-400 text-[12px] font-medium capitalize">
                        By {item.author || 'Admin'}
                      </span>
                    </div>
                  </div>
                </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 1: Core Tech Pillars & Knowledge Domains */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              CORE TOPICS
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Specialized Engineering Pillars We <br className="hidden sm:block" />
            <span className="text-[#00C265]">Analyze & Write About</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            In-depth technical explorations of scalable software architectures, GCC cloud regulations, and sub-second performance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuGlobe size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Headless Web & Frontend
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                  Deep dives on Next.js 15, React 19, TypeScript, edge caching, and achieving 98+ Core Web Vitals on high-traffic GCC platforms.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-200/60">
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Next.js 15</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">React 19</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Performance</span>
              </div>
            </div>

            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuServer size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Cloud DevOps & Infra
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                  Multi-region AWS/Azure infrastructure, Kubernetes container scaling, automated CI/CD pipelines, and high-availability setups.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-200/60">
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Kubernetes</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">AWS / Azure</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">CI/CD</span>
              </div>
            </div>

            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuShieldCheck size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Data Sovereignty & Security
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                  Comprehensive insights on Qatar local data hosting mandates, QCB banking API compliance, zero-trust security, and threat modeling.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-200/60">
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Qatar Law</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">QCB Banking</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Zero-Trust</span>
              </div>
            </div>

            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuCpu size={26} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Enterprise AI & Automation
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                  Architectural guides on integrating private LLMs, automated document intelligence, and predictive ERP analytics into business software.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-200/60">
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Private AI</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Workflows</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200">Analytics</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: Featured Technical Whitepapers & Guides */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#f8fafc] border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              ENGINEERING WHITEPAPERS
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Comprehensive Tech Guides for <br className="hidden sm:block" />
            <span className="text-[#00C265]">CTOs & Technology Leaders in Qatar</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Detailed architectural blueprints, trade-off analysis, and regional compliance playbooks written by senior solutions architects.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <div className="bg-white border border-gray-200/90 p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-bold text-[#00C265] uppercase tracking-wider px-2.5 py-1 bg-[#00C265]/10 border border-[#00C265]/20">
                    Whitepaper 2026
                  </span>
                  <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                    <LuClock size={13} /> 12 min read
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#040f1a] mb-3 group-hover:text-[#00C265] transition-colors leading-snug">
                  Enterprise Cloud Migration & Data Sovereignty in Qatar
                </h3>

                <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                  A complete operational playbook covering in-country cloud hosting, GDPR/QCB security mandates, and multi-region failover configurations.
                </p>

                <div className="space-y-2.5 mb-8">
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <LuCircleCheck className="text-[#00C265] shrink-0 mt-0.5" size={14} />
                    <span>Qatar National Cyber Security Agency (NCSA) guidelines</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <LuCircleCheck className="text-[#00C265] shrink-0 mt-0.5" size={14} />
                    <span>Hybrid cloud architecture with AWS/Azure Middle East regions</span>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="w-full py-3 text-center border border-gray-300 text-gray-800 text-xs font-bold uppercase tracking-wider hover:border-[#00C265] hover:bg-[#00C265] hover:text-white transition-all flex items-center justify-center gap-2 group-hover:border-[#00C265]"
              >
                Request Architecture Brief <LuArrowRight size={14} />
              </Link>
            </div>

            <div className="bg-white border border-gray-200/90 p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-bold text-[#00C265] uppercase tracking-wider px-2.5 py-1 bg-[#00C265]/10 border border-[#00C265]/20">
                    Architecture Guide
                  </span>
                  <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                    <LuClock size={13} /> 15 min read
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#040f1a] mb-3 group-hover:text-[#00C265] transition-colors leading-snug">
                  Headless Commerce vs Monolithic: Scaling GCC Retail
                </h3>

                <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                  Detailed technical case study on how decoupled Next.js storefronts cut latency by 80% and handle flash sales of 100K+ concurrent checkouts.
                </p>

                <div className="space-y-2.5 mb-8">
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <LuCircleCheck className="text-[#00C265] shrink-0 mt-0.5" size={14} />
                    <span>Sub-second page loads with incremental static regeneration</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <LuCircleCheck className="text-[#00C265] shrink-0 mt-0.5" size={14} />
                    <span>Seamless integration with local ERPs and QPAY payment gateways</span>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="w-full py-3 text-center border border-gray-300 text-gray-800 text-xs font-bold uppercase tracking-wider hover:border-[#00C265] hover:bg-[#00C265] hover:text-white transition-all flex items-center justify-center gap-2 group-hover:border-[#00C265]"
              >
                Request Architecture Brief <LuArrowRight size={14} />
              </Link>
            </div>

            <div className="bg-white border border-gray-200/90 p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-bold text-[#00C265] uppercase tracking-wider px-2.5 py-1 bg-[#00C265]/10 border border-[#00C265]/20">
                    Performance Handbook
                  </span>
                  <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                    <LuClock size={13} /> 10 min read
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#040f1a] mb-3 group-hover:text-[#00C265] transition-colors leading-snug">
                  Sub-Second Web Apps: Next.js 15 & Core Web Vitals
                </h3>

                <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                  Proven engineering patterns to pass Google Core Web Vitals with flying colors, reduce bundle sizes, and eliminate server rendering bottlenecks.
                </p>

                <div className="space-y-2.5 mb-8">
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <LuCircleCheck className="text-[#00C265] shrink-0 mt-0.5" size={14} />
                    <span>LCP, FID, and CLS optimization benchmarks for mobile GCC users</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <LuCircleCheck className="text-[#00C265] shrink-0 mt-0.5" size={14} />
                    <span>Edge streaming, image compression pipelines, and asset caching</span>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="w-full py-3 text-center border border-gray-300 text-gray-800 text-xs font-bold uppercase tracking-wider hover:border-[#00C265] hover:bg-[#00C265] hover:text-white transition-all flex items-center justify-center gap-2 group-hover:border-[#00C265]"
              >
                Request Architecture Brief <LuArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <LuLoader className="animate-spin text-[#00C265]" size={40} />
      </div>
    }>
      <BlogContent />
    </Suspense>
  );
}
