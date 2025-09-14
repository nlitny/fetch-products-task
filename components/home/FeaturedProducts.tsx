"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/product/ProductCard";
import ProductCardSkeleton from "@/components/product/ProductCardSkeleton";
import Button from "@/components/ui/Button";

const FeaturedProducts: React.FC = () => {
  const { data, isLoading, error } = useProducts({ limit: 8 });
  const [visibleProducts, setVisibleProducts] = useState<Set<number>>(
    new Set()
  );
  const observerRef = useRef<IntersectionObserver | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Create intersection observer for lazy loading
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleProducts((prev) => new Set([...prev, index]));
          }
        });
      },
      {
        root: null,
        rootMargin: "50px",
        threshold: 0.1,
      }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  if (error) {
    return (
      <section className="py-16 bg-gradient-to-b from-[#ECEEDF] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-red-600 font-medium">
                خطا در بارگذاری محصولات
              </p>
              <p className="text-red-500 text-sm mt-2">
                لطفا صفحه را رفرش کنید
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-8 bg-white relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#BBDCE5] rounded-full opacity-10 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D9C4B0] rounded-full opacity-10 blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-16 relative">
          {/* Decorative line */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
            <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-[#CFAB8D]/20 to-transparent"></div>
          </div>

          {/* Title with special design */}
          <div className="relative inline-block mb-2">
            {/* Background accent */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#BBDCE5]/10 via-[#D9C4B0]/10 to-[#BBDCE5]/10 blur-2xl rounded-full animate-pulse"></div>

            {/* Small label */}
            <span className="relative inline-flex items-center justify-center mb-4">
              <span className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#CFAB8D] to-transparent"></span>
              <span className="relative bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white text-xs md:text-sm font-medium px-4 py-1.5 rounded-full shadow-lg">
                پیشنهاد ویژه
              </span>
            </span>
          </div>

          {/* Subtitle with better design */}
          <div className="relative max-w-2xl mx-auto">
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed animate-fade-in-delay">
              <span className="font-medium text-gray-600">انتخابی دقیق</span>
              {" از "}
              <span className="relative inline-block">
                <span className="relative z-10 font-semibold text-[#CFAB8D]">
                  بهترین
                </span>
                <span className="absolute bottom-0 left-0 w-full h-2 bg-[#BBDCE5]/20 -rotate-1"></span>
              </span>
              {" و "}
              <span className="relative inline-block">
                <span className="relative z-10 font-semibold text-[#D9C4B0]">
                  پرطرفدارترین
                </span>
                <span className="absolute bottom-0 left-0 w-full h-2 bg-[#CFAB8D]/20 rotate-1"></span>
              </span>
              {" محصولات فروشگاه"}
            </p>

            {/* Additional decorative elements */}
            <div className="flex items-center justify-center mt-6 space-x-2 space-x-reverse animate-fade-in-delay">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#CFAB8D]/40"></div>
              <div className="w-2 h-2 rounded-full bg-[#CFAB8D]/60"></div>
              <div className="w-2 h-2 rounded-full bg-[#D9C4B0]/60"></div>
              <div className="w-2 h-2 rounded-full bg-[#BBDCE5]/60"></div>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#CFAB8D]/40"></div>
            </div>
          </div>

          {/* Floating decorative shapes */}
          <div className="absolute -top-8 right-1/4 w-20 h-20 opacity-10">
            <div className="w-full h-full bg-[#BBDCE5] rounded-full animate-float-slow"></div>
          </div>
          <div className="absolute -bottom-4 left-1/3 w-16 h-16 opacity-10">
            <div className="w-full h-full bg-[#D9C4B0] rounded-full animate-float-medium"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))
            : data?.products.slice(0, 8).map((product, index) => (
                <div
                  key={product.id}
                  data-index={index}
                  ref={(el) => {
                    if (el && observerRef.current) {
                      observerRef.current.observe(el);
                    }
                  }}
                  className={`transition-all duration-700 ${
                    visibleProducts.has(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <ProductCard product={product} />
                </div>
              ))}
        </div>

        <div className="text-center">
          <Link href="/products">
            <Button
              size="lg"
              icon={ArrowLeft}
              className="bg-[#CFAB8D] hover:bg-[#D9C4B0] text-white transition-all duration-300 transform hover:scale-105"
            >
              مشاهده همه محصولات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
