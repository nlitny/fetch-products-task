import React from "react";

const ProductDetailSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5F3EF] to-white">
      <main className="flex-1">
        {/* Breadcrumb Skeleton */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-[#E5E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2">
              <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-2 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-2 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
              {/* Images Skeleton */}
              <div className="space-y-6">
                {/* Main Image */}
                <div className="aspect-square relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                </div>

                {/* Thumbnails */}
                <div className="flex gap-3">
                  {[...Array(4)].map((_, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Info Skeleton */}
              <div className="space-y-6">
                {/* Title */}
                <div>
                  <div className="h-8 bg-gray-200 rounded-lg mb-4 animate-pulse" />
                  <div className="h-8 bg-gray-200 rounded-lg w-3/4 animate-pulse" />
                </div>

                {/* Rating, Category, Brand */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="h-8 w-20 bg-gray-200 rounded-full animate-pulse" />
                  <div className="h-8 w-24 bg-gray-200 rounded-full animate-pulse" />
                  <div className="h-8 w-28 bg-gray-200 rounded-full animate-pulse" />
                </div>

                {/* Description */}
                <div className="border-t border-b border-[#E5E0D8] py-6 space-y-3">
                  <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded w-4/5 animate-pulse" />
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4">
                  {[...Array(3)].map((_, index) => (
                    <div
                      key={index}
                      className="h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </div>
                  ))}
                </div>

                {/* Price and Stock */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="h-9 w-32 bg-gray-200 rounded-lg animate-pulse" />
                    <div className="h-5 w-24 bg-gray-200 rounded-lg mt-2 animate-pulse" />
                  </div>
                  <div className="h-10 w-28 bg-gray-200 rounded-full animate-pulse" />
                </div>

                {/* Quantity Selector */}
                <div className="flex items-center gap-4">
                  <div className="h-5 w-12 bg-gray-200 rounded animate-pulse" />
                  <div className="h-12 w-32 bg-gray-200 rounded-xl animate-pulse" />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <div className="flex-1 h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded-xl animate-pulse" />
                  <div className="h-12 w-12 bg-gray-200 rounded-xl animate-pulse" />
                  <div className="h-12 w-12 bg-gray-200 rounded-xl animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Back Button Skeleton */}
          <div className="mt-8">
            <div className="h-10 w-40 bg-gray-200 rounded-xl animate-pulse" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetailSkeleton;
