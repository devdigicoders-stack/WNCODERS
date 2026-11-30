"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LuDatabase, 
  LuGlobe, 
  LuShieldCheck, 
  LuZap, 
  LuNetwork,
  LuCode,
  LuMessageSquare,
  LuClipboardPen,
  LuTestTube,
  LuRocket,
  LuArrowRight,
  LuCircleCheck,
  LuCheck,
  LuX,
  LuChevronDown,
  LuSparkles,
  LuLayers,
  LuLock,
  LuCircleHelp,
  LuLink,
  LuServer,
  LuCpu
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from '../../../components/DemoModal';
import TechStack from '../../../components/TechStack';

export default function DatabaseApiIntegration() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const offerings = [
    {
      title: 'High-Throughput Database Design',
      desc: 'Architecting distributed PostgreSQL, MongoDB, and Redis clusters optimized for massive transactional volume.',
      icon: <LuDatabase size={30} />
    },
    {
      title: 'Custom RESTful & GraphQL APIs',
      desc: 'Building type-safe, low-latency microservices APIs with OpenAPI/Swagger documentation and automated rate limiting.',
      icon: <LuCode size={30} />
    },
    {
      title: 'Qatar Payment & Third-Party APIs',
      desc: 'Seamless integration with QPay, CBQ, QNB, Commercial Bank, Apple Pay, CRMs, ERPs, and cloud services.',
      icon: <LuLink size={30} />
    },
    {
      title: 'Real-Time Event Streaming & Queues',
      desc: 'Ultra-fast event-driven architectures utilizing Apache Kafka, RabbitMQ, and Redis Pub/Sub pipelines.',
      icon: <LuNetwork size={30} />
    },
    {
      title: 'High Availability & Auto-Failover',
      desc: 'Multi-zone database replication, automated cluster failover, read-replicas, and sub-second failover recovery.',
      icon: <LuZap size={30} />
    },
    {
      title: 'Database Security & GCC Compliance',
      desc: 'End-to-end data encryption at rest and in transit, strict RBAC, automated audits, and Qatar NCSA compliance.',
      icon: <LuShieldCheck size={30} />
    }
  ];

  const processSteps = [
    { num: 1, title: 'Schema Audit & Discovery', desc: 'Analyzing data relationships, transaction frequencies, and third-party API dependencies.', icon: <LuMessageSquare size={32} /> },
    { num: 2, title: 'Architecture & Data Modeling', desc: 'Normalizing database schemas, indexing strategies, and defining declarative API contracts.', icon: <LuClipboardPen size={32} /> },
    { num: 3, title: 'High-Speed API Engineering', desc: 'Coding microservices with connection pooling, Redis caching, and strict authentication.', icon: <LuCode size={32} /> },
    { num: 4, title: 'Pipeline Integration & Sync', desc: 'Connecting endpoints across distributed systems with automated retry mechanisms.', icon: <LuNetwork size={32} /> },
    { num: 5, title: 'Stress & Penetration Testing', desc: 'Synthetic traffic benchmarking, SQL injection testing, and simulated network partitions.', icon: <LuTestTube size={32} /> },
    { num: 6, title: 'Production Release & Monitoring', desc: 'Zero-downtime cutover with real-time query telemetry and database health alerts.', icon: <LuRocket size={32} /> }
  ];

  const architectures = [
    {
      title: "Decoupled Microservice APIs",
      desc: "Modular Node.js and Go microservices communicating via gRPC and RESTful endpoints, allowing independent scaling without monolithic bottlenecks.",
      icon: <LuServer size={28} />,
      tags: ["Microservices", "REST", "gRPC", "Docker", "Node.js"]
    },
    {
      title: "Real-Time Event Streaming",
      desc: "High-throughput event architectures powered by Apache Kafka and Redis Pub/Sub, synchronizing real-time inventory, telemetry, and financial ledgers.",
      icon: <LuNetwork size={28} />,
      tags: ["Kafka", "Redis Streams", "Pub/Sub", "WebSockets", "Event-Driven"]
    },
    {
      title: "Legacy ERP & Core Middleware",
      desc: "Connecting enterprise legacy software (SAP, Oracle, custom ERPs) with modern web and mobile apps via secure JSON/XML middleware adapters.",
      icon: <LuCpu size={28} />,
      tags: ["Middleware", "SAP Integration", "ERP Sync", "ETL Pipelines", "Data Sync"]
    },
    {
      title: "Managed Cloud Database Clusters",
      desc: "Cloud-native databases on AWS RDS, Azure Cosmos, and MongoDB Atlas with automated WAL backups, point-in-time recovery, and zero data loss.",
      icon: <LuDatabase size={28} />,
      tags: ["PostgreSQL", "MongoDB Atlas", "AWS RDS", "Point-in-Time Recovery", "Active-Active"]
    }
  ];

  const dataFaqs = [
    {
      q: "Can you integrate local Qatar banking payment gateways like QPay, CBQ, and QNB?",
      a: "Yes, absolutely. We have extensive expertise integrating Qatar payment processors including QPay (National ATM Switch), Commercial Bank of Qatar (CBQ E-Commerce), QNB Merchant Gateway, and Qatar Islamic Bank (QIB), complete with automated webhook verification and encrypted settlement."
    },
    {
      q: "How do you achieve sub-second response times for heavy database queries?",
      a: "We utilize multi-tiered architecture: multi-column B-Tree/GIN indexing, database connection pooling, read-replicas for analytical queries, and in-memory Redis caching that intercepts frequent reads to respond in under 5 milliseconds."
    },
    {
      q: "Should our enterprise choose RESTful APIs or GraphQL for our mobile and web apps?",
      a: "For public third-party integrations and standard CRUD operations, REST is universal and simple to cache. For modern mobile and frontend applications requiring nested datasets and zero over-fetching, GraphQL provides superior efficiency. We frequently architect hybrid setups leveraging both where best suited."
    },
    {
      q: "Can you migrate our live database to the cloud without taking down our business?",
      a: "Yes. We employ Change Data Capture (CDC) and live background streaming replication. Your legacy database remains 100% active while data mirrors to the cloud cluster in real-time. Once synchronized, we execute an instantaneous cutover with zero downtime."
    },
    {
      q: "Do you comply with Qatar National Cyber Security Agency (NCSA) data laws?",
      a: "Yes. All data architectures engineered by WNCoders adhere strictly to Qatar NCSA guidelines and GCC data sovereignty regulations. We support data residency in Azure Qatar Region and Google Cloud Doha with AES-256 encryption at rest."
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
              Database & API Engineering
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 leading-tight">
              Database & API <br className="hidden lg:block" />
              <span className="text-[#00C265]">Integration</span>
            </h1>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 max-w-xl">
              Seamlessly connect disparate enterprise systems, synchronize mission-critical data in real-time, and engineer high-throughput APIs that scale without bottlenecks across Qatar.
            </p>
            
            {/* Features Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Sub-Millisecond Redis Caching
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> High-Concurrency REST & GraphQL
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Qatar Payment Gateways (QPay/CBQ)
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> GCC Data Sovereignty Compliance
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-all duration-300 flex items-center shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
              >
                Discuss Data Architecture <LuArrowRight className="ml-2" />
              </button>
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="border border-gray-700 hover:border-[#00C265] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-colors flex items-center group"
              >
                View Integration Portfolio <LuArrowRight className="ml-2 text-gray-400 group-hover:text-[#00C265] transition-colors" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
             {/* Image Graphic on Right */}
             <div className="relative w-full max-w-[500px] lg:-mr-6 aspect-[4/3] lg:aspect-auto lg:h-[460px] flex items-center justify-center">
                <Image 
                  src="/database-api-integration-services-wncoders.jpg" 
                  alt="Database and API Integration Graphic" 
                  fill
                  className="object-cover rounded-none border border-gray-800 shadow-[0_20px_50px_rgba(0,194,101,0.18)]"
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
              Enterprise <span className="text-[#00C265]">Data & API</span> Solutions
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

      {/* 2.5 INTEGRATION ARCHITECTURES WE ENGINEER */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuNetwork size={14} />
              <span>FAULT-TOLERANT DATA ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Integration Architectures We <span className="text-[#00C265]">Engineer</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              From distributed microservice topologies to core banking connectors, we eliminate data silos and latency bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {architectures.map((item, idx) => (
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
              Our <span className="text-[#00C265]">Integration</span> Process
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

      {/* 4. TECHNOLOGIES WE WORK WITH (Filtered for Database & API) */}
      <TechStack category="database-api" />

      {/* 4.2 THE WNCODERS ADVANTAGE / COMPARISON */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-[1280px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuSparkles size={14} />
              <span>THE WNCODERS ADVANTAGE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Why Leading Qatar Enterprises Choose <span className="text-[#00C265]">WNCoders</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Compare our structured, resilient database engineering with fragmented legacy implementations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left Card: Typical Method */}
            <div className="p-8 sm:p-10 rounded-none bg-gray-50/70 border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-2">Traditional Method</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Fragmented Legacy Systems</h3>
                <ul className="space-y-4">
                  {[
                    "Unindexed queries causing severe 10+ second database locks during peak Qatar sales traffic",
                    "Monolithic spaghetti APIs without OpenAPI documentation or automated regression testing",
                    "Unencrypted endpoints vulnerable to man-in-the-middle attacks and SQL injections",
                    "No real-time cache layer, overwhelming relational databases with repetitive requests",
                    "Offshore data pipelines violating local Qatar National Cyber Security Agency laws"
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
                <h3 className="text-2xl font-bold text-white mb-6">WNCoders Data Engineering</h3>
                <ul className="space-y-4">
                  {[
                    "Strict ACID-compliant PostgreSQL & MongoDB clusters with sub-millisecond Redis caching",
                    "Type-safe REST & GraphQL microservices with auto-generated OpenAPI & Postman specs",
                    "Bank-grade OAuth 2.0, mTLS, JWT authorization, and continuous automated pentesting",
                    "Event-driven Kafka streaming with zero data drop and automatic message retry queues",
                    "Certified Qatar Region hosting (Azure Qatar / Google Cloud Doha) adhering to NCSA laws"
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

      {/* 4.5 DATA THROUGHPUT & QATAR COMPLIANCE STANDARDS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuShieldCheck size={14} />
              <span>BUILT FOR SCALE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Data Throughput & <span className="text-[#00C265]">Qatar Compliance</span> Standards
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Every database schema and API engineered by WNCoders adheres to strict regional security, speed, and local integration benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuZap size={24} />,
                title: "Sub-5ms Query Response",
                desc: "Multi-tiered in-memory Redis caching and optimized compound indices ensuring instantaneous data delivery.",
                badge: "Ultra Low Latency"
              },
              {
                icon: <LuLock size={24} />,
                title: "Bank-Grade API Security",
                desc: "OAuth 2.0, mTLS, rate limiting, and encrypted payload handling compliant with OWASP API Top 10.",
                badge: "OWASP API Compliant"
              },
              {
                icon: <LuServer size={24} />,
                title: "Zero Data Loss Guarantee",
                desc: "Write-ahead logging (WAL), continuous cloud replication, and automated point-in-time disaster recovery.",
                badge: "RPO < 1 Min"
              },
              {
                icon: <LuNetwork size={24} />,
                title: "Qatar Payment Ready",
                desc: "Native, high-security integration with QPay National Switch, CBQ, QNB, and regional telecom billing.",
                badge: "QPay / CBQ / QNB"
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
                  Got Questions About <span className="text-[#00C265]">Database & API</span> Integration?
                </h2>
                <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
                  Everything you need to know about our PostgreSQL/MongoDB clustering, QPay integration, zero-downtime data migration, and GCC data laws.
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
                        alt="Principal Database Architect Support" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Need Database Architecture Help?</h4>
                      <p className="text-gray-400 text-xs">Speak directly with a Principal Data Architect in Doha</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Facing query performance bottlenecks or planning an API integration? Book a free technical roadmap consultation.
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
                      Free Architecture Audit <LuArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Accordion FAQs */}
            <div className="lg:col-span-7 space-y-4">
              {dataFaqs.map((faq, index) => {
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
