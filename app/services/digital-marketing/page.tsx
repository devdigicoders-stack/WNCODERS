"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LuSearch,
  LuFileText,
  LuSettings,
  LuLink,
  LuMapPin,
  LuShoppingCart,
  LuChartBar,
  LuTrendingUp,
  LuTarget,
  LuStar,
  LuRocket,
  LuCircleCheck,
  LuArrowRight,
  LuCheck,
  LuX,
  LuChevronDown,
  LuSparkles,
  LuShieldCheck,
  LuCircleHelp,
  LuUsers,
  LuZap,
  LuGlobe
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from '../../../components/DemoModal';
import Portfolio from '../../../components/Portfolio';
import TechStack from '../../../components/TechStack';

export default function DigitalMarketingSEO() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const offerings = [
    {
      title: 'Search Engine Optimization (SEO)',
      desc: 'Technical site audits, high-intent Arabic & English keyword research, and white-hat link acquisition to dominate Google Qatar.',
      icon: <LuSearch size={30} />
    },
    {
      title: 'Performance Google Ads (PPC)',
      desc: 'High-converting Google Search, Display, Shopping, and Performance Max campaigns with strict CPA and ROI governance.',
      icon: <LuTarget size={30} />
    },
    {
      title: 'Social Media Paid Acquisition',
      desc: 'Hyper-targeted Meta Ads (Instagram & Facebook), TikTok Ads, and LinkedIn B2B campaigns reaching affluent Qatar audiences.',
      icon: <LuUsers size={30} />
    },
    {
      title: 'Conversion Rate Optimization (CRO)',
      desc: 'Landing page A/B testing, user journey heatmaps, and friction removal to turn clicks into profitable customers.',
      icon: <LuTrendingUp size={30} />
    },
    {
      title: 'Local Doha SEO & Maps Domination',
      desc: 'Google Business Profile optimization, local Arabic citations, and geo-targeted ranking across Doha, Lusail, and Al Wakrah.',
      icon: <LuMapPin size={30} />
    },
    {
      title: 'GA4 Analytics & Telemetry Tracking',
      desc: 'Server-side Google Tag Manager, custom Looker Studio dashboards, and revenue-attribution telemetry setup.',
      icon: <LuChartBar size={30} />
    }
  ];

  const processSteps = [
    { num: 1, title: 'Deep Audit & Discovery', desc: 'Analyzing current rankings, competitor backlinks, and conversion bottlenecks.', icon: <LuFileText size={32} /> },
    { num: 2, title: 'Bilingual Keyword Strategy', desc: 'Identifying high-volume commercial Arabic and English search terms in Qatar.', icon: <LuSearch size={32} /> },
    { num: 3, title: 'On-Page & Core Web Vitals', desc: 'Restructuring metadata, schema markup, and site speeds for Google algorithm dominance.', icon: <LuSettings size={32} /> },
    { num: 4, title: 'Campaign & Ad Execution', desc: 'Deploying laser-targeted PPC campaigns, creative ad copies, and optimized landing pages.', icon: <LuRocket size={32} /> },
    { num: 5, title: 'A/B Testing & Funnel CRO', desc: 'Continuously refining ad creatives, negative keyword pruning, and form conversions.', icon: <LuTarget size={32} /> },
    { num: 6, title: 'Transparent Live Reporting', desc: '24/7 access to live Looker Studio dashboards tracking revenue, leads, and ROAS.', icon: <LuChartBar size={32} /> }
  ];

  const growthChannels = [
    {
      title: "Google Search Engine Dominance",
      desc: "Comprehensive technical, on-page, and authority SEO that secures permanent top rankings for your highest-margin commercial keywords in Qatar.",
      icon: <LuSearch size={28} />,
      tags: ["Technical SEO", "Arabic Keywords", "Schema Markup", "Core Web Vitals", "White-Hat Links"]
    },
    {
      title: "Performance PPC & Google Ads",
      desc: "Direct-response search and shopping ads managed by certified Google Partners. We focus on maximizing impression share for high-intent buyers.",
      icon: <LuTarget size={28} />,
      tags: ["Google Search Ads", "Performance Max", "Remarketing", "Negative Keywords", "High ROAS"]
    },
    {
      title: "Targeted Paid Social (Meta & TikTok)",
      desc: "Creative-led video and carousel ad campaigns on Instagram, TikTok, and Facebook targeted specifically to Qatar demographics and buying behaviors.",
      icon: <LuUsers size={28} />,
      tags: ["Meta Ads", "Instagram Growth", "TikTok Ads", "B2B LinkedIn", "Retargeting"]
    },
    {
      title: "Conversion Funnels & CRO",
      desc: "Turn your traffic into paying customers. We analyze user mouse movements, optimize CTA buttons, and streamline checkout funnels for higher ROI.",
      icon: <LuTrendingUp size={28} />,
      tags: ["A/B Testing", "Heatmap Audits", "Lead Forms", "Checkout Lift", "CRO"]
    }
  ];

  const marketingFaqs = [
    {
      q: "How fast can our business expect to see measurable results from SEO in Qatar?",
      a: "Technical fixes and quick-win keyword optimizations typically reflect improvements within 4 to 8 weeks. For highly competitive commercial terms in Qatar, substantial organic rank jumps and traffic growth compound between months 3 to 6. For immediate lead generation from day one, we pair SEO with targeted Google Ads."
    },
    {
      q: "Do you run bilingual marketing campaigns in both Arabic and English?",
      a: "Yes, absolutely. Qatar is a multicultural market where both Arabic and English searches hold immense buying intent. Our native Arabic copywriters and bilingual media buyers craft culturally attuned ad copies and landing pages that resonate with local Qatari citizens as well as expats."
    },
    {
      q: "What ad budget is recommended for Google and Meta Ads in Qatar?",
      a: "We work with businesses of all sizes, from localized startups testing campaigns with 3,000 to 5,000 QAR/month to large enterprises scaling multi-channel budgets of 25,000+ QAR/month. We continuously monitor Cost Per Acquisition (CPA) to ensure profitable unit economics."
    },
    {
      q: "How do you track and verify genuine business leads and return on ad spend (ROAS)?",
      a: "We configure server-side Google Tag Manager, GA4 enhanced measurement, and Meta Conversions API (CAPI). We track exact form submissions, WhatsApp clicks, phone calls, and e-commerce purchases directly attributed to specific keywords and ad sets in a transparent Looker Studio dashboard."
    },
    {
      q: "Do we retain 100% full ownership of our ad accounts, pixels, and analytics?",
      a: "Yes. All Google Ads accounts, Meta Business Managers, GA4 properties, and search console accounts are created directly under your organization's credentials. You retain full administrative ownership and historic data forever."
    }
  ];

  return (
    <div className="w-full bg-[#f8fafc] font-sans overflow-x-hidden">

      {/* 1. HERO SECTION */}
      <section className="bg-[#040f1a] pt-12 pb-10 md:pt-14 md:pb-12 px-6 sm:px-10 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 gap-8 lg:gap-12">
          
          <div className="w-full lg:w-1/2">
            
            <div className="inline-flex items-center px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-5 border border-[#00C265]/20 uppercase">
              <span className="w-1.5 h-1.5 rounded-none bg-[#00C265] mr-2"></span>
              Digital Marketing & SEO
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 leading-tight">
              Rank Higher. Convert Faster. <br className="hidden lg:block" />
              Grow in <span className="text-[#00C265]">Qatar & GCC.</span>
            </h1>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 max-w-xl">
              Data-driven SEO, Google Ads, Meta advertising, and conversion rate optimization engineered to drive high-intent leads and measurable revenue growth.
            </p>
            
            {/* Features Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> 100% White-Hat Search Optimization
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Certified Google & Meta Ad Experts
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Bilingual Arabic & English Campaigns
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Proven 3.5x Average Client ROAS
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-all duration-300 flex items-center shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
              >
                Claim Free Marketing Audit <LuArrowRight className="ml-2" />
              </button>
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="border border-gray-700 hover:border-[#00C265] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-colors flex items-center group"
              >
                View Growth Case Studies <LuArrowRight className="ml-2 text-gray-400 group-hover:text-[#00C265] transition-colors" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
             {/* Image Graphic on Right */}
             <div className="relative w-full max-w-[550px] lg:-mr-8 aspect-[4/3] lg:aspect-auto lg:h-[480px] flex items-center justify-center">
                <Image 
                  src="/digital-marketing-seo-services-wncoders.png" 
                  alt="Digital Marketing and SEO Graphic" 
                  fill
                  className="object-contain drop-shadow-[0_20px_50px_rgba(0,194,101,0.2)]"
                  priority
                />
             </div>
          </div>
        </div>
        
        {/* Subtle grid background for header */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      </section>

      {/* 2. WHAT WE OFFER */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center text-[#00C265] text-xs font-bold tracking-wider mb-4 uppercase">
              <span className="w-1.5 h-1.5 rounded-none bg-[#00C265] mr-2"></span>
              What We Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Digital <span className="text-[#00C265]">Marketing & SEO</span> Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offerings.map((offer, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-none p-8 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 text-center flex flex-col items-center group"
              >
                <div className="w-16 h-16 rounded-none bg-gray-50 flex items-center justify-center text-[#00C265] mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                  {offer.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#00C265] transition-colors">{offer.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{offer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 GROWTH CHANNELS WE MASTER */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuTrendingUp size={14} />
              <span>MEASURABLE REVENUE ENGINES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Growth Channels We <span className="text-[#00C265]">Master</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              We blend organic search authority with performance ad acquisition to ensure steady lead flow and high lifetime value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {growthChannels.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-none p-7 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00C265] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] font-semibold text-gray-600 bg-gray-50 px-2.5 py-1 rounded-none border border-gray-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR PROCESS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-white border-y border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <div className="inline-flex items-center text-[#00C265] text-xs font-bold tracking-wider mb-4 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C265] mr-2"></span>
              Our Process
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Proven <span className="text-[#00C265]">Growth Lifecycle</span>
            </h2>
          </div>

          {/* Desktop Stepper */}
          <div className="hidden lg:block relative mt-8">
            <div className="absolute top-[16px] left-[8%] right-[8%] border-t-2 border-dotted border-[#00C265]/40"></div>
            
            <div className="grid grid-cols-6 relative z-10 divide-x divide-gray-100">
              {processSteps.map((step) => (
                <div key={step.num} className="flex flex-col items-center text-center group px-4">
                  <div className="w-8 h-8 rounded-full bg-[#00C265] flex items-center justify-center text-white font-bold text-[13px] mb-8 relative z-10 shadow-sm ring-4 ring-white">
                    {step.num}
                  </div>
                  <div className="w-[84px] h-[84px] flex items-center justify-center text-gray-800 mb-6 bg-white rounded-2xl border-[1.5px] border-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#00C265]/50 group-hover:text-[#00C265] group-hover:shadow-[0_10px_25px_rgba(0,194,101,0.15)]">
                    {step.icon}
                  </div>
                  <h3 className="text-[15px] font-bold text-gray-900 mb-3 leading-tight px-1">{step.title}</h3>
                  <p className="text-gray-500 text-[13px] leading-relaxed px-1">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Stepper (Vertical) */}
          <div className="lg:hidden flex flex-col gap-8 relative pl-8">
            <div className="absolute top-0 bottom-0 left-[31px] w-[2px] bg-gray-100"></div>
            {processSteps.map((step) => (
              <div key={step.num} className="flex gap-6 relative z-10">
                <div className="shrink-0 w-12 h-12 rounded-full bg-white border-2 border-[#00C265] flex items-center justify-center text-[#00C265] font-bold shadow-sm">
                  {step.num}
                </div>
                <div className="bg-gray-50 rounded-xl p-5 flex-grow border border-gray-100">
                  <div className="text-[#00C265] mb-3">{step.icon}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGIES & TOOLS (Filtered for Digital Marketing) */}
      <TechStack category="digital-marketing" />

      {/* 4.2 THE WNCODERS ADVANTAGE / COMPARISON */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-[1280px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuSparkles size={14} />
              <span>THE WNCODERS ADVANTAGE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Why Leading Qatar Brands Choose <span className="text-[#00C265]">WNCoders</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              See how our transparent, engineering-backed growth model outperforms vanity-metric digital agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left Card: Typical Agency */}
            <div className="p-8 sm:p-10 rounded-none bg-gray-50/70 border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-2">Traditional Method</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Generic Agencies & Freelancers</h3>
                <ul className="space-y-4">
                  {[
                    "Focuses on vanity impressions and clicks without tracking bottom-line sales or qualified leads",
                    "Spammy black-hat link building tactics risking devastating Google penalty bans",
                    "No Arabic cultural context, running poorly translated ads that waste marketing budgets",
                    "No server-side tracking, losing over 30% of iOS conversion attribution data",
                    "Holds your ad accounts hostage: locked-in ownership and hidden agency commissions"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                      <div className="w-5 h-5 rounded-none bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                        <LuX size={13} strokeWidth={3} />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Card: WNCoders (Highlighted) */}
            <div className="p-8 sm:p-10 rounded-none bg-[#040f1a] text-white border border-gray-800 shadow-[0_10px_35px_rgba(0,194,101,0.15)] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#00C265]/10 rounded-none pointer-events-none" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#00C265] block mb-2">The WNCoders Standard</span>
                <h3 className="text-2xl font-bold text-white mb-6">WNCoders Growth Engineering</h3>
                <ul className="space-y-4">
                  {[
                    "Strict CPA and ROI focus directly tracking revenue, pipeline value, and qualified Qatar inquiries",
                    "100% White-hat Google algorithm compliant SEO with high-authority regional citations",
                    "Native Qatari Arabic copywriters paired with bilingual growth marketers in our Doha HQ",
                    "Server-side GA4 and Meta CAPI telemetry ensuring 100% accurate conversion measurement",
                    "100% full ownership of your ad accounts, analytics properties, and creative collateral"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-200 leading-relaxed">
                      <div className="w-5 h-5 rounded-none bg-[#00C265]/20 text-[#00C265] flex items-center justify-center shrink-0 mt-0.5">
                        <LuCheck size={13} strokeWidth={3} />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4.5 MEASURABLE GROWTH STANDARDS & BENCHMARKS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuShieldCheck size={14} />
              <span>PROVEN RESULTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Measurable Growth & <span className="text-[#00C265]">ROI Benchmarks</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Every digital marketing campaign engineered by WNCoders is measured against real revenue and conversion benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuTrendingUp size={24} />,
                title: "250%+ Traffic Growth",
                desc: "Average increase in qualified organic search traffic delivered across our client portfolio within 6 months.",
                badge: "Organic Growth"
              },
              {
                icon: <LuTarget size={24} />,
                title: "180%+ Lead Influx",
                desc: "Conversion-optimized landing pages and search intent targeting delivering higher-quality buyer leads.",
                badge: "Qualified Leads"
              },
              {
                icon: <LuStar size={24} />,
                title: "90%+ Top 10 Ranks",
                desc: "High first-page Google Qatar rankings secured for the most valuable commercial intent search queries.",
                badge: "Page 1 Dominance"
              },
              {
                icon: <LuZap size={24} />,
                title: "3.5x Average ROAS",
                desc: "Disciplined return on ad spend across Google Ads and Meta paid acquisition funnels.",
                badge: "High ROAS"
              }
            ].map((std, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-none p-7 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                    {std.icon}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C265] block mb-2">
                    {std.badge}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00C265] transition-colors">
                    {std.title}
                  </h3>
                  <p className="text-gray-500 text-[13.5px] leading-relaxed">
                    {std.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. RECENT PROJECTS */}
      <Portfolio categoryFilter="Marketing" roundedNone={true} />

      {/* 6. FREQUENTLY ASKED QUESTIONS (2-Column Layout) */}
      <section className="pt-12 sm:pt-14 pb-16 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            
            {/* Left Column: Context, Graphic & Support Box */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-4 border border-[#00C265]/20 uppercase">
                  <LuCircleHelp size={14} />
                  <span>CLEAR ANSWERS & SUPPORT</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-gray-900 leading-tight mb-4">
                  Got Questions About <span className="text-[#00C265]">Digital Marketing</span> in Qatar?
                </h2>
                <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
                  Everything you need to know about our Google Partner campaigns, bilingual Arabic SEO, telemetry tracking, and lead generation.
                </p>
              </div>

              {/* Direct Support Card */}
              <div className="bg-[#040f1a] text-white p-7 sm:p-8 rounded-none border border-gray-800 shadow-[0_10px_35px_rgba(0,0,0,0.12)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C265]/10 rounded-none pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 relative shrink-0 overflow-hidden rounded-none border-2 border-[#00C265]">
                      <Image 
                        src="/wncoders-contact-support.png" 
                        alt="Digital Marketing Lead Support" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Need a Marketing Audit?</h4>
                      <p className="text-gray-400 text-xs">Speak directly with a Senior Growth Strategist in Doha</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Want to know why your competitors are outranking you on Google Qatar? Book a free audit of your keywords and ad campaigns.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a 
                      href="https://wa.me/97431175515" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-none text-xs sm:text-sm font-bold transition-all shadow-md"
                    >
                      <FaWhatsapp size={16} /> WhatsApp Us
                    </a>
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-3 rounded-none text-xs sm:text-sm font-bold transition-all"
                    >
                      Free Marketing Audit <LuArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Accordion FAQs */}
            <div className="lg:col-span-7 space-y-4">
              {marketingFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div 
                    key={index} 
                    className="border border-gray-100 bg-[#fbfdfc] rounded-none shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-gray-200 transition-all duration-200 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 group focus:outline-none"
                    >
                      <span className={`font-bold text-[15px] sm:text-[16px] transition-colors ${isOpen ? 'text-[#00C265]' : 'text-gray-900 group-hover:text-[#00C265]'}`}>
                        {faq.q}
                      </span>
                      <div className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#00C265] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-[#00C265]/10 group-hover:text-[#00C265]'}`}>
                        <LuChevronDown size={18} />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-gray-600 text-[14px] sm:text-[14.5px] leading-relaxed border-t border-gray-100/80 animate-in fade-in duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
