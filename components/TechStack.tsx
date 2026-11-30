"use client";

import React from 'react';
import { 
  SiReact, SiNextdotjs, SiNodedotjs, SiTypescript, SiJavascript, 
  SiHtml5, SiCss, SiTailwindcss, SiPython, SiDjango, 
  SiGooglecloud, SiDocker, SiKubernetes, 
  SiFigma, SiMongodb, SiPostgresql, SiMysql, SiFirebase, SiGit,
  SiRedis, SiGraphql, SiPrisma, SiApachekafka, SiFastapi, SiSupabase, 
  SiElasticsearch, SiPostman, SiGoogleanalytics, SiGoogleads, 
  SiMeta, SiSemrush, SiHubspot, SiMailchimp, SiHotjar,
  SiTerraform, SiAnsible, SiJenkins, SiGitlab, SiGithubactions,
  SiPrometheus, SiGrafana, SiHelm, SiVault, SiNginx, SiLinux,
  SiFramer, SiSketch, SiMiro, SiWebflow, SiCanvas, SiDribbble, SiBehance,
  SiSwift, SiKotlin, SiFlutter, SiDart, SiExpo, SiFastlane, SiXcode,
  SiApple, SiAndroid
} from 'react-icons/si';
import { FaAws, FaLinkedin, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { VscAzure } from 'react-icons/vsc';
import { 
  LuComponent, LuLayoutTemplate, LuShieldCheck, LuCode, 
  LuTestTubeDiagonal, LuUsers 
} from 'react-icons/lu';

export interface TechItem {
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

interface TechStackProps {
  category?: 'cloud' | 'cloud-devops' | 'ui-ux' | 'uiux' | 'design' | 'database-api' | 'digital-marketing' | 'web' | 'app' | 'mobile' | 'default' | string;
  badge?: string;
  title?: string;
  highlightedWord?: string;
  subtitle?: string;
}

export default function TechStack({ 
  category = 'default',
  badge,
  title,
  highlightedWord,
  subtitle
}: TechStackProps = {}) {

  // --- Category 1: Cloud & DevOps ---
  const cloudRow1: TechItem[] = [
    { name: 'AWS Cloud', category: 'Enterprise Hosting', icon: FaAws, color: 'text-[#FF9900]' },
    { name: 'Microsoft Azure', category: 'Qatar Region Cloud', icon: VscAzure, color: 'text-[#0089D6]' },
    { name: 'Google Cloud', category: 'GCP Doha Region', icon: SiGooglecloud, color: 'text-[#4285F4]' },
    { name: 'Docker', category: 'Containerization Engine', icon: SiDocker, color: 'text-[#2496ED]' },
    { name: 'Kubernetes', category: 'Container Orchestration', icon: SiKubernetes, color: 'text-[#326CE5]' },
    { name: 'Terraform', category: 'Infrastructure as Code', icon: SiTerraform, color: 'text-[#7B42BC]' },
    { name: 'Ansible', category: 'Config Automation', icon: SiAnsible, color: 'text-[#EE0000]' },
    { name: 'Helm', category: 'K8s Package Manager', icon: SiHelm, color: 'text-[#0F1689]' },
  ];

  const cloudRow2: TechItem[] = [
    { name: 'GitHub Actions', category: 'Automated CI/CD', icon: SiGithubactions, color: 'text-[#2088FF]' },
    { name: 'GitLab CI/CD', category: 'GitOps Pipeline', icon: SiGitlab, color: 'text-[#FC6D26]' },
    { name: 'Jenkins', category: 'Continuous Delivery', icon: SiJenkins, color: 'text-[#D24939]' },
    { name: 'Prometheus', category: 'Metrics & Telemetry', icon: SiPrometheus, color: 'text-[#E6522C]' },
    { name: 'Grafana', category: 'Real-Time Observability', icon: SiGrafana, color: 'text-[#F46800]' },
    { name: 'HashiCorp Vault', category: 'Secrets Management', icon: SiVault, color: 'text-[#000000]' },
    { name: 'NGINX', category: 'Reverse Proxy & Ingress', icon: SiNginx, color: 'text-[#009639]' },
    { name: 'Linux Enterprise', category: 'Kernel Hardening', icon: SiLinux, color: 'text-[#FCC624]' },
  ];

  // --- Category 2: UI/UX Design ---
  const uiuxRow1: TechItem[] = [
    { name: 'Figma', category: 'Collaborative Interface Design', icon: SiFigma, color: 'text-[#F24E1E]' },
    { name: 'Framer', category: 'Interactive Micro-Animations', icon: SiFramer, color: 'text-[#0055FF]' },
    { name: 'Sketch', category: 'Vector UI Prototyping', icon: SiSketch, color: 'text-[#F7B500]' },
    { name: 'Miro', category: 'Journey Maps & User Flows', icon: SiMiro, color: 'text-[#050038]' },
    { name: 'Webflow', category: 'Visual Responsive Staging', icon: SiWebflow, color: 'text-[#4353FF]' },
    { name: 'Design Systems', category: 'Atomic Tokens & Components', icon: LuComponent, color: 'text-[#00C265]' },
    { name: 'Wireframing', category: 'Low-to-High Fidelity Specs', icon: LuLayoutTemplate, color: 'text-[#3178C6]' },
  ];

  const uiuxRow2: TechItem[] = [
    { name: 'Hotjar', category: 'Behavior Heatmaps & Usability', icon: SiHotjar, color: 'text-[#FD3A5C]' },
    { name: 'Canva', category: 'Rapid Visual Assets', icon: SiCanvas, color: 'text-[#00C4CC]' },
    { name: 'Dribbble', category: 'Design Benchmarking', icon: SiDribbble, color: 'text-[#EA4C89]' },
    { name: 'Behance', category: 'Creative Portfolios', icon: SiBehance, color: 'text-[#1769FF]' },
    { name: 'Usability Testing', category: 'User Interviews & CRO', icon: LuUsers, color: 'text-[#FFCA28]' },
    { name: 'WCAG Accessibility', category: 'WCAG 2.1 AA Compliance', icon: LuShieldCheck, color: 'text-[#00C265]' },
    { name: 'Dev-Mode Handoff', category: 'Pixel-Perfect Code Tokens', icon: LuCode, color: 'text-[#339933]' },
  ];

  // --- Category 3: Database & API Integration ---
  const dbApiRow1: TechItem[] = [
    { name: 'PostgreSQL', category: 'ACID Relational DB', icon: SiPostgresql, color: 'text-[#4169E1]' },
    { name: 'MongoDB', category: 'Distributed NoSQL', icon: SiMongodb, color: 'text-[#47A248]' },
    { name: 'Redis', category: 'In-Memory Cache & Pub/Sub', icon: SiRedis, color: 'text-[#DC382D]' },
    { name: 'MySQL', category: 'Enterprise Relational DB', icon: SiMysql, color: 'text-[#4479A1]' },
    { name: 'Supabase', category: 'Open-Source Realtime DB', icon: SiSupabase, color: 'text-[#3ECF8E]' },
    { name: 'Apache Kafka', category: 'Event Streaming Engine', icon: SiApachekafka, color: 'text-[#231F20]' },
    { name: 'Elasticsearch', category: 'Full-Text Search Engine', icon: SiElasticsearch, color: 'text-[#005571]' },
    { name: 'Firebase Firestore', category: 'Cloud Realtime DB', icon: SiFirebase, color: 'text-[#FFCA28]' },
  ];

  const dbApiRow2: TechItem[] = [
    { name: 'GraphQL', category: 'Declarative API Query', icon: SiGraphql, color: 'text-[#E10098]' },
    { name: 'REST APIs', category: 'Stateless Architecture', icon: SiNodedotjs, color: 'text-[#339933]' },
    { name: 'Node.js', category: 'High-Concurrency Runtime', icon: SiNodedotjs, color: 'text-[#339933]' },
    { name: 'FastAPI', category: 'High-Speed Python API', icon: SiFastapi, color: 'text-[#009688]' },
    { name: 'Prisma ORM', category: 'Next-Gen Node/TS ORM', icon: SiPrisma, color: 'text-[#2D3748]' },
    { name: 'Postman', category: 'API Testing & Mocking', icon: SiPostman, color: 'text-[#FF6C37]' },
    { name: 'Docker', category: 'Containerized Microservices', icon: SiDocker, color: 'text-[#2496ED]' },
    { name: 'AWS RDS', category: 'Managed Cloud Databases', icon: FaAws, color: 'text-[#FF9900]' },
  ];

  // --- Category 4: Digital Marketing & SEO ---
  const mktRow1: TechItem[] = [
    { name: 'Google Analytics 4', category: 'Conversion Telemetry', icon: SiGoogleanalytics, color: 'text-[#E37400]' },
    { name: 'SEMrush', category: 'Competitor & Keyword Intelligence', icon: SiSemrush, color: 'text-[#FF642D]' },
    { name: 'Google Search Console', category: 'Crawl & Indexing Health', icon: SiGoogleanalytics, color: 'text-[#4285F4]' },
    { name: 'Hotjar', category: 'Behavior Heatmaps & Funnels', icon: SiHotjar, color: 'text-[#FD3A5C]' },
    { name: 'HubSpot CRM', category: 'Inbound Marketing Automation', icon: SiHubspot, color: 'text-[#FF7A59]' },
    { name: 'Google Tag Manager', category: 'Server-Side Tagging', icon: SiGoogleanalytics, color: 'text-[#246FDB]' },
    { name: 'Mailchimp', category: 'Email Funnels & Drip Flows', icon: SiMailchimp, color: 'text-[#FFE01B]' },
  ];

  const mktRow2: TechItem[] = [
    { name: 'Google Ads', category: 'PPC & Search Campaigns', icon: SiGoogleads, color: 'text-[#4285F4]' },
    { name: 'Meta Ads Manager', category: 'Facebook & Instagram Retargeting', icon: SiMeta, color: 'text-[#0668E1]' },
    { name: 'LinkedIn Ads', category: 'B2B Enterprise Lead Gen', icon: FaLinkedin, color: 'text-[#0A66C2]' },
    { name: 'TikTok Ads', category: 'Short-Form Video Engagement', icon: FaTiktok, color: 'text-black' },
    { name: 'WhatsApp Business API', category: 'Conversational Sales Automation', icon: FaWhatsapp, color: 'text-[#25D366]' },
    { name: 'Conversion Rate (CRO)', category: 'A/B Testing & Funnel Lift', icon: SiHubspot, color: 'text-[#00C265]' },
  ];

  // --- Category 5: Mobile App Development ---
  const appRow1: TechItem[] = [
    { name: 'Swift', category: 'Native iOS Architecture', icon: SiSwift, color: 'text-[#FA7343]' },
    { name: 'Kotlin', category: 'Native Android Language', icon: SiKotlin, color: 'text-[#7F52FF]' },
    { name: 'Flutter', category: 'Fluid Cross-Platform Engine', icon: SiFlutter, color: 'text-[#02569B]' },
    { name: 'React Native', category: 'Hybrid Native Ecosystem', icon: SiReact, color: 'text-[#61DAFB]' },
    { name: 'Dart', category: 'Reactive Mobile Code', icon: SiDart, color: 'text-[#0175C2]' },
    { name: 'TypeScript', category: 'Type-Safe App Logic', icon: SiTypescript, color: 'text-[#3178C6]' },
    { name: 'Apple Xcode', category: 'iOS Simulator & TestFlight', icon: SiXcode, color: 'text-[#1575F9]' },
  ];

  const appRow2: TechItem[] = [
    { name: 'Firebase', category: 'Realtime Mobile DB & Auth', icon: SiFirebase, color: 'text-[#FFCA28]' },
    { name: 'Expo', category: 'Universal Mobile Toolchain', icon: SiExpo, color: 'text-black' },
    { name: 'Fastlane', category: 'Store Deployment Automation', icon: SiFastlane, color: 'text-[#00F2A8]' },
    { name: 'Node.js', category: 'Mobile API Microservices', icon: SiNodedotjs, color: 'text-[#339933]' },
    { name: 'Android Studio', category: 'Android Native Tooling', icon: SiAndroid, color: 'text-[#3DDC84]' },
    { name: 'Apple Ecosystem', category: 'FaceID & Apple Pay Ready', icon: SiApple, color: 'text-black' },
  ];

  // --- Category 6: Default / Full Stack Web ---
  const defaultRow1: TechItem[] = [
    { name: 'Next.js', category: 'Full Stack Framework', icon: SiNextdotjs, color: 'text-black' },
    { name: 'React', category: 'UI Library', icon: SiReact, color: 'text-[#61DAFB]' },
    { name: 'TypeScript', category: 'Type-Safe Code', icon: SiTypescript, color: 'text-[#3178C6]' },
    { name: 'Tailwind CSS', category: 'Modern Styling', icon: SiTailwindcss, color: 'text-[#06B6D4]' },
    { name: 'JavaScript', category: 'Core Language', icon: SiJavascript, color: 'text-[#F7DF1E]' },
    { name: 'Figma', category: 'UI/UX Prototyping', icon: SiFigma, color: 'text-[#F24E1E]' },
    { name: 'HTML5', category: 'Semantic Web', icon: SiHtml5, color: 'text-[#E34F26]' },
    { name: 'CSS3', category: 'Layout & Effects', icon: SiCss, color: 'text-[#1572B6]' },
    { name: 'Git', category: 'Version Control', icon: SiGit, color: 'text-[#F05032]' },
  ];

  const defaultRow2: TechItem[] = [
    { name: 'Node.js', category: 'High-Concurrency Runtime', icon: SiNodedotjs, color: 'text-[#339933]' },
    { name: 'Python', category: 'AI & Data Engineering', icon: SiPython, color: 'text-[#3776AB]' },
    { name: 'AWS Cloud', category: 'Enterprise Hosting', icon: FaAws, color: 'text-[#FF9900]' },
    { name: 'Docker', category: 'Containerization', icon: SiDocker, color: 'text-[#2496ED]' },
    { name: 'Kubernetes', category: 'Cluster Orchestration', icon: SiKubernetes, color: 'text-[#326CE5]' },
    { name: 'MongoDB', category: 'NoSQL Document DB', icon: SiMongodb, color: 'text-[#47A248]' },
    { name: 'PostgreSQL', category: 'Relational Database', icon: SiPostgresql, color: 'text-[#4169E1]' },
    { name: 'Google Cloud', category: 'GCP Cloud Infrastructure', icon: SiGooglecloud, color: 'text-[#4285F4]' },
    { name: 'Django', category: 'Enterprise Python Web', icon: SiDjango, color: 'text-[#092E20]' },
    { name: 'MySQL', category: 'Structured Database', icon: SiMysql, color: 'text-[#4479A1]' },
    { name: 'Firebase', category: 'Realtime Backend', icon: SiFirebase, color: 'text-[#FFCA28]' },
  ];

  // Select rows & text based on category
  let row1 = defaultRow1;
  let row2 = defaultRow2;
  let defaultBadge = 'OUR TECH STACK';
  let defaultTitle = 'Technologies We';
  let defaultHighlight = 'Work With';
  let defaultSubtitle = 'We leverage the most modern, battle-tested frameworks, cloud infrastructure, and AI tools to build high-performance software in Qatar.';

  const catLower = category.toLowerCase();
  
  if (catLower.includes('cloud') || catLower.includes('devops')) {
    row1 = cloudRow1;
    row2 = cloudRow2;
    defaultBadge = 'CLOUD & DEVOPS ECOSYSTEM';
    defaultTitle = 'Cloud & DevOps';
    defaultHighlight = 'Technologies We Use';
    defaultSubtitle = 'Enterprise multi-cloud architecture, automated CI/CD pipelines, container orchestration, and 24/7 observability tools.';
  } else if (catLower.includes('ui') || catLower.includes('ux') || catLower.includes('design')) {
    row1 = uiuxRow1;
    row2 = uiuxRow2;
    defaultBadge = 'DESIGN & PROTOTYPING SUITE';
    defaultTitle = 'UI/UX Tools &';
    defaultHighlight = 'Design Platforms';
    defaultSubtitle = 'We leverage industry-standard prototyping, design token systems, and usability research software to engineer intuitive digital experiences.';
  } else if (catLower.includes('database') || catLower.includes('api') || catLower.includes('data')) {
    row1 = dbApiRow1;
    row2 = dbApiRow2;
    defaultBadge = 'DATA & API STACK';
    defaultTitle = 'Modern Databases &';
    defaultHighlight = 'APIs We Engineer';
    defaultSubtitle = 'We architect low-latency database clusters, distributed caching, and enterprise microservice APIs designed for massive transaction volumes.';
  } else if (catLower.includes('marketing') || catLower.includes('seo') || catLower.includes('digital')) {
    row1 = mktRow1;
    row2 = mktRow2;
    defaultBadge = 'GROWTH & ADTECH STACK';
    defaultTitle = 'Growth Platforms &';
    defaultHighlight = 'Marketing Tools';
    defaultSubtitle = 'We combine enterprise analytics telemetry, conversion-rate optimization (CRO), and multi-channel paid acquisition to maximize ROI in Qatar.';
  } else if (catLower.includes('app') || catLower.includes('mobile')) {
    row1 = appRow1;
    row2 = appRow2;
    defaultBadge = 'MOBILE ENGINEERING STACK';
    defaultTitle = 'Mobile Technologies';
    defaultHighlight = 'We Master';
    defaultSubtitle = 'From 60fps native iOS & Android to cross-platform Flutter and offline-first architectures engineered for fluid performance.';
  }

  const finalBadge = badge || defaultBadge;
  const finalTitle = title || defaultTitle;
  const finalHighlight = highlightedWord || defaultHighlight;
  const finalSubtitle = subtitle || defaultSubtitle;

  // Duplicate for seamless infinite marquee loop
  const scrollRow1 = [...row1, ...row1, ...row1];
  const scrollRow2 = [...row2, ...row2, ...row2];

  return (
    <section className="w-full bg-[#f8f9fa] pt-12 pb-14 border-t border-gray-200 overflow-hidden relative select-none">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          display: flex;
          width: max-content;
          animation: scroll-left 40s linear infinite;
        }
        .animate-scroll-right {
          display: flex;
          width: max-content;
          animation: scroll-right 42s linear infinite;
        }
        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* Section Header */}
      <div className="max-w-[1400px] mx-auto text-center px-6 sm:px-10 mb-8 sm:mb-10 reveal-up">
        <span className="text-[#00C265] text-sm font-bold tracking-[0.15em] uppercase mb-2.5 block">
          {finalBadge}
        </span>
        <h2 className="text-[#040f1a] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight">
          {finalTitle} <span className="text-[#00C265]">{finalHighlight}</span>
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-[14.5px] mt-2 font-normal leading-relaxed">
          {finalSubtitle}
        </p>
      </div>

      {/* Modern Two-Way Infinite Marquee */}
      <div className="w-full relative flex flex-col gap-4">
        {/* Left and Right Smooth Gradient Masks */}
        <div className="absolute top-0 left-0 w-20 sm:w-36 h-full bg-gradient-to-r from-[#f8f9fa] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-20 sm:w-36 h-full bg-gradient-to-l from-[#f8f9fa] to-transparent z-10 pointer-events-none" />

        {/* Row 1: Leftward Scroll */}
        <div className="animate-scroll-left flex gap-4 py-1">
          {scrollRow1.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`row1-${index}`}
                className="flex items-center gap-3.5 bg-white px-5 py-3.5 rounded-none border border-gray-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_16px_rgba(0,194,101,0.12)] hover:border-[#00C265]/40 transition-all duration-300 cursor-pointer group shrink-0"
              >
                <div className="w-10 h-10 rounded-none bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-[#00C265]/10 transition-colors">
                  <Icon className={`text-2xl ${item.color} group-hover:scale-110 transition-transform`} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-gray-900 group-hover:text-[#00C265] transition-colors leading-tight">
                    {item.name}
                  </span>
                  <span className="text-[11px] text-gray-600 font-medium tracking-wide">
                    {item.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 2: Rightward Scroll */}
        <div className="animate-scroll-right flex gap-4 py-1">
          {scrollRow2.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`row2-${index}`}
                className="flex items-center gap-3.5 bg-white px-5 py-3.5 rounded-none border border-gray-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_16px_rgba(0,194,101,0.12)] hover:border-[#00C265]/40 transition-all duration-300 cursor-pointer group shrink-0"
              >
                <div className="w-10 h-10 rounded-none bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-[#00C265]/10 transition-colors">
                  <Icon className={`text-2xl ${item.color} group-hover:scale-110 transition-transform`} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-gray-900 group-hover:text-[#00C265] transition-colors leading-tight">
                    {item.name}
                  </span>
                  <span className="text-[11px] text-gray-600 font-medium tracking-wide">
                    {item.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
