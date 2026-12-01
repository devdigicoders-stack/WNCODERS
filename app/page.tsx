import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { LuClock, LuHexagon, LuUsers, LuUserPlus, LuCheck, LuPhone } from 'react-icons/lu';
import { FaPlay } from 'react-icons/fa';
import Partnership from '../components/Partnership';
import Services from '../components/Services';
import StatsBar from '../components/StatsBar';
import TechStack from '../components/TechStack';
import Process from '../components/Process';
import Portfolio from '../components/Portfolio';
import OurProductsSection from '../components/OurProductsSection';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import BlogSection from '../components/BlogSection';
import ClientLogoTicker from '../components/ClientLogoTicker';
import HeroSlider from '../components/HeroSlider';
import OurTeam from '../components/OurTeam';

export const metadata: Metadata = {
  title: 'WNCoders - Building Digital Solutions',
  description: 'We are a software development company delivering innovative, scalable and secure IT solutions to help businesses grow in the digital era.',
};

export default function Home() {
  return (
    <main className="flex flex-col flex-1 bg-[#f8f9fa] font-sans min-h-screen overflow-x-clip">

      {/* Dynamic Hero Slider */}
      <HeroSlider />

      {/* Client Logos Ticker */}
      <ClientLogoTicker />
      <OurProductsSection compactHeader showTabs={false} showViewAll />
      {/* Partnership Section */}
      <Partnership />

      {/* New Components */}
      <Process />
      <Portfolio />
      
      <BlogSection />
      <TechStack />
      <Services />

      <CTA />
      {/* Our Team Section (Continuous Auto-Scroll) */}
      <OurTeam />

      <Testimonials />

    </main>
  );
}
