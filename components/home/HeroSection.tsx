"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShoppingBag, Star, Users, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

const HeroSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const stats = [
    {
      icon: ShoppingBag,
      label: "محصولات متنوع",
      value: "1000",
      suffix: "+",
      description: "کالای با کیفیت",
    },
    {
      icon: Users,
      label: "مشتری راضی",
      value: "10",
      suffix: "K+",
      description: "در سراسر کشور",
    },
    {
      icon: Star,
      label: "امتیاز کیفیت",
      value: "4.8",
      suffix: "/5",
      description: "رضایت مشتریان",
    },
  ];

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-gray-900">
      <div className="absolute inset-0">
        <Image
          src="/images/banner.png"
          alt="Hero Banner"
          fill
          priority
          quality={90}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setIsLoaded(true)}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <pattern
            id="pattern"
            x="0"
            y="0"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="20" cy="20" r="1" fill="white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center text-center">
          <div
            className={`mb-6 transition-all duration-700 transform ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/10 backdrop-blur-md text-white border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse ml-2"></span>
              <span>فروشگاه آنلاین برتر سال</span>
            </span>
          </div>

          <h1
            className={`transition-all duration-700 delay-100 transform ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#FFDBB6] mb-2 sm:mb-4">
              تجربه خرید بی‌نظیر
            </span>
          </h1>

          <p
            className={`text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 opacity-90 mb-8 sm:mb-10 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed mt-6 transition-all duration-700 delay-200 transform ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            بهترین محصولات با کیفیت عالی و قیمت مناسب را از ما تهیه کنید.
            <span className="hidden sm:inline">
              {" "}
              تجربه خرید آنلاین راحت، امن و سریع با ضمانت رضایت.
            </span>
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 w-full sm:w-auto transition-all duration-700 delay-300 transform ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            <Link href="/products" className="w-full sm:w-auto">
              <Button
                size="lg"
                icon={ArrowLeft}
                className="w-full bg-[#CFAB8D] sm:w-auto px-6 sm:px-8 lg:px-10 py-3 sm:py-4 text-sm sm:text-base lg:text-lg font-medium shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                مشاهده محصولات
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-6 sm:px-8 lg:px-10 py-3 sm:py-3 text-sm sm:text-base lg:text-lg font-medium border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 backdrop-blur-sm transition-all duration-300"
            >
              درباره ما
            </Button>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 mt-8 sm:mt-12 w-full max-w-4xl transition-all duration-700 delay-400 transform ${
              isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            {stats.map((stat, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#BBDCE520] to-[#CFAB8D20] rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />

                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-[#BBDCE5] to-[#D9C4B0] rounded-2xl flex items-center justify-center mb-3 sm:mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                    </div>

                    <div className="text-center w-full">
                      <div className="flex items-baseline justify-center">
                        <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                          {stat.value}
                        </span>
                        <span className="text-lg sm:text-xl lg:text-2xl text-[#BBDCE5] mr-1">
                          {stat.suffix}
                        </span>
                      </div>
                      <div className="text-sm sm:text-base lg:text-lg text-gray-200 font-medium mt-1">
                        {stat.label}
                      </div>
                      <div className="text-xs sm:text-sm w-full bg-gradient-to-r from-[#BBDCE570] to-[#D9C4B050]  p-3 rounded-lg   mt-1 bg-[#ECEEDF]">
                        {stat.description}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`absolute  left-1/2 transform -translate-x-1/2 transition-all duration-700 delay-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center text-[#CFAB8D] animate-bounce">
            <span className="text-xs sm:text-sm mb-2">اسکرول کنید</span>
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg
          viewBox="0 0 1920 320"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block w-full h-[60px] sm:h-[80px] md:h-[120px] lg:h-[160px] xl:h-[200px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="waveGradient1"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.6" />
            </linearGradient>

            <linearGradient
              id="waveGradient2"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
            </linearGradient>

            <filter
              id="waveShadow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
              <feOffset dx="0" dy="-4" result="offsetblur" />
              <feFlood floodColor="#000000" floodOpacity="0.2" />
              <feComposite in2="offsetblur" operator="in" />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M0,160 C320,240 640,80 960,160 C1280,240 1600,80 1920,160 L1920,320 L0,320 Z"
            fill="url(#waveGradient1)"
          >
            <animate
              attributeName="d"
              values="M0,160 C320,240 640,80 960,160 C1280,240 1600,80 1920,160 L1920,320 L0,320 Z;
                      M0,160 C320,80 640,240 960,160 C1280,80 1600,240 1920,160 L1920,320 L0,320 Z;
                      M0,160 C320,240 640,80 960,160 C1280,240 1600,80 1920,160 L1920,320 L0,320 Z"
              dur="25s"
              repeatCount="indefinite"
            />
          </path>

          <path
            d="M0,120 C480,200 960,40 1440,120 C1680,160 1840,80 1920,120 L1920,320 L0,320 Z"
            fill="url(#waveGradient2)"
          >
            <animate
              attributeName="d"
              values="M0,120 C480,200 960,40 1440,120 C1680,160 1840,80 1920,120 L1920,320 L0,320 Z;
                      M0,120 C480,40 960,200 1440,120 C1680,80 1840,160 1920,120 L1920,320 L0,320 Z;
                      M0,120 C480,200 960,40 1440,120 C1680,160 1840,80 1920,120 L1920,320 L0,320 Z"
              dur="20s"
              repeatCount="indefinite"
            />
          </path>

          <path
            d="M0,80 C320,160 640,0 960,80 C1280,160 1600,0 1920,80 L1920,320 L0,320 Z"
            fill="#ffffff"
            filter="url(#waveShadow)"
          >
            <animate
              attributeName="d"
              values="M0,80 C320,160 640,0 960,80 C1280,160 1600,0 1920,80 L1920,320 L0,320 Z;
                      M0,80 C320,0 640,160 960,80 C1280,0 1600,160 1920,80 L1920,320 L0,320 Z;
                      M0,80 C320,160 640,0 960,80 C1280,160 1600,0 1920,80 L1920,320 L0,320 Z"
              dur="15s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
