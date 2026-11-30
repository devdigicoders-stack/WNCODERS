"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LuCloud, 
  LuCloudCog,
  LuServer,
  LuActivity,
  LuShieldCheck,
  LuSettings,
  LuRocket,
  LuRefreshCw,
  LuSearch,
  LuPenTool,
  LuCode,
  LuArrowRight,
  LuCircleCheck,
  LuCheck,
  LuX,
  LuChevronDown,
  LuSparkles,
  LuLayers,
  LuZap,
  LuLock,
  LuTerminal,
  LuCircleHelp,
  LuCpu,
  LuDatabase
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from '../../../components/DemoModal';
import TechStack from '../../../components/TechStack';

export default function CloudDevOps() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const offerings = [
    {
      title: 'Cloud Strategy & Architecture',
      desc: 'High-availability, cost-governed cloud architecture design for AWS, Microsoft Azure, and Google Cloud.',
      icon: <LuCloud size={30} />
    },
    {
      title: 'Kubernetes & Containerization',
      desc: 'Docker containerization and Kubernetes (EKS, AKS, GKE) orchestration for resilient microservices.',
      icon: <LuLayers size={30} />
    },
    {
      title: 'CI/CD Pipeline Automation',
      desc: 'Automate build, automated testing, security gates, and zero-downtime blue/green deployments.',
      icon: <LuRefreshCw size={30} />
    },
    {
      title: 'Infrastructure as Code (IaC)',
      desc: 'Provision and maintain immutable infrastructure via Terraform, OpenTofu, and Ansible playbooks.',
      icon: <LuServer size={30} />
    },
    {
      title: 'Cloud Security & DevSecOps',
      desc: 'Automated vulnerability scanning, secrets rotation with HashiCorp Vault, and IAM zero-trust policies.',
      icon: <LuShieldCheck size={30} />
    },
    {
      title: '24/7 SRE & Observability',
      desc: 'Round-the-clock monitoring, distributed tracing with Prometheus & Grafana, and rapid incident response.',
      icon: <LuActivity size={30} />
    }
  ];

  const processSteps = [
    { num: 1, title: 'Cloud Audit & Discovery', desc: 'Assess existing architecture, workloads, security vulnerabilities, and cost drivers.', icon: <LuSearch size={32} /> },
    { num: 2, title: 'IaC & Architecture Blueprint', desc: 'Formulate modular Terraform scripts with multi-region redundancy and network topology.', icon: <LuPenTool size={32} /> },
    { num: 3, title: 'Containerization & Migration', desc: 'Containerize monolithic applications into Docker images with microservice isolation.', icon: <LuCloud size={32} /> },
    { num: 4, title: 'Automated CI/CD Delivery', desc: 'Set up GitHub Actions or GitLab CI pipelines with automated test suites and rollbacks.', icon: <LuCode size={32} /> },
    { num: 5, title: 'Security & Penetration Testing', desc: 'Conduct OWASP cloud audits, IAM hardening, and synthetic traffic load simulations.', icon: <LuShieldCheck size={32} /> },
    { num: 6, title: '24/7 SRE & Cost Governance', desc: 'Continuous telemetry alerting, automated autoscaling, and proactive FinOps savings.', icon: <LuSettings size={32} /> }
  ];

  const cloudSolutions = [
    {
      title: "Multi-Cloud & Hybrid Infrastructure",
      desc: "Architected across AWS, Microsoft Azure, and Google Cloud with local Qatar data center integration, ensuring regulatory adherence and zero vendor lock-in.",
      icon: <LuCloud size={28} />,
      tags: ["AWS", "Azure Qatar", "Google Cloud", "Hybrid VPN", "DirectConnect"]
    },
    {
      title: "DevSecOps & Zero-Trust Governance",
      desc: "Integrate security scanning directly into your deployment pipeline. Container vulnerability checks, secret management, and compliance with Qatar cyber laws.",
      icon: <LuLock size={28} />,
      tags: ["DevSecOps", "Vault", "IAM Zero-Trust", "Trivy", "SonarQube"]
    },
    {
      title: "Auto-Scaling Kubernetes Clusters",
      desc: "Production-ready Kubernetes clusters with horizontal pod autoscaling (HPA), ingress controllers, service mesh, and sub-second traffic re-routing.",
      icon: <LuCpu size={28} />,
      tags: ["EKS", "AKS", "Kubernetes", "Helm", "Istio"]
    },
    {
      title: "Zero-Downtime Cloud Migration",
      desc: "Migrate mission-critical legacy databases and monolith workloads to scalable cloud platforms with seamless live replication and zero business disruption.",
      icon: <LuDatabase size={28} />,
      tags: ["Live Migration", "PostgreSQL", "MongoDB Atlas", "Failover", "Zero Downtime"]
    }
  ];

  const cloudFaqs = [
    {
      q: "Can you host our cloud workloads inside Qatar to comply with GCC data regulations?",
      a: "Yes, absolutely. We architect cloud solutions on certified local Qatar cloud infrastructure—including Microsoft Azure Qatar Region and Google Cloud Doha Region—ensuring full compliance with Qatar National Cyber Security Agency (NCSA) mandates and GCC data sovereignty laws."
    },
    {
      q: "How do you achieve zero-downtime migration for live production databases?",
      a: "We utilize real-time database replication, change data capture (CDC), and blue/green deployment topologies. Workloads are synchronized in the background until the cloud replica is fully in sync, allowing us to perform an instant DNS or traffic cutover without dropping active user sessions."
    },
    {
      q: "Which cloud provider should our enterprise choose: AWS, Azure, or Google Cloud?",
      a: "It depends on your current stack and business objectives. For Microsoft-heavy enterprises, Azure Qatar provides native Active Directory integration and local Doha compliance. For high-scale AI/ML and microservices, Google Cloud Doha and AWS offer unparalleled managed services. We provide vendor-neutral architecture consulting."
    },
    {
      q: "What is Infrastructure as Code (IaC) and how does it prevent unexpected outages?",
      a: "Infrastructure as Code (IaC) treats servers, networks, and firewalls as version-controlled code using tools like Terraform. It eliminates human configuration errors, guarantees identical staging and production environments, and allows immediate disaster recovery recreation in minutes."
    },
    {
      q: "Do you offer 24/7 managed SRE, incident response, and cloud cost optimization?",
      a: "Yes. Our SRE engineers provide 24/7/365 infrastructure monitoring with guaranteed response SLAs. Furthermore, we continuously run FinOps reviews to right-size compute, remove orphaned disks, and enforce spot/reserved instances—typically slashing monthly cloud bills by 25% to 40%."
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
              Cloud & DevOps Solutions
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 leading-tight">
              Scale Faster. Deploy Smarter. <br className="hidden lg:block" />
              Run Better in the <span className="text-[#00C265]">Cloud.</span>
            </h1>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 max-w-xl">
              We empower enterprises with enterprise-grade cloud architecture, automated CI/CD pipelines, Kubernetes orchestration, and 24/7 reliability across Qatar and the GCC.
            </p>
            
            {/* Features Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Automated Zero-Downtime CI/CD
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Multi-Region Auto-Scaling
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> GCC Data Sovereignty Compliance
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> 24/7 Monitoring & FinOps Savings
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-all duration-300 flex items-center shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
              >
                Get Free Consultation <LuArrowRight className="ml-2" />
              </button>
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="border border-gray-700 hover:border-[#00C265] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-colors flex items-center group"
              >
                View Our Architecture <LuArrowRight className="ml-2 text-gray-400 group-hover:text-[#00C265] transition-colors" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
             {/* Image Graphic on Right */}
             <div className="relative w-full max-w-[550px] lg:-mr-8 aspect-[4/3] lg:aspect-auto lg:h-[480px] flex items-center justify-center">
                <Image 
                  src="/cloud-devops-services-wncoders.png" 
                  alt="Cloud and DevOps Graphic" 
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
              Our Cloud & DevOps <span className="text-[#00C265]">Services</span>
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

      {/* 2.5 CLOUD SOLUTIONS WE ARCHITECT */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuTerminal size={14} />
              <span>HIGH-PERFORMANCE INFRASTRUCTURE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Cloud Solutions We <span className="text-[#00C265]">Architect</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              From enterprise microservices to hybrid cloud migrations, we engineer automated, fault-tolerant infrastructure built for regional compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {cloudSolutions.map((item, idx) => (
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
              Our Cloud & DevOps <span className="text-[#00C265]">Lifecycle</span>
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

      {/* 4. TECHNOLOGIES WE WORK WITH (Filtered for Cloud & DevOps) */}
      <TechStack category="cloud-devops" />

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
              Compare our automated GitOps & GCC cloud architecture with traditional legacy sysadmin practices.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left Card: Typical Method */}
            <div className="p-8 sm:p-10 rounded-none bg-gray-50/70 border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-2">Traditional Method</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Legacy Hosting & Manual Ops</h3>
                <ul className="space-y-4">
                  {[
                    "Manual server updates and SSH changes leading to frequent configuration drift & outages",
                    "No automated CI/CD pipeline, resulting in stressful Friday releases and prolonged rollbacks",
                    "Uncontrolled cloud sprawl causing shocking monthly AWS/Azure bills with 40%+ wasted spend",
                    "Offshore data storage violating Qatar National Cyber Security Agency (NCSA) mandates",
                    "Single point of failure architectures with no disaster recovery rehearsal or automation"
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
                <h3 className="text-2xl font-bold text-white mb-6">WNCoders Cloud Engineering</h3>
                <ul className="space-y-4">
                  {[
                    "100% version-controlled Infrastructure as Code (IaC) via Terraform & GitOps workflows",
                    "Automated zero-downtime blue/green & canary CI/CD deployments with automated rollbacks",
                    "Proactive FinOps cost governance reducing idle cloud compute and storage by 25% to 40%",
                    "Certified Qatar Region data hosting (Azure Qatar / Google Cloud Doha) strictly compliant",
                    "Automated disaster recovery (DR) with sub-15 minute RTO and geo-replicated snapshots"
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

      {/* 4.5 CLOUD RESILIENCE, SECURITY & GCC SOVEREIGNTY STANDARDS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuShieldCheck size={14} />
              <span>BUILT FOR SCALE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Cloud Resilience & <span className="text-[#00C265]">Qatar Compliance</span> Standards
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Every cloud and DevOps deployment engineered by WNCoders adheres to strict regional security, uptime, and financial benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuZap size={24} />,
                title: "99.99% Uptime SLA",
                desc: "Fault-tolerant multi-zone architecture with automatic failover, traffic shedding, and auto-healing Kubernetes nodes.",
                badge: "High Availability"
              },
              {
                icon: <LuLock size={24} />,
                title: "GCC Data Sovereignty",
                desc: "Certified data hosting in Azure Qatar and Google Cloud Doha adhering strictly to Qatar NCSA cyber guidelines.",
                badge: "Qatar Hosted"
              },
              {
                icon: <LuActivity size={24} />,
                title: "Automated Disaster Recovery",
                desc: "Continuous immutable cloud backups with Recovery Point Objective (RPO) < 5 mins and automated failover scripts.",
                badge: "RTO < 15 Mins"
              },
              {
                icon: <LuServer size={24} />,
                title: "FinOps Cost Governance",
                desc: "Proactive autoscaling and reserved capacity planning saving clients up to 40% on monthly cloud expenditure.",
                badge: "Up to 40% Savings"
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
                  Got Questions About <span className="text-[#00C265]">Cloud & DevOps</span> in Qatar?
                </h2>
                <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
                  Everything you need to know about our AWS, Azure, GCP architecture, zero-downtime CI/CD migration, and GCC data sovereignty.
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
                        alt="Cloud DevOps Architect Support" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Need Cloud Architecture Help?</h4>
                      <p className="text-gray-400 text-xs">Speak directly with a Principal Cloud SRE in Doha</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Planning a cloud migration or looking to reduce your monthly AWS/Azure bill? Reach out for a free architectural evaluation.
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
                      Free Cloud Assessment <LuArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Accordion FAQs */}
            <div className="lg:col-span-7 space-y-4">
              {cloudFaqs.map((faq, index) => {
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
