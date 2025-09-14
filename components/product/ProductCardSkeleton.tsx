"use client";

import React from "react";

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-pulse">
      {/* Image skeleton */}
      <div className="relative aspect-square bg-gradient-to-br from-[#ECEEDF] to-[#BBDCE5] opacity-30">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-100 to-transparent"></div>
      </div>

      <div className="p-4 space-y-3">
        {/* Title skeleton */}
        <div className="space-y-2">
          <div className="h-5 bg-gradient-to-r from-[#ECEEDF] to-gray-100 rounded-md"></div>
          <div className="h-5 bg-gradient-to-r from-[#ECEEDF] to-gray-100 rounded-md w-3/4"></div>
        </div>

        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-100 rounded"></div>
          <div className="h-3 bg-gray-100 rounded w-5/6"></div>
          <div className="h-3 bg-gray-100 rounded w-4/6"></div>
        </div>

        {/* Category and rating skeleton */}
        <div className="flex items-center justify-between">
          <div className="h-6 w-20 bg-gradient-to-r from-[#D9C4B0] to-[#CFAB8D] opacity-20 rounded-full"></div>
          <div className="h-4 w-12 bg-gray-100 rounded"></div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100"></div>

        {/* Price and stock skeleton */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-6 w-16 bg-gray-200 rounded"></div>
            <div className="h-4 w-12 bg-gray-100 rounded"></div>
          </div>
          <div className="h-6 w-16 bg-gradient-to-r from-[#BBDCE5] to-[#ECEEDF] opacity-30 rounded-full"></div>
        </div>

        {/* Buttons skeleton */}
        <div className="flex space-x-2 space-x-reverse">
          <div className="flex-1 h-10 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] opacity-30 rounded-lg"></div>
          <div className="h-10 w-20 bg-gray-100 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
