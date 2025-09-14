"use client";
import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import ProductCardSkeleton from "@/components/product/ProductCardSkeleton";
import Pagination from "@/components/ui/Pagination";
import { useProducts } from "@/hooks/useProducts";
import {
  Search,
  Filter,
  Grid3X3,
  Grid2X2,
  X,
  SlidersHorizontal,
} from "lucide-react";

const PRODUCTS_PER_PAGE = 12;

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "compact">("grid");
  const [visibleProducts, setVisibleProducts] = useState<Set<number>>(
    new Set()
  );
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Get search query from URL params
  useEffect(() => {
    const search = searchParams.get("search");
    if (search) {
      setSearchQuery(search);
      setCurrentPage(1);
    }
  }, [searchParams]);

  // Setup intersection observer
  useEffect(() => {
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

  const { data, isLoading, error } = useProducts({
    limit: PRODUCTS_PER_PAGE,
    skip: (currentPage - 1) * PRODUCTS_PER_PAGE,
    search: searchQuery || undefined,
  });

  const totalPages = data ? Math.ceil(data.total / PRODUCTS_PER_PAGE) : 0;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setVisibleProducts(new Set());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    setVisibleProducts(new Set());
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const query = formData.get("search") as string;
    setSearchQuery(query);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
    setVisibleProducts(new Set());
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        {/* Page Header with Hero Design */}
        <div className="relative bg-white overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#CFAB8D] rounded-full opacity-5 blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#BBDCE5] rounded-full opacity-5 blur-3xl -translate-x-1/2 translate-y-1/2"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            {/* Title Section */}
            <div className="text-center mb-8 ">
              <div className="inline-block mb-6">
                <span className="inline-flex items-center justify-center mb-4">
                  <span className="bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white text-xs md:text-sm font-medium px-4 py-1.5 rounded-full shadow-lg">
                    {searchQuery ? "نتایج جستجو" : "فروشگاه آنلاین"}
                  </span>
                </span>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  {searchQuery ? (
                    <>
                      <span className="text-gray-600">نتایج جستجو برای</span>
                      <span className="block mt-2 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] bg-clip-text text-transparent">
                        {`"${searchQuery}"`}
                      </span>
                    </>
                  ) : (
                    <span className="text-gray-600">همه محصولات</span>
                  )}
                </h1>

                {data && (
                  <div className="flex items-center justify-center space-x-3 space-x-reverse">
                    <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#CFAB8D]/40"></div>
                    <p className="text-lg text-gray-600 font-medium">
                      <span className="text-2xl font-bold text-[#CFAB8D]">
                        {data.total}
                      </span>
                      <span className="mr-2">محصول یافت شد</span>
                    </p>
                    <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#CFAB8D]/40"></div>
                  </div>
                )}
              </div>
            </div>

            {/* Search Form */}
            <div className="max-w-2xl mx-auto ">
              <form onSubmit={handleSearch} className="relative group">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-[#CFAB8D] transition-colors group-focus-within:text-[#D9C4B0]" />
                </div>
                <input
                  type="text"
                  name="search"
                  placeholder="جستجوی محصولات..."
                  defaultValue={searchQuery}
                  className="block w-full pr-12 pl-4 py-4 border-2 border-[#CFAB8D]/30 rounded-2xl text-lg bg-white/80 backdrop-blur-sm placeholder-gray-500 
                           focus:outline-none focus:ring-4 focus:ring-[#BBDCE5]/20 focus:border-[#CFAB8D] transition-all duration-300
                           hover:border-[#CFAB8D]/50 shadow-sm hover:shadow-md"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute inset-y-0 left-0 pl-4 flex items-center"
                  >
                    <X className="h-5 w-5 text-gray-400 hover:text-[#CFAB8D] transition-colors" />
                  </button>
                )}
              </form>

              {searchQuery && (
                <div className="mt-4 text-center">
                  <button
                    onClick={clearSearch}
                    className="inline-flex items-center text-sm text-[#CFAB8D] hover:text-[#D9C4B0] transition-colors duration-200 
                             bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#CFAB8D]/30 hover:border-[#CFAB8D]/60"
                  >
                    <X className="w-4 h-4 ml-2" />
                    پاک کردن جستجو
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Filters and View Options Bar */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#D9C4B0]  to-[#CFAB8D]/30 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 space-x-reverse">
                <button
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#BBDCE5]/10 to-[#ECEEDF]/10 
                                 text-gray-700 rounded-lg hover:from-[#BBDCE5]/20 hover:to-[#ECEEDF]/20 transition-all duration-200
                                 border border-[#BBDCE5]/20"
                >
                  <Filter className="w-5 h-5 ml-2" />
                  فیلترها
                </button>
                <button
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#D9C4B0]/10 to-[#CFAB8D]/10 
                                 text-gray-700 rounded-lg hover:from-[#D9C4B0]/20 hover:to-[#CFAB8D]/20 transition-all duration-200
                                 border border-[#CFAB8D]/20"
                >
                  <SlidersHorizontal className="w-5 h-5 ml-2" />
                  مرتب‌سازی
                </button>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === "grid"
                      ? "bg-white text-[#CFAB8D] shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("compact")}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === "compact"
                      ? "bg-white text-[#CFAB8D] shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Grid2X2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isLoading ? (
            <div
              className={`grid ${
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              } gap-6`}
            >
              {Array.from({ length: PRODUCTS_PER_PAGE }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <div className="inline-flex flex-col items-center bg-red-50 border border-red-200 rounded-2xl p-8">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <div className="text-red-600 text-lg mb-4 font-medium">
                  خطا در بارگذاری محصولات
                </div>
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-2 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white rounded-lg 
                           hover:from-[#D9C4B0] hover:to-[#CFAB8D] transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  تلاش مجدد
                </button>
              </div>
            </div>
          ) : data?.products.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex flex-col items-center">
                <div className="w-24 h-24 bg-gradient-to-br from-[#BBDCE5]/20 to-[#D9C4B0]/20 rounded-full flex items-center justify-center mb-6">
                  <Search className="w-12 h-12 text-[#CFAB8D]" />
                </div>
                <div className="text-gray-600 text-xl mb-6 font-medium">
                  {searchQuery ? "محصولی یافت نشد" : "محصولی موجود نیست"}
                </div>
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="px-6 py-3 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white rounded-lg 
                             hover:from-[#D9C4B0] hover:to-[#CFAB8D] transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    مشاهده همه محصولات
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              <div
                className={`grid ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                } gap-6 transition-all duration-300`}
              >
                {data?.products.map((product, index) => (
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

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-16 flex justify-center">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
