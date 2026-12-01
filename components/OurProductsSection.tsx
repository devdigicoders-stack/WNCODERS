"use client";

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import {
  LuArrowRight,
  LuCheck,
  LuX,
  LuSparkles,
  LuLayers,
  LuMonitorSmartphone,
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from './DemoModal';
import { productsList, ProductItem } from '../data/products';

interface OurProductsSectionProps {
  id?: string;
  showViewAll?: boolean;
  showTabs?: boolean;
  compactHeader?: boolean;
  products?: ProductItem[];
}

export default function OurProductsSection({
  id = 'products-catalog',
  showViewAll = false,
  showTabs = true,
  compactHeader = false,
  products = productsList,
}: OurProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [demoModalState, setDemoModalState] = useState<{
    isOpen: boolean;
    title: string;
    subtitle: string;
    defaultMessage: string;
  }>({
    isOpen: false,
    title: 'Request Live Product Demo',
    subtitle: 'Fill out the form below and our product specialist will contact you shortly.',
    defaultMessage: '',
  });

  const filterGroups = ['All', 'ERP & HR', 'Finance & Sales', 'Web3 & Network'];

  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter((item) => item.filterGroup === activeFilter);

  const openDemoForProduct = (productTitle?: string) => {
    setDemoModalState({
      isOpen: true,
      title: productTitle ? `Get Demo: ${productTitle}` : 'Request Live Product Demo',
      subtitle: productTitle
        ? `Schedule a live personalized walkthrough for ${productTitle}.`
        : 'Fill out the form below and our team will get back to you shortly.',
      defaultMessage: productTitle
        ? `Hi WNCoders team, I would like to schedule a live demo and get pricing details for ${productTitle}.`
        : '',
    });
  };

  return (
    <section
      id={id}
      className="w-full pt-12 sm:pt-14 pb-16 px-6 sm:px-10 bg-white border-t border-gray-100"
    >
      <div className={`${compactHeader ? 'max-w-[1400px]' : 'max-w-[1480px]'} mx-auto flex flex-col items-center`}>
        {compactHeader ? (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 w-full">
            <div>
              <h2 className="text-[#040f1a] text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight">
                Our Software <span className="text-[#00C265]">Products</span>
              </h2>
              <p className="text-gray-500 text-sm sm:text-[15px] mt-1 font-normal">
                Ready-to-deploy business software with live demo support
              </p>
            </div>
            {showViewAll && (
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold text-sm sm:text-[15px] transition-colors group"
              >
                <span>View All Products</span>
                <LuArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        ) : (
          <>
            {/* Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                SOFTWARE SUITE
              </span>
              <div className="flex gap-[2px]">
                <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
                <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
              </div>
            </div>

            {/* Heading */}
            <h2 className="text-xl sm:text-2xl lg:text-[32px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
              Scalable Software Products &amp; <br className="hidden sm:block" />
              <span className="text-[#00C265]">Enterprise Business Solutions</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10 text-[14px] sm:text-[15px] leading-relaxed">
              Click &ldquo;Get Demo&rdquo; on any product to schedule a live walkthrough and custom pricing quote for your organization.
            </p>
          </>
        )}

        <div className="w-full">
          {/* Category Filter Tabs */}
          {showTabs && (
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-12">
              {filterGroups.map((group) => {
                const isActive = activeFilter === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setActiveFilter(group)}
                    className={`px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#040f1a] text-white border-[#040f1a] shadow-md'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-[#00C265] hover:text-[#00C265]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          )}

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="bg-white border border-gray-100 hover:border-[#00C265]/50 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 p-5 sm:p-6 flex flex-col group cursor-pointer"
              >
                {/* Illustration Frame */}
                <div className="w-full aspect-[4/3] bg-slate-50/70 border border-gray-100 relative overflow-hidden flex items-center justify-center p-3">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain object-center p-2 group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>

                {/* Centered Title & Brief */}
                <div className="mt-5 mb-5 text-center flex-1 flex flex-col items-center">
                  <h3 className="text-[#040f1a] font-bold text-[19px] sm:text-[20px] mb-2 group-hover:text-[#00C265] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-gray-500 text-[13.5px] leading-relaxed line-clamp-2 max-w-sm">
                    {product.shortDesc}
                  </p>
                </div>

                {/* Bottom Action Bar: Category Tag + Get Demo + Green Arrow */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto gap-3">
                  <span className="px-3.5 py-1.5 bg-slate-100 text-slate-600 text-[12px] font-semibold tracking-wide">
                    {product.category}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openDemoForProduct(product.title);
                      }}
                      className="px-4 py-2 bg-[#e05822] hover:bg-[#c2410c] text-white text-xs sm:text-[13px] font-bold shadow-sm hover:shadow transition-colors cursor-pointer"
                    >
                      Get Demo
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(product);
                      }}
                      aria-label={`View ${product.title} details`}
                      className="w-9 h-9 bg-[#00C265] group-hover:bg-[#00a355] text-white flex items-center justify-center transition-colors shadow-sm shrink-0 cursor-pointer"
                    >
                      <LuArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {showViewAll && !compactHeader && (
            <div className="mt-10 flex justify-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#040f1a] hover:bg-[#00C265] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-md"
              >
                <span>Explore All Products</span>
                <LuArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Product Details Quick-View Modal */}
      {selectedProduct && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#040f1a]/75 backdrop-blur-sm p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 shadow-2xl relative animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product modal"
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <LuX size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-slate-50 border-b md:border-b-0 md:border-r border-gray-100 p-6 flex flex-col items-center justify-center">
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-[#00C265]/10 text-[#00C265] text-xs font-bold uppercase tracking-wider">
                  <LuMonitorSmartphone size={14} />
                  <span>{selectedProduct.deployment}</span>
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[#00C265] text-xs font-bold uppercase tracking-widest mb-2">
                    <LuSparkles size={13} />
                    <span>{selectedProduct.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#040f1a] mb-3">
                    {selectedProduct.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {selectedProduct.shortDesc}
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#040f1a] mb-3 flex items-center gap-1.5">
                    <LuLayers size={14} className="text-[#00C265]" />
                    Key Modules &amp; Features
                  </h4>
                  <ul className="space-y-2 mb-6">
                    {selectedProduct.highlights.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <span className="w-5 h-5 bg-[#00C265]/15 text-[#00C265] flex items-center justify-center shrink-0 mt-0.5">
                          <LuCheck size={12} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProduct.title;
                      setSelectedProduct(null);
                      openDemoForProduct(title);
                    }}
                    className="flex-1 sm:flex-none px-6 py-3 bg-[#e05822] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    Get Demo <LuArrowRight size={15} />
                  </button>
                  <a
                    href={`https://wa.me/97431175515?text=${encodeURIComponent(
                      `Hello WNCoders, I would like a demo of ${selectedProduct.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-5 py-3 bg-[#040f1a] hover:bg-[#0a1d30] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <FaWhatsapp className="text-[#25D366]" size={16} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Enquiry / Demo Request Modal */}
      <DemoModal
        isOpen={demoModalState.isOpen}
        onClose={() => setDemoModalState((prev) => ({ ...prev, isOpen: false }))}
        title={demoModalState.title}
        subtitle={demoModalState.subtitle}
        defaultMessage={demoModalState.defaultMessage}
      />
    </section>
  );
}
