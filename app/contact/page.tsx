"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  LuMapPin, LuPhone, LuMail, LuClock, LuSend, LuBuilding, 
  LuGlobe, LuPlus, LuMinus, LuPhoneCall, LuFileText, LuRocket, 
  LuArrowRight, LuShieldCheck, LuHeadphones, LuCircleCheck, 
  LuBriefcase, LuLifeBuoy, LuCheck
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import { toast } from 'react-toastify';

const serviceOptions = [
  'Web Development',
  'Mobile App Development',
  'Cloud & DevOps',
  'Enterprise ERP',
  'UI/UX Design',
  'AI & Automation'
];

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedService, setSelectedService] = useState('Web Development');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Web Development',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    setFormData({ ...formData, subject: service });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      
      const payload = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phone || 'Not Provided',
        subject: formData.subject || selectedService,
        message: formData.message
      };

      const response = await fetch(`${apiUrl}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        toast.success("Thank you! Your message has been sent successfully.");
        setFormData({ name: '', email: '', phone: '', subject: selectedService, message: '' });
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Failed to connect to the server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f9fa] font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="w-full bg-[#040f1a] pt-12 pb-20 md:pt-16 md:pb-28 px-6 sm:px-8 relative overflow-hidden text-white">
        {/* Background Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00C265]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-[1480px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                  GET IN TOUCH
                </span>
                <div className="flex gap-[2px]">
                   <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                   <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 leading-tight max-w-2xl">
                Let's Architect Your Next <br className="hidden sm:block" />
                <span className="text-[#00C265]">Digital Product in Qatar</span>
              </h1>
              
              <p className="text-gray-400 text-[15px] sm:text-[16px] leading-relaxed mb-8 max-w-xl">
                Have a custom software, mobile application, or cloud engineering challenge? Our Doha-based solution architects are ready to evaluate your requirements and scope your delivery roadmap.
              </p>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-[620px]">
                <div className="flex items-center gap-2.5 border border-gray-800 p-3 bg-white/5">
                  <div className="w-8 h-8 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] shrink-0">
                    <LuHeadphones size={16} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xs uppercase tracking-wider">Sub-24h SLA</h4>
                    <p className="text-gray-400 text-[11px]">Guaranteed fast response</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 border border-gray-800 p-3 bg-white/5">
                  <div className="w-8 h-8 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] shrink-0">
                    <LuShieldCheck size={16} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xs uppercase tracking-wider">100% NDA</h4>
                    <p className="text-gray-400 text-[11px]">Strict IP protection</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 border border-gray-800 p-3 bg-white/5">
                  <div className="w-8 h-8 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] shrink-0">
                    <LuRocket size={16} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xs uppercase tracking-wider">Direct Access</h4>
                    <p className="text-gray-400 text-[11px]">Talk with senior leads</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Graphic */}
            <div className="relative h-[280px] lg:h-[380px] w-full flex justify-center lg:justify-end items-center">
               <div className="relative w-full max-w-[440px] h-full">
                 <Image 
                   src="/wncoders-contact-support.png" 
                   fill 
                   className="object-contain drop-shadow-[0_20px_50px_rgba(0,194,101,0.25)]" 
                   alt="Contact Support" 
                   priority
                   unoptimized 
                 />
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. CONTACT INFO CARDS (Aligned with Navbar width) */}
      <section className="w-full -mt-10 sm:-mt-14 relative z-20 px-6 sm:px-8">
         <div className="max-w-[1480px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
               
               {/* Location Card */}
               <div className="bg-white border border-gray-200/80 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] hover:border-[#00C265] transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="w-11 h-11 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-4 group-hover:scale-105 transition-transform">
                       <LuMapPin size={22} />
                    </div>
                    <h3 className="text-[#040f1a] font-bold text-base mb-2 group-hover:text-[#00C265] transition-colors">
                      Doha HQ Office
                    </h3>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-4">
                       4th Floor, Office 405, Room 09, Central Complex, Near Doha Municipality, B Ring Rd, Doha, Qatar
                    </p>
                  </div>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Central+Complex,+Near+Doha+Municipality,+B+Ring+Rd,+Doha,+Qatar" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#00C265] inline-flex items-center gap-1 hover:underline pt-2 border-t border-gray-100"
                  >
                    View on Google Maps &rarr;
                  </a>
               </div>

               {/* Call Us Card */}
               <div className="bg-white border border-gray-200/80 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] hover:border-[#00C265] transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="w-11 h-11 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-4 group-hover:scale-105 transition-transform">
                       <LuPhone size={22} />
                    </div>
                    <h3 className="text-[#040f1a] font-bold text-base mb-2 group-hover:text-[#00C265] transition-colors">
                      Call Support
                    </h3>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-4">
                      Direct hotline for technical consultation and immediate scoping calls:
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 pt-2 border-t border-gray-100">
                    <a href="tel:+97431175515" className="text-xs font-bold text-gray-800 hover:text-[#00C265] transition-colors">
                      +974 31175515 (Main Hotline)
                    </a>
                  </div>
               </div>

               {/* Email Us Card */}
               <div className="bg-white border border-gray-200/80 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] hover:border-[#00C265] transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="w-11 h-11 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-4 group-hover:scale-105 transition-transform">
                       <LuMail size={22} />
                    </div>
                    <h3 className="text-[#040f1a] font-bold text-base mb-2 group-hover:text-[#00C265] transition-colors">
                      Official Email
                    </h3>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-4">
                      Send RFP documents, project scopes, or business inquiries:
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 pt-2 border-t border-gray-100">
                    <a href="mailto:info@wncoders.com" className="text-xs font-bold text-gray-800 hover:text-[#00C265] transition-colors">
                      info@wncoders.com
                    </a>
                  </div>
               </div>

               {/* Working Hours Card */}
               <div className="bg-white border border-gray-200/80 p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] hover:border-[#00C265] transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="w-11 h-11 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-4 group-hover:scale-105 transition-transform">
                       <LuClock size={22} />
                    </div>
                    <h3 className="text-[#040f1a] font-bold text-base mb-2 group-hover:text-[#00C265] transition-colors">
                      Business Hours
                    </h3>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-4">
                      Sat – Thu: 9:00 AM – 6:00 PM (Doha Time)<br />
                      Friday: Dedicated 24/7 client SLA coverage
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1 pt-2 border-t border-gray-100">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Open for Inquiries
                  </span>
               </div>

            </div>
         </div>
      </section>

      {/* 3. MAIN FORM & LOCATION SECTION */}
      <section className="w-full py-16 sm:py-20 px-6 sm:px-8">
         <div className="max-w-[1480px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
               
               {/* Left: Contact Form (7 Cols) */}
               <div className="lg:col-span-7 bg-white border border-gray-200/80 p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
                  <div className="mb-8">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#00C265] text-xs font-bold tracking-[0.15em] uppercase">
                        SUBMIT INQUIRY
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#040f1a] mb-2 leading-tight">
                      Send Us A Detailed Project Message
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      Share your goals, timeline, and tech requirements. We guarantee a detailed response within 24 business hours.
                    </p>
                  </div>

                  {/* Service Selection Tags */}
                  <div className="mb-6">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-2.5">
                      Service You Are Interested In:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {serviceOptions.map((serv) => (
                        <button
                          key={serv}
                          type="button"
                          onClick={() => handleSelectService(serv)}
                          className={`px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                            selectedService === serv
                              ? 'bg-[#00C265] text-white shadow-sm'
                              : 'bg-[#f8f9fa] border border-gray-200 text-gray-700 hover:border-[#00C265] hover:text-[#00C265]'
                          }`}
                        >
                          {serv}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-600 block mb-1">Your Full Name *</label>
                          <input 
                            name="name" 
                            value={formData.name} 
                            onChange={handleChange} 
                            type="text" 
                            placeholder="e.g. Nasser Al-Kuwari" 
                            className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#00C265] focus:bg-white transition-all rounded-none" 
                            required 
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-600 block mb-1">Your Corporate Email *</label>
                          <input 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            type="email" 
                            placeholder="e.g. nasser@enterprise.qa" 
                            className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#00C265] focus:bg-white transition-all rounded-none" 
                            required 
                          />
                        </div>
                     </div>

                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-gray-600 block mb-1">Phone / WhatsApp Number</label>
                          <input 
                            name="phone" 
                            value={formData.phone} 
                            onChange={handleChange} 
                            type="tel" 
                            placeholder="e.g. +974 31175515" 
                            className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#00C265] focus:bg-white transition-all rounded-none" 
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-600 block mb-1">Project Scope / Subject</label>
                          <input 
                            name="subject" 
                            value={formData.subject} 
                            onChange={handleChange} 
                            type="text" 
                            placeholder="e.g. Custom Mobile App & Cloud Backend" 
                            className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#00C265] focus:bg-white transition-all rounded-none" 
                            required 
                          />
                        </div>
                     </div>

                     <div>
                        <label className="text-xs font-semibold text-gray-600 block mb-1">Project Details & Requirements *</label>
                        <textarea 
                          name="message" 
                          value={formData.message} 
                          onChange={handleChange} 
                          placeholder="Tell us about your project goals, timeline, expected features, or current tech challenges..." 
                          rows={5} 
                          className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#00C265] focus:bg-white transition-all resize-none rounded-none" 
                          required
                        ></textarea>
                     </div>
                     
                     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                        <button 
                          type="submit" 
                          disabled={loading} 
                          className="w-full sm:w-auto bg-[#00C265] hover:bg-[#00a355] text-white py-3.5 px-8 font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 rounded-none"
                        >
                           <LuSend size={15} /> {loading ? 'Sending Message...' : 'Send Inquiry Now'}
                        </button>
                        
                        <span className="text-xs text-gray-500">
                          We respect your privacy. Zero spam guaranteed.
                        </span>
                     </div>
                  </form>
               </div>

               {/* Right: Map & Direct Quick Connect (5 Cols) */}
               <div className="lg:col-span-5 flex flex-col gap-6">
                  {/* Google Map Box */}
                  <div className="bg-white border border-gray-200/80 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] flex flex-col">
                     <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-[#040f1a] flex items-center gap-2">
                          <LuMapPin className="text-[#00C265]" size={18} /> Our Doha Central Location
                        </h3>
                        <span className="text-[11px] font-bold text-[#00C265] uppercase tracking-wider">
                          Doha, Qatar
                        </span>
                     </div>
                     
                     <div className="w-full h-[280px] bg-gray-100 border border-gray-200 relative overflow-hidden">
                        <iframe 
                           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115408.0679758151!2d51.448066599999995!3d25.2854473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffdce87f%3A0x44d9319f787d4b14!2sDoha%2C%20Qatar!5e0!3m2!1sen!2s!4v1692120000000!5m2!1sen!2s" 
                           width="100%" 
                           height="100%" 
                           style={{border:0}} 
                           allowFullScreen={false} 
                           loading="lazy" 
                           referrerPolicy="no-referrer-when-downgrade"
                           className="w-full h-full"
                        ></iframe>
                     </div>

                     <div className="pt-4 mt-4 border-t border-gray-100 flex items-start gap-3 text-xs text-gray-600 leading-relaxed">
                        <LuBuilding size={18} className="text-[#00C265] shrink-0 mt-0.5" />
                        <span>Central Complex, Office 405, B Ring Rd, Near Doha Municipality, Doha, Qatar</span>
                     </div>
                  </div>

                  {/* Fast WhatsApp Connect Card */}
                  <div className="bg-[#040f1a] border border-gray-800 p-7 text-white shadow-md relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C265]/10 rounded-full blur-[40px] pointer-events-none"></div>
                     <span className="text-[#00C265] text-xs font-bold uppercase tracking-wider block mb-1">
                       PREFER INSTANT CHAT?
                     </span>
                     <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                       Message Our Solution Architects on WhatsApp
                     </h3>
                     <p className="text-gray-400 text-xs leading-relaxed mb-5">
                       Get instantaneous feasibility feedback, schedule an in-person meeting in Doha, or ask quick technical questions.
                     </p>
                     
                     <div className="flex flex-col sm:flex-row gap-3">
                        <a 
                          href="https://wa.me/97431175515" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd59] text-white py-3 px-5 text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                        >
                           <FaWhatsapp size={16} /> Open WhatsApp Chat
                        </a>
                        <a 
                          href="tel:+97431175515" 
                          className="inline-flex items-center justify-center gap-2 border border-gray-700 hover:border-[#00C265] bg-white/5 hover:bg-white/10 text-white py-3 px-5 text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                           <LuPhone size={14} /> Call Now
                        </a>
                     </div>
                  </div>

               </div>

            </div>
         </div>
      </section>

      {/* 4. CONTACT DEPARTMENTS SECTION */}
      <section className="w-full py-16 sm:py-20 bg-[#f8fafc] border-t border-gray-100 px-6 sm:px-8">
         <div className="max-w-[1480px] mx-auto">
            <div className="text-center mb-12">
               <div className="flex items-center justify-center gap-2 mb-3">
                 <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                   DIRECT CONTACT
                 </span>
                 <div className="flex gap-[2px]">
                    <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                    <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                 </div>
               </div>

               <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl mx-auto">
                 Connect Directly with the <br className="hidden sm:block" />
                 <span className="text-[#00C265]">Right Department for Faster Resolution</span>
               </h2>
               <p className="text-gray-500 max-w-2xl mx-auto text-[14px] sm:text-[15px] leading-relaxed">
                 Reach the specialized division dedicated to your specific technical or commercial requirements.
               </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
               {/* Sales */}
               <div className="bg-white p-8 border border-gray-200/80 hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="w-12 h-12 bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                       <LuBriefcase size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#040f1a] mb-2 group-hover:text-[#00C265] transition-colors">
                      Sales & New Business
                    </h3>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-6">
                      For new software builds, mobile app scoping, RFPs, and enterprise transformation partnerships.
                    </p>
                  </div>
                  <a 
                    href="mailto:info@wncoders.com" 
                    className="text-xs font-bold text-[#00C265] hover:underline pt-4 border-t border-gray-100 flex items-center justify-between"
                  >
                    <span>info@wncoders.com</span> &rarr;
                  </a>
               </div>

               {/* Support */}
               <div className="bg-white p-8 border border-gray-200/80 hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="w-12 h-12 bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                       <LuLifeBuoy size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#040f1a] mb-2 group-hover:text-[#00C265] transition-colors">
                      Technical SLA & Support
                    </h3>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-6">
                      Existing clients with active maintenance agreements can access emergency support and bug triage.
                    </p>
                  </div>
                  <a 
                    href="mailto:info@wncoders.com" 
                    className="text-xs font-bold text-[#00C265] hover:underline pt-4 border-t border-gray-100 flex items-center justify-between"
                  >
                    <span>info@wncoders.com</span> &rarr;
                  </a>
               </div>

               {/* Careers */}
               <div className="bg-white p-8 border border-gray-200/80 hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="w-12 h-12 bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                       <LuGlobe size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#040f1a] mb-2 group-hover:text-[#00C265] transition-colors">
                      General & Careers
                    </h3>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-6">
                      Inquiries regarding joining our engineering squad in Doha, media inquiries, or general questions.
                    </p>
                  </div>
                  <a 
                    href="mailto:info@wncoders.com" 
                    className="text-xs font-bold text-[#00C265] hover:underline pt-4 border-t border-gray-100 flex items-center justify-between"
                  >
                    <span>info@wncoders.com</span> &rarr;
                  </a>
               </div>
            </div>
         </div>
      </section>

      {/* 5. FAQ SECTION & PROJECT ONBOARDING ROADMAP */}
      <section className="w-full py-16 sm:py-20 bg-white border-t border-gray-100 px-6 sm:px-8">
         <div className="max-w-[1480px] mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
               
               {/* Left: FAQs */}
               <div className="flex flex-col gap-4">
                  <div className="mb-4">
                     <div className="flex items-center gap-2 mb-2">
                       <span className="text-[#00C265] text-xs font-bold tracking-[0.15em] uppercase">
                         QUESTIONS & ANSWERS
                       </span>
                     </div>
                     <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-2 leading-tight">
                       Frequently Asked Questions
                     </h2>
                     <p className="text-gray-500 text-sm leading-relaxed">
                       Common answers regarding timelines, scoping, contracts, and communication models.
                     </p>
                  </div>

                  {[
                     {
                        q: "How fast will our team receive an initial proposal?",
                        a: "We respond to all inbound requests within 24 business hours. Following an initial 30-minute discovery call, we deliver a formal technical scope and architecture roadmap within 48 to 72 hours."
                     },
                     {
                        q: "Do you sign Non-Disclosure Agreements (NDAs)?",
                        a: "Yes, absolutely. We treat intellectual property and business strategy with paramount confidentiality. We are happy to execute standard bilateral NDAs prior to in-depth technical scoping."
                     },
                     {
                        q: "Can we schedule an in-person meeting at your Doha office?",
                        a: "Yes! Our headquarters is centrally located on B Ring Road in Doha. We frequently host prospective clients and technical leaders for whiteboarding and architecture sessions."
                     },
                     {
                        q: "What engagement contracts do you offer?",
                        a: "We offer three proven engagement models: Dedicated Engineering Squads (monthly sprint velocity), Milestone-Driven Fixed Price (for well-defined scopes), and Staff Augmentation."
                     }
                  ].map((faq, idx) => (
                     <div key={idx} className="bg-[#f8f9fa] border border-gray-200 transition-all">
                        <button 
                           onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                           className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none hover:bg-gray-100/70 transition-colors cursor-pointer"
                        >
                           <span className="font-bold text-[#040f1a] text-sm pr-4">{faq.q}</span>
                           <div className="w-7 h-7 bg-white border border-gray-200 flex items-center justify-center shrink-0 text-[#00C265]">
                              {activeFaq === idx ? <LuMinus size={15} /> : <LuPlus size={15} />}
                           </div>
                        </button>
                        {activeFaq === idx && (
                           <div className="px-6 pb-5 text-gray-600 text-[13px] leading-relaxed border-t border-gray-200/60 pt-3 bg-white">
                              {faq.a}
                           </div>
                        )}
                     </div>
                  ))}
               </div>

               {/* Right: What Happens Next Timeline */}
               <div className="bg-[#f8f9fa] border border-gray-200 p-8 sm:p-10 relative flex flex-col justify-between">
                  <div className="mb-6">
                    <span className="text-[#00C265] text-xs font-bold tracking-[0.15em] uppercase block mb-1">
                      ENGAGEMENT ROADMAP
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#040f1a] mb-2 leading-tight">
                      What Happens After You Contact Us?
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                      Our structured, transparent onboarding process ensures clarity at every milestone:
                    </p>
                  </div>
                  
                  <div className="relative border-l-2 border-[#00C265]/30 ml-4 flex flex-col gap-8 pb-4">
                     
                     {/* Step 1 */}
                     <div className="relative pl-8">
                        <div className="absolute -left-[17px] top-0 w-8 h-8 bg-white border-2 border-[#00C265] flex items-center justify-center text-[#00C265] text-xs font-bold">
                           01
                        </div>
                        <h4 className="text-base font-bold text-[#040f1a] mb-1">
                          Discovery & Feasibility Call
                        </h4>
                        <p className="text-gray-600 text-xs leading-relaxed">
                           Our senior technical lead connects with you to clarify functional requirements, performance targets, and business timelines.
                        </p>
                     </div>

                     {/* Step 2 */}
                     <div className="relative pl-8">
                        <div className="absolute -left-[17px] top-0 w-8 h-8 bg-white border-2 border-[#00C265] flex items-center justify-center text-[#00C265] text-xs font-bold">
                           02
                        </div>
                        <h4 className="text-base font-bold text-[#040f1a] mb-1">
                          Architecture Scope & Proposal
                        </h4>
                        <p className="text-gray-600 text-xs leading-relaxed">
                           We deliver a detailed technical roadmap with system diagrams, milestone estimates, team composition, and guaranteed delivery budgets.
                        </p>
                     </div>

                     {/* Step 3 */}
                     <div className="relative pl-8">
                        <div className="absolute -left-[17px] top-0 w-8 h-8 bg-[#00C265] border-2 border-[#00C265] flex items-center justify-center text-white text-xs font-bold shadow-md shadow-[#00C265]/30">
                           03
                        </div>
                        <h4 className="text-base font-bold text-[#040f1a] mb-1">
                          Sprint Kickoff & Agile Delivery
                        </h4>
                        <p className="text-gray-600 text-xs leading-relaxed">
                           Upon signing, our squad provisions the project repository, CI/CD pipelines, and invites you to private Slack/Teams channels with weekly sprint demos.
                        </p>
                     </div>

                  </div>

                  <div className="mt-6 pt-5 border-t border-gray-200 flex items-center justify-between">
                     <span className="text-xs text-gray-500 font-medium">Ready to start?</span>
                     <a 
                       href="tel:+97431175515" 
                       className="text-xs font-bold text-[#00C265] hover:underline flex items-center gap-1"
                     >
                       Call +974 31175515 <LuArrowRight size={13} />
                     </a>
                  </div>
               </div>

            </div>
         </div>
      </section>

    </main>
  );
}
