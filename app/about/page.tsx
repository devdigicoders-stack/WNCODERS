import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { 
  LuArrowRight, LuCode, LuTarget, LuEye, LuCompass, LuCheck,
  LuShieldCheck, LuZap, LuClock, LuTrendingUp, LuBuilding2, 
  LuLandmark, LuHeartPulse, LuTruck, LuShoppingCart, LuCpu, 
  LuSparkles, LuAward, LuCalendar, LuMapPin
} from 'react-icons/lu';
import { FaUsers, FaRocket, FaBullseye, FaChartLine, FaCheckCircle, FaSearch, FaPencilAlt, FaCode } from 'react-icons/fa';
import AboutCTASection from '../../components/AboutCTASection';

export const metadata: Metadata = {
  title: 'About Us | WNCoders - Building Digital Solutions',
  description: 'Learn about WNCoders — the merger of DigiCoders Technologies and WorkNest Connect. Two expert teams delivering innovative digital solutions.',
};

export default function AboutPage() {

  return (
    <main className="w-full flex flex-col items-center justify-center min-h-screen bg-white">
      
      {/* 1. Hero Section (The Merger) */}
      <section className="w-full bg-[#040f1a] relative overflow-hidden pt-16 pb-10 lg:pt-20 lg:pb-16 px-6 sm:px-10">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#00C265]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#00C265]/5 rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-[1400px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-left">
            <span className="text-[#00C265] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
              ABOUT US
            </span>
            <h1 className="text-white text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight mb-6">
              Two Teams. One Vision for<br />
              <span className="text-[#00C265]">web application development Qatar</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed mb-8">
              DigiCoders Technologies and WorkNest Connect come together as a leading software development company in Qatar, driving digital transformation Qatar with high-impact software solutions Qatar for business growth.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#partnership-cards"
                className="w-full sm:w-auto px-6 py-3 bg-[#00C265] hover:bg-[#00a355] text-white rounded-xl font-bold transition-all shadow-lg shadow-[#00C265]/20 flex items-center justify-center gap-2"
              >
                Explore Partnership <LuArrowRight size={18} />
              </a>
              <Link href="/contact" className="w-full sm:w-auto px-6 py-3 bg-transparent border-2 border-[#00C265] text-white hover:bg-[#00C265]/10 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                Start a Project <LuArrowRight size={18} className="text-[#00C265]" />
              </Link>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative w-full h-[300px] lg:h-[400px] flex justify-center items-center">
            <Image 
              src="/wncoders-digicoders-worknest-merger.png" 
              alt="WNCoders Merger" 
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. OUR MISSION & VISION */}
      <section className="w-full py-20 lg:py-24 px-6 sm:px-10 bg-[#f8fbf9] border-t border-b border-gray-100 relative overflow-hidden">
        {/* Subtle Background Ambient Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00C265]/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#00C265]/4 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1400px] mx-auto relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00C265]/10 border border-[#00C265]/20 text-[#00C265] text-xs font-bold tracking-widest uppercase mb-4">
              <LuCompass size={15} />
              <span>PURPOSE & DIRECTION</span>
            </div>
            <h2 className="text-[#040f1a] text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight mb-4">
              Our Mission & <span className="text-[#00C265]">Strategic Vision</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Empowering enterprises across Qatar and the GCC with cutting-edge software engineering, driving digital transformation aligned with Qatar National Vision 2030.
            </p>
          </div>

          {/* Mission & Vision 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-14">
            
            {/* Card 1: Our Mission */}
            <div className="bg-white rounded-2xl p-8 sm:p-10 lg:p-12 border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,194,101,0.12)] hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#00C265]/5 rounded-bl-[100px] pointer-events-none transition-all duration-300 group-hover:scale-110 group-hover:bg-[#00C265]/10" />
              
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00C265] to-[#009b50] text-white flex items-center justify-center mb-6 shadow-md shadow-[#00C265]/25">
                  <LuTarget size={32} />
                </div>
                
                <span className="text-[#00C265] text-xs font-bold uppercase tracking-widest block mb-2">
                  OUR MISSION
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#040f1a] mb-4 leading-snug">
                  Deliver High-Impact Digital Solutions That Fuel Business Growth
                </h3>
                
                <p className="text-gray-600 text-[15px] sm:text-[16px] leading-relaxed mb-8">
                  To craft scalable, reliable, and secure software applications, custom ERPs, and cloud systems that solve complex business challenges, streamline corporate operations, and unlock exponential value for our clients in Qatar.
                </p>

                <div className="space-y-3.5 pt-6 border-t border-gray-100">
                  {[
                    "Architecting robust enterprise software & custom cloud systems",
                    "Driving measurable ROI through intuitive UX & high performance",
                    "Guaranteeing transparent agile workflows with on-time milestones",
                    "Delivering reliable 24/7 post-launch technical support & security"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#00C265]/10 text-[#00C265] flex items-center justify-center shrink-0 mt-0.5">
                        <LuCheck size={13} strokeWidth={3} />
                      </div>
                      <span className="text-gray-700 text-sm font-medium leading-normal">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 2: Our Vision */}
            <div className="bg-[#040f1a] rounded-2xl p-8 sm:p-10 lg:p-12 border border-gray-800 shadow-[0_10px_35px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_50px_rgba(0,194,101,0.18)] hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#00C265]/10 rounded-bl-[100px] pointer-events-none transition-all duration-300 group-hover:scale-110 group-hover:bg-[#00C265]/15" />
              <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-[#00C265]/5 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00C265] to-[#007a3e] text-white flex items-center justify-center mb-6 shadow-md shadow-[#00C265]/30">
                  <LuEye size={32} />
                </div>
                
                <span className="text-[#00C265] text-xs font-bold uppercase tracking-widest block mb-2">
                  OUR VISION
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-snug">
                  Pioneer Qatar’s Premier Tech Ecosystem for Qatar Vision 2030
                </h3>
                
                <p className="text-gray-300 text-[15px] sm:text-[16px] leading-relaxed mb-8">
                  To be recognized across the GCC and internationally as Qatar’s most trusted technology partner, accelerating the region’s knowledge-based economy through next-generation AI, cloud innovation, and world-class digital products.
                </p>

                <div className="space-y-3.5 pt-6 border-t border-gray-800">
                  {[
                    "Empowering Qatar National Vision 2030 digital infrastructure",
                    "Leading the GCC in AI-driven enterprise automation & analytics",
                    "Cultivating world-class engineering standards and ethical tech",
                    "Building enduring client partnerships based on trust & excellence"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#00C265]/20 text-[#00C265] flex items-center justify-center shrink-0 mt-0.5">
                        <LuCheck size={13} strokeWidth={3} />
                      </div>
                      <span className="text-gray-300 text-sm font-medium leading-normal">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Core Values Bar */}
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-gray-100 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { title: "Innovation", desc: "Pushing technical boundaries with modern tech stacks" },
              { title: "Client First", desc: "Deep dedication to tangible business results & ROI" },
              { title: "Integrity", desc: "Transparent collaboration & reliable execution" },
              { title: "Excellence", desc: "Zero-compromise on code quality & cloud security" },
            ].map((val, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-[#00C265] text-xl font-bold mb-1">{val.title}</span>
                <span className="text-gray-500 text-xs sm:text-[13px] leading-relaxed max-w-[200px]">{val.desc}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. OUR PARTNERSHIP */}
      <section className="w-full py-20 px-6 sm:px-10 bg-white text-center border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto">
          
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-[#00C265] text-xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C265]"></span>
              <span className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></span>
            </span>
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              OUR PARTNERSHIP
            </span>
            <span className="text-[#00C265] text-xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C265]"></span>
            </span>
          </div>
          
          <h2 className="text-[#040f1a] text-3xl md:text-[40px] font-bold mb-6">
            Where Business Software Qatar <span className="text-[#00C265]">Drives Growth</span>
          </h2>
          <p className="text-gray-600 max-w-[650px] mx-auto mb-12 text-[16px] leading-relaxed">
            Our shared belief in technology, creativity, and strategy powers high-impact digital experiences via AI development in Qatar.
          </p>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12">
            
            {/* Card 1 */}
            <div className="flex flex-col items-center lg:border-r lg:border-gray-300 px-6">
              <div className="w-24 h-24 rounded-full bg-white border-[1.5px] border-[#00C265]/30 flex items-center justify-center mb-6 text-[#034d28]">
                <FaUsers size={40} />
              </div>
              <h4 className="font-bold text-[#040f1a] text-[19px] mb-3">Stronger Together</h4>
              <p className="text-gray-500 text-[14.5px] leading-relaxed max-w-[220px]">
                Two expert teams working as one to deliver exceptional results.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="flex flex-col items-center lg:border-r lg:border-gray-300 px-6">
              <div className="w-24 h-24 rounded-full bg-white border-[1.5px] border-[#00C265]/30 flex items-center justify-center mb-6 text-[#034d28]">
                <FaRocket size={38} className="-rotate-12" />
              </div>
              <h4 className="font-bold text-[#040f1a] text-[19px] mb-3">Future Focused</h4>
              <p className="text-gray-500 text-[14.5px] leading-relaxed max-w-[220px]">
                Leveraging technology and creativity to build future-ready digital solutions.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="flex flex-col items-center lg:border-r lg:border-gray-300 px-6">
              <div className="w-24 h-24 rounded-full bg-white border-[1.5px] border-[#00C265]/30 flex items-center justify-center mb-6 text-[#034d28]">
                <FaBullseye size={40} />
              </div>
              <h4 className="font-bold text-[#040f1a] text-[19px] mb-3">Client Success</h4>
              <p className="text-gray-500 text-[14.5px] leading-relaxed max-w-[220px]">
                Your success is our priority. We build solutions that drive real business impact.
              </p>
            </div>
            
            {/* Card 4 */}
            <div className="flex flex-col items-center px-6">
              <div className="w-24 h-24 rounded-full bg-white border-[1.5px] border-[#00C265]/30 flex items-center justify-center mb-6 text-[#034d28]">
                <FaChartLine size={38} />
              </div>
              <h4 className="font-bold text-[#040f1a] text-[19px] mb-3">Long Term Value</h4>
              <p className="text-gray-500 text-[14.5px] leading-relaxed max-w-[220px]">
                We believe in lasting partnerships and delivering continuous value.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. COMPANY CARDS */}
      <section id="partnership-cards" className="w-full py-12 px-6 sm:px-10 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch relative">
          


          {/* DigiCoders Card */}
          <div className="bg-[#040f1a] rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center md:items-stretch justify-between shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C265] rounded-full blur-[100px] opacity-10 pointer-events-none" />
            
            <div className="relative z-10 w-full md:w-[50%] flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                {/* Hexagon Logo for DigiCoders */}
                <div className="w-12 h-12 flex items-center justify-center bg-[#00C265]" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                  <div className="w-[44px] h-[44px] flex items-center justify-center bg-[#040f1a]" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                    <LuCode size={20} className="text-[#00C265]" strokeWidth={2.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-white text-[28px] font-bold leading-none tracking-tight">Digi<span className="text-[#00C265]">Coders</span></h3>
                  <span className="text-[15px] font-normal text-white mt-1 block">Technologies</span>
                </div>
              </div>
              <p className="text-gray-300 text-[14px] leading-relaxed max-w-sm mb-6">
                A technology-driven software development company delivering custom digital solutions.
              </p>
              <ul className="space-y-3.5 relative z-10">
                {[
                  "Software Development",
                  "Web & Mobile App Development",
                  "ERP / CRM Solutions",
                  "AI, Cloud & Automation",
                  "API Integration & Maintenance"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white text-[14px] font-medium">
                    <FaCheckCircle className="text-[#00C265] shrink-0" size={18} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative w-full md:w-[50%] mt-8 md:mt-0 flex justify-end items-center pointer-events-none">
               <Image 
                 src="/digicoders-technology-solutions-logo.png" 
                 alt="DigiCoders Solutions" 
                 width={600}
                 height={600}
                 className="object-contain w-[130%] md:w-[150%] max-w-none md:-mr-16 drop-shadow-2xl"
                 sizes="(max-width: 768px) 100vw, 50vw"
               />
            </div>
          </div>

          {/* WorkNest Card */}
          <div className="bg-white border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.06)] rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center md:items-stretch justify-between">
            <div className="relative z-10 w-full md:w-[50%] flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                {/* Stylized W for WorkNest */}
                <div className="text-[#00C265] font-black text-[42px] leading-none tracking-tighter w-12 h-12 flex items-center justify-center">
                  W
                </div>
                <div>
                  <h3 className="text-[#040f1a] text-[28px] font-bold leading-none tracking-tight">WorkNest</h3>
                  <span className="text-[15px] font-bold text-[#040f1a] mt-1 block">Connect</span>
                </div>
              </div>
              <p className="text-gray-600 text-[14px] leading-relaxed max-w-sm mb-6">
                A digital growth partner helping brands connect, engage, and grow through expert digital marketing Qatar.
              </p>
              <ul className="space-y-3.5 relative z-10">
                {[
                  "Digital Marketing",
                  "Graphic Designing",
                  "Web & App Development",
                  "IT & AI Solutions",
                  "Business Consulting"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#040f1a] text-[14px] font-medium">
                    <FaCheckCircle className="text-[#00C265] shrink-0" size={18} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative w-full md:w-[50%] mt-8 md:mt-0 flex justify-end items-center pointer-events-none">
               <Image 
                 src="/worknest-connect-digital-growth-partner.png" 
                 alt="WorkNest Solutions" 
                 width={600}
                 height={600}
                 className="object-contain w-[130%] md:w-[150%] max-w-none md:-mr-16 drop-shadow-xl"
                 sizes="(max-width: 768px) 100vw, 50vw"
               />
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK TOGETHER */}
      <section className="w-full py-24 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 border-t-[1.5px] border-dashed border-[#00C265]/70"></div>
              <span className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></span>
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase px-1">
                HOW WE WORK TOGETHER
              </span>
              <span className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></span>
              <div className="w-10 border-t-[1.5px] border-dashed border-[#00C265]/70"></div>
            </div>
            <h2 className="text-[#040f1a] text-3xl md:text-[40px] font-bold mb-4">
              From Idea to Impact: <span className="text-[#00C265]">IT Solutions Qatar</span>
            </h2>
            <p className="text-gray-500 text-[15px] max-w-lg mx-auto">
              Our transparent, collaborative process drives scalable digital transformation Qatar.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-4 text-center relative">
            {[
              { icon: FaSearch, title: "Discover", desc: "We understand your goals, challenges, and business needs." },
              { icon: FaBullseye, title: "Strategize", desc: "We create a smart strategy tailored to your business objectives." },
              { icon: FaPencilAlt, title: "Design", desc: "Our creative team designs engaging and user-friendly experiences." },
              { icon: FaCode, title: "Develop", desc: "We build robust, scalable and secure solutions using latest technologies." },
              { icon: FaRocket, title: "Launch", desc: "We deploy with precision and ensure a smooth go-live experience." },
              { icon: FaChartLine, title: "Grow", desc: "We help you grow with marketing, support and continuous improvement." },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center relative z-10 group">
                <div className="w-[84px] h-[84px] rounded-full border-[1.5px] border-[#00C265]/30 bg-white flex items-center justify-center mb-5 text-[#034d28] transition-transform group-hover:scale-105">
                  <step.icon size={32} />
                </div>
                <h4 className="font-bold text-[#040f1a] mb-2 text-[17px]">{step.title}</h4>
                <p className="text-gray-500 text-[13px] leading-relaxed max-w-[150px] mx-auto">{step.desc}</p>
                
                {/* Arrow Connector (hidden on the last item) */}
                {i < 5 && (
                  <div className="hidden md:flex absolute top-[42px] left-[calc(50%+45px)] w-[calc(100%-90px)] z-0 items-center justify-center">
                    <div className="w-full border-t-[2px] border-dashed border-[#00C265] relative">
                      <div className="absolute -right-[1px] top-1/2 -translate-y-1/2 w-3 h-3 border-t-[2px] border-r-[2px] border-[#00C265] rotate-45"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPLETE DIGITAL ECOSYSTEM */}
      <section className="w-full py-24 px-6 sm:px-10 bg-[#040f1a]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">
          
          {/* Left Side: 3D Image */}
          <div className="w-full flex items-center justify-center relative">
             <Image 
               src="/complete-digital-ecosystem-services.png" 
               alt="Digital Ecosystem" 
               width={800}
               height={800}
               className="object-contain w-[110%] max-w-none md:w-full h-auto drop-shadow-[0_0_30px_rgba(0,194,101,0.15)]"
               sizes="(max-width: 1024px) 100vw, 45vw"
             />
          </div>

          {/* Right Side: Text and Grid */}
          <div className="w-full flex flex-col">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                ONE PARTNERSHIP
              </span>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
              </div>
            </div>
            <h2 className="text-white text-3xl md:text-[42px] font-bold mb-2 leading-tight">
              Complete Digital <span className="text-[#00C265]">Ecosystem.</span>
            </h2>
            <p className="text-gray-300 text-[15px] max-w-md mb-2 leading-relaxed">
              End-to-end capabilities driving modern business success with tailored enterprise application development in Qatar.
            </p>

            {/* Right Grid (Replaced with Image) */}
            <div className="w-full mt-8 flex items-start justify-start">
              <Image 
                src="/wncoders-digital-services-grid.png" 
                alt="Services Grid" 
                width={800}
                height={600}
                className="object-contain object-left w-full sm:w-[90%] h-auto drop-shadow-[0_0_15px_rgba(0,194,101,0.15)]"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 8. WHY CHOOSE WNCODERS IN QATAR */}
      <section className="w-full py-16 lg:py-20 px-6 sm:px-10 bg-white border-t border-gray-100 relative">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 border border-[#00C265]/20 text-[#00C265] text-xs font-bold tracking-widest uppercase mb-3">
              <LuAward size={14} />
              <span>THE WNCODERS ADVANTAGE</span>
            </div>
            <h2 className="text-[#040f1a] text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-tight mb-3">
              Why Leading Brands in Qatar <span className="text-[#00C265]">Choose Us</span>
            </h2>
            <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed max-w-2xl mx-auto">
              We combine deep Doha local market mastery with international engineering standards to deliver measurable business advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuMapPin size={24} />,
                title: "Local Doha HQ Presence",
                desc: "Registered headquarters in Central Complex, B Ring Road. Direct in-person collaboration, zero timezone friction, and local support.",
                badge: "Qatar-Based"
              },
              {
                icon: <LuShieldCheck size={24} />,
                title: "GCC Data Sovereignty",
                desc: "Enterprise-grade cybersecurity, OWASP compliance, and local cloud hosting (AWS / Azure Qatar) adhering to regional data laws.",
                badge: "Bank-Grade Security"
              },
              {
                icon: <LuZap size={24} />,
                title: "High-Velocity Agile Sprints",
                desc: "Two-week release cycles with live staging environments, automated CI/CD pipelines, and rigorous QA for rapid time-to-market.",
                badge: "2x Faster Go-Live"
              },
              {
                icon: <LuClock size={24} />,
                title: "Dedicated 24/7 Qatar SLA",
                desc: "Proactive cloud monitoring, performance optimization, and SLA-backed emergency support to ensure 99.99% uptime.",
                badge: "24/7 SLA Support"
              }
            ].map((adv, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-none bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.13)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                    {adv.icon}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C265] block mb-2">
                    {adv.badge}
                  </span>
                  <h3 className="text-xl font-bold text-[#040f1a] mb-3 group-hover:text-[#00C265] transition-colors">
                    {adv.title}
                  </h3>
                  <p className="text-gray-600 text-[13.5px] leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. OUR PARTNERSHIP IN NUMBERS */}
      <section className="w-full pt-4 pb-12 px-6 sm:px-10 bg-white border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00C265]"></div>
            <span className="text-[#00C265] text-xs font-bold tracking-[0.2em] uppercase">
              OUR PARTNERSHIP IN NUMBERS
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#00C265]"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 divide-x-0 md:divide-x divide-gray-200">
            {[
              { val: "1000+", label: "Projects Delivered" },
              { val: "850+", label: "Happy Clients" },
              { val: "50+", label: "Skilled Experts" },
              { val: "10+", label: "Years Experience" },
              { val: "2", label: "Strong Companies" },
              { val: "1", label: "Shared Vision" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center">
                <span className="text-[#00C265] text-3xl font-bold mb-1">{stat.val}</span>
                <span className="text-[#040f1a] text-xs font-bold uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INDUSTRIES WE EMPOWER IN QATAR */}
      <section className="w-full py-16 lg:py-20 px-6 sm:px-10 bg-[#f8fbf9] border-t border-gray-100 relative">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 border border-[#00C265]/20 text-[#00C265] text-xs font-bold tracking-widest uppercase mb-3">
              <LuBuilding2 size={14} />
              <span>INDUSTRY EXPERTISE</span>
            </div>
            <h2 className="text-[#040f1a] text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-tight mb-3">
              Industries We Empower in <span className="text-[#00C265]">Qatar</span>
            </h2>
            <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed max-w-2xl mx-auto">
              Specialized domain engineering delivering mission-critical applications across Qatar’s key economic sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[
              {
                icon: <LuLandmark size={24} />,
                title: "Government & Public Sector",
                desc: "Civic portals, e-governance solutions, bilingual Arabic/English citizen portals, and automated digital document workflows.",
                tags: ["E-Gov Portals", "Data Security", "Arabic Localization"]
              },
              {
                icon: <LuShieldCheck size={24} />,
                title: "Banking, FinTech & Payments",
                desc: "Qatar Central Bank compliant payment architectures, QPay integrations, AML/KYC workflows, and automated financial accounting.",
                tags: ["QPay Gateway", "PCI-DSS", "KYC Automated"]
              },
              {
                icon: <LuBuilding2 size={24} />,
                title: "Real Estate & Construction",
                desc: "Comprehensive property ERPs, tenant lease management, smart building dashboards, and contractor project tracking systems.",
                tags: ["Property ERP", "Tenant Portals", "Asset Management"]
              },
              {
                icon: <LuHeartPulse size={24} />,
                title: "Healthcare & MedTech",
                desc: "Digital clinic management, telemedicine consultation platforms, electronic health records (EHR), and patient appointment scheduling.",
                tags: ["MOPH Compliant", "Telemedicine", "EHR Systems"]
              },
              {
                icon: <LuTruck size={24} />,
                title: "Logistics & Supply Chain",
                desc: "Automated warehouse inventory management, real-time fleet GPS tracking, dispatch optimization, and GCC customs clearance tools.",
                tags: ["Fleet Telematics", "Route Optimization", "WMS"]
              },
              {
                icon: <LuShoppingCart size={24} />,
                title: "Retail & E-Commerce",
                desc: "High-conversion multi-vendor marketplaces, POS synchronizations, custom loyalty programs, and high-speed mobile shopping apps.",
                tags: ["Next.js Commerce", "POS Sync", "Omnichannel"]
              }
            ].map((ind, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-none bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.13)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-5 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                    {ind.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
                    {ind.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                  {ind.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] font-semibold text-gray-500 bg-gray-50 px-2.5 py-1 rounded-none border border-gray-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. CTA SECTION */}
      <section className="w-full bg-[#040f1a] relative overflow-hidden py-24 px-6 sm:px-10 border-t border-gray-800">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-[1200px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[48%_52%] gap-8 lg:gap-12 items-center">
          <div>
            <h2 className="text-white text-4xl md:text-[44px] font-bold mb-6 leading-tight">
              Let's Build Scalable Solutions<br/><span className="text-[#00C265]">Together in Qatar</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-md leading-relaxed">
              Have a project in mind? Turn vision into success with proven technology consulting Qatar.
            </p>
            <AboutCTASection />
          </div>
          <div 
            className="w-full flex items-center justify-end relative mt-8 lg:mt-0"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
              maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
            }}
          >
             <Image 
               src="/wncoders-digital-success-partnership.png" 
               alt="Handshake Digital Network" 
               width={800}
               height={800}
               className="object-contain w-full md:w-[125%] max-w-none md:-mr-10 drop-shadow-2xl"
               sizes="(max-width: 1024px) 100vw, 52vw"
             />
          </div>
        </div>
      </section>

    </main>
  );
}
