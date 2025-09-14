// app/error.tsx
"use client";

import { useEffect } from "react";
import {
  AlertTriangle,
  RefreshCw,
  Home,
  WifiOff,
  ServerCrash,
  Shield,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F3EF] to-white relative overflow-hidden flex items-center justify-center">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-red-200/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D9C4B0]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ECEEDF]/10 rounded-full blur-3xl" />
      </div>

      {/* Floating Error Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 animate-float-slow opacity-20">
          <WifiOff className="w-12 h-12 text-red-400" />
        </div>
        <div className="absolute bottom-40 left-20 animate-float-medium opacity-20">
          <ServerCrash className="w-10 h-10 text-red-400" />
        </div>
        <div className="absolute top-40 left-40 animate-float-fast opacity-20">
          <Shield className="w-8 h-8 text-red-400" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Error Icon Container */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 rounded-full blur-2xl animate-pulse" />
            <div className="relative bg-gradient-to-br from-red-50 to-red-100 rounded-full p-8 shadow-2xl">
              <AlertTriangle className="w-16 h-16 text-red-500" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            خطایی رخ داده است!
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            متأسفانه در پردازش درخواست شما مشکلی پیش آمده است.
          </p>
          <p className="text-sm text-gray-500">
            لطفاً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید.
          </p>
        </div>

        {/* Error Details Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-red-100 mb-8">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">جزئیات خطا</h3>
              <p className="text-sm text-gray-600 mb-3">
                {error.message || "خطای ناشناخته رخ داده است"}
              </p>
              {error.digest && (
                <p className="text-xs text-gray-500 font-mono bg-gray-50 rounded-lg px-3 py-2">
                  Error ID: {error.digest}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          {/* Retry Button */}
          <button
            onClick={reset}
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#D9C4B0] to-[#CFAB8D] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <RefreshCw className="w-5 h-5 relative z-10 group-hover:rotate-180 transition-transform duration-500" />
            <span className="relative z-10">تلاش مجدد</span>
          </button>

          {/* Home Button */}
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-[#E5E0D8] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#BBDCE5]/10 to-[#ECEEDF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Home className="w-5 h-5 relative z-10 text-[#CFAB8D]" />
            <span className="relative z-10">صفحه اصلی</span>
          </Link>
        </div>

        {/* Helpful Tips */}
        <div className="bg-gradient-to-r from-[#BBDCE5]/10 via-[#ECEEDF]/10 to-[#D9C4B0]/10 rounded-2xl p-6 backdrop-blur-sm">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#CFAB8D]" />
            راه‌حل‌های پیشنهادی
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CFAB8D] mt-2 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                صفحه را رفرش کنید (F5 یا Ctrl+R)
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D9C4B0] mt-2 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                اتصال اینترنت خود را بررسی کنید
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#BBDCE5] mt-2 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                کش مرورگر را پاک کنید
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ECEEDF] mt-2 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                چند دقیقه صبر کنید و دوباره تلاش کنید
              </span>
            </li>
          </ul>
        </div>

        {/* Contact Support */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-3">
            اگر مشکل همچنان ادامه دارد
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[#CFAB8D] hover:text-[#D9C4B0] font-medium transition-colors duration-200"
          >
            با پشتیبانی تماس بگیرید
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
            href="/status"
            className="text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200"
          >
            وضعیت سرویس
          </Link>
          <span className="text-gray-300">•</span>
          <Link
            href="/help"
            className="text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200"
          >
            راهنما
          </Link>
        </div>
      </div>
    </div>
  );
}
