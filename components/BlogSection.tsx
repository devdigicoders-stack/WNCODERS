"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight, LuCalendar, LuLoader } from 'react-icons/lu';

export default function BlogSection() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        const response = await fetch(`${apiUrl}/blogs`);
        if (!response.ok) throw new Error('Failed to fetch blogs');
        const data = await response.json();
        // Only take the latest 3
        setBlogs(data.slice(0, 3));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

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

  return (
    <section className="w-full bg-[#f8f9fa] pt-10 sm:pt-12 pb-12 sm:pb-14 px-6 sm:px-10 lg:px-20 border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="reveal-left">
            <span className="text-[#00C265] text-sm font-bold tracking-[0.15em] uppercase mb-3 block">
              OUR BLOG
            </span>
            <h2 className="text-[#040f1a] text-2xl sm:text-[28px] lg:text-[30px] font-bold leading-snug">
              Latest Insights & Articles on <span className="text-[#00C265]">Software Development in Doha</span>
            </h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-2.5 border-[1.5px] border-[#040f1a] text-[#040f1a] hover:bg-[#040f1a] hover:text-white rounded font-bold transition-colors reveal-right">
            View All Posts <LuArrowRight size={18} />
          </Link>
        </div>

        {/* Blog Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-[200px]">
            <LuLoader className="animate-spin text-[#00C265]" size={40} />
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-[200px] text-red-500 font-medium">
            Unable to load blogs: {error}
          </div>
        ) : blogs.length === 0 ? (
          <div className="flex justify-center items-center h-[200px] text-gray-500">
            No latest articles found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((item, index) => (
              <Link href={`/blog/${item.slug}`} key={item._id || index} className={`${index % 2 === 0 ? 'reveal-left' : 'reveal-right'} delay-${((index % 3) + 1) * 100} bg-white border border-gray-100 rounded-none overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex flex-col group block transition-all hover:shadow-[0_14px_36px_rgba(0,0,0,0.14)] hover:-translate-y-1`}>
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
    </section>
  );
}
