"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingCart, Heart, Eye } from "lucide-react";
import { Product } from "@/types/product";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  return (
    <Card
      hover
      className="h-full flex flex-col group transition-all duration-300 hover:shadow-xl border-0 bg-white overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#ECEEDF] to-[#BBDCE5] ">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className={`object-cover transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onLoad={() => setImageLoaded(true)}
        />

        {/* Loading skeleton for image */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#ECEEDF] to-[#BBDCE5] animate-pulse"></div>
        )}

        {/* Overlay actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
            <Link href={`/products/${product.id}`}>
              <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                <Eye className="w-5 h-5 text-gray-700" />
              </button>
            </Link>
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isLiked ? "fill-red-500 text-red-500" : "text-gray-700"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Discount badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
            {Math.round(product.discountPercentage)}% تخفیف
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 hover:text-[#CFAB8D] transition-colors duration-200 mb-2">
              {product.title}
            </h3>
          </Link>

          <p className="text-gray-600 text-sm line-clamp-3 mb-4 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-gray-700 bg-gradient-to-r from-[#BBDCE5] to-[#ECEEDF] px-3 py-1.5 rounded-full font-medium">
              {product.category}
            </span>
            <div className="flex items-center space-x-1 space-x-reverse">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">
                {product.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              {product.discountPercentage > 0 ? (
                <>
                  <span className="text-2xl font-bold text-gray-900">
                    ${Math.round(discountedPrice)}
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ${product.price}
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold text-gray-900">
                  ${product.price}
                </span>
              )}
            </div>
            <span
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                product.stock > 0
                  ? "bg-gradient-to-r from-green-50 to-green-100 text-green-700 border border-green-200"
                  : "bg-gradient-to-r from-red-50 to-red-100 text-red-700 border border-red-200"
              }`}
            >
              {product.stock > 0 ? `موجود (${product.stock})` : "ناموجود"}
            </span>
          </div>

          <div className="flex  gap-2">
            <Button
              variant="primary"
              size="sm"
              icon={ShoppingCart}
              disabled={product.stock === 0}
              className="flex-1 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] hover:from-[#D9C4B0] hover:to-[#CFAB8D] border-0 text-white shadow-md hover:shadow-lg transition-all duration-300"
            >
              افزودن به سبد
            </Button>
            <Link href={`/products/${product.id}`}>
              <Button
                variant="outline"
                size="sm"
                className="border-[#BBDCE5] text-[#CFAB8D] hover:bg-[#BBDCE5] hover:text-white hover:border-[#BBDCE5] transition-all duration-300"
              >
                مشاهده
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
