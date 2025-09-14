import React from "react";
import Link from "next/link";
import {
  Home,
  Search,
  ArrowLeft,
  Package,
  Compass,
  AlertCircle,
} from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F3EF] to-white relative overflow-hidden flex items-center justify-center">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#BBDCE5]/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D9C4B0]/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ECEEDF]/20 rounded-full blur-3xl" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 animate-float-slow">
          <Package className="w-12 h-12 text-[#CFAB8D]/20" />
        </div>
        <div className="absolute bottom-40 left-20 animate-float-medium">
          <Search className="w-10 h-10 text-[#D9C4B0]/20" />
        </div>
        <div className="absolute top-40 left-40 animate-float-fast">
          <Compass className="w-8 h-8 text-[#BBDCE5]/20" />
        </div>
        <div className="absolute bottom-20 right-40 animate-float-slow">
          <AlertCircle className="w-14 h-14 text-[#ECEEDF]/20" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* 404 Number */}
        <div className="relative mb-8">
          <h1 className="text-[180px] sm:text-[220px] lg:text-[280px] font-black leading-none select-none">
            <span className="bg-gradient-to-r from-[#CFAB8D] via-[#D9C4B0] to-[#BBDCE5] bg-clip-text text-transparent opacity-20">
              404
            </span>
          </h1>

          {/* Overlaying Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl px-8 py-6 shadow-2xl border border-[#E5E0D8]">
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                صفحه پیدا نشد!
              </p>
              <p className="text-gray-600">
                متاسفانه صفحه‌ای که دنبالش هستید وجود ندارد
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-6 mb-12">
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            ممکن است آدرس را اشتباه وارد کرده باشید یا این صفحه منتقل شده باشد.
            <br />
            می‌توانید به صفحه اصلی برگردید یا از دکمه‌های زیر استفاده کنید.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Home Button */}
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#D9C4B0] to-[#CFAB8D] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Home className="w-5 h-5 relative z-10" />
            <span className="relative z-10">بازگشت به صفحه اصلی</span>
          </Link>

          {/* Products Button */}
          <Link
            href="/products"
            className="group relative inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-[#E5E0D8] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#BBDCE5]/10 to-[#ECEEDF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Package className="w-5 h-5 relative z-10 text-[#CFAB8D]" />
            <span className="relative z-10">مشاهده محصولات</span>
          </Link>
        </div>

        {/* Search Suggestion */}
        <div className="mt-16 bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-[#E5E0D8]">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-center gap-2">
            <Search className="w-5 h-5 text-[#CFAB8D]" />
            جستجو در سایت
          </h3>
          <p className="text-gray-600 mb-6">
            می‌توانید محصول مورد نظر خود را جستجو کنید
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[#CFAB8D] hover:text-[#D9C4B0] font-medium transition-colors duration-200"
          >
            رفتن به صفحه جستجو
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
          <Link
            href="/"
            className="text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200"
          >
            صفحه اصلی
          </Link>
          <span className="text-gray-300">•</span>
          <Link
            href="/products"
            className="text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200"
          >
            محصولات
          </Link>
          <span className="text-gray-300">•</span>
          <Link
            href="/about"
            className="text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200"
          >
            درباره ما
          </Link>
          <span className="text-gray-300">•</span>
          <Link
            href="/contact"
            className="text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200"
          >
            تماس با ما
          </Link>
        </div>
      </div>
    </div>
  );
}
