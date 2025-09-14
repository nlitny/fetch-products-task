"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Shield,
  Truck,
  RefreshCw,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { useProduct } from "@/hooks/useProducts";
import ProductDetailSkeleton from "@/components/product/ProductDetailSkeleton";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = parseInt(params.id as string);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { data: product, isLoading, error } = useProduct(productId);

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5F3EF] to-white">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div className="text-red-600 text-lg mb-4">
              خطا در بارگذاری محصول
            </div>
            <Link href="/products">
              <Button variant="outline" icon={ArrowRight}>
                بازگشت به محصولات
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  const handleQuantityChange = (type: "increase" | "decrease") => {
    if (type === "increase" && quantity < product.stock) {
      setQuantity(quantity + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5F3EF] to-white">
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-[#E5E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center gap-2 text-sm">
              <Link
                href="/"
                className="text-gray-600 hover:text-[#CFAB8D] transition-colors"
              >
                خانه
              </Link>
              <span className="text-gray-400">/</span>
              <Link
                href="/products"
                className="text-gray-600 hover:text-[#CFAB8D] transition-colors"
              >
                محصولات
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-700 font-medium">{product.title}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
              {/* Product Images */}
              <div className="space-y-6">
                <div className="aspect-square relative bg-gradient-to-br from-[#F5F3EF] to-[#ECEEDF]/30 rounded-2xl overflow-hidden group">
                  <Image
                    src={product.images[selectedImage] || product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.discountPercentage > 0 && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      {Math.round(product.discountPercentage)}% تخفیف
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 w-20 h-20 relative rounded-xl overflow-hidden transition-all duration-300 ${
                          selectedImage === index
                            ? "ring-2 ring-[#CFAB8D] shadow-lg scale-105"
                            : "ring-1 ring-gray-200 hover:ring-2 hover:ring-[#BBDCE5]"
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${product.title} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-700 mb-4">
                    {product.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-full">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-base font-semibold text-gray-900">
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <span className="bg-gradient-to-r from-[#BBDCE5]/20 to-[#ECEEDF]/20 text-gray-700 px-4 py-1.5 rounded-full text-sm font-medium">
                      {product.category}
                    </span>

                    <span className="text-sm text-gray-600 font-medium">
                      برند:{" "}
                      <span className="text-[#CFAB8D]">{product.brand}</span>
                    </span>
                  </div>
                </div>

                <div className="border-t border-b border-[#E5E0D8] py-6">
                  <p className="text-gray-700 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-gradient-to-br from-[#BBDCE5]/10 to-[#ECEEDF]/10 rounded-xl">
                    <Shield className="w-6 h-6 mx-auto mb-1 text-[#CFAB8D]" />
                    <span className="text-xs text-gray-700">ضمانت اصالت</span>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-[#BBDCE5]/10 to-[#ECEEDF]/10 rounded-xl">
                    <Truck className="w-6 h-6 mx-auto mb-1 text-[#CFAB8D]" />
                    <span className="text-xs text-gray-700">ارسال رایگان</span>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-[#BBDCE5]/10 to-[#ECEEDF]/10 rounded-xl">
                    <RefreshCw className="w-6 h-6 mx-auto mb-1 text-[#CFAB8D]" />
                    <span className="text-xs text-gray-700">7 روز بازگشت</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Price */}
                  <div className="flex items-end justify-between">
                    <div>
                      {product.discountPercentage > 0 ? (
                        <>
                          <div className="flex items-center gap-3">
                            <span className="text-3xl font-bold bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] bg-clip-text text-transparent">
                              ${Math.round(discountedPrice).toLocaleString()}
                            </span>
                            <span className="text-lg text-gray-400 line-through">
                              ${product.price.toLocaleString()}
                            </span>
                          </div>
                          <span className="text-sm text-green-600 mt-1 block">
                            صرفه‌جویی $
                            {Math.round(
                              product.price - discountedPrice
                            ).toLocaleString()}
                          </span>
                        </>
                      ) : (
                        <span className="text-3xl font-bold text-gray-900">
                          ${product.price.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        product.stock > 0
                          ? "bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border border-green-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {product.stock > 0 ? (
                        <span className="flex items-center gap-1">
                          <Check className="w-4 h-4" />
                          موجود ({product.stock} عدد)
                        </span>
                      ) : (
                        "ناموجود"
                      )}
                    </span>
                  </div>

                  {/* Quantity Selector */}
                  {product.stock > 0 && (
                    <div className="flex items-center gap-4">
                      <span className="text-gray-700 font-medium">تعداد:</span>
                      <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                        <button
                          onClick={() => handleQuantityChange("decrease")}
                          className="p-2 hover:bg-white rounded-lg transition-colors"
                          disabled={quantity === 1}
                        >
                          <Minus className="w-4 h-4 text-gray-600" />
                        </button>
                        <span className="px-4 py-2 font-medium min-w-[50px] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange("increase")}
                          className="p-2 hover:bg-white rounded-lg transition-colors"
                          disabled={quantity === product.stock}
                        >
                          <Plus className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button
                      size="lg"
                      icon={ShoppingCart}
                      disabled={product.stock === 0}
                      className="flex-1 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] hover:from-[#D9C4B0] hover:to-[#CFAB8D] text-white shadow-lg"
                    >
                      افزودن به سبد خرید
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      className={`p-3 border-2 text-gray-500 border-gray-300 ${
                        isWishlisted
                          ? "text-red-500 border-red-200 bg-red-50"
                          : "hover:text-red-500 hover:border-red-200"
                      }`}
                      onClick={() => setIsWishlisted(!isWishlisted)}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isWishlisted ? "fill-current" : ""
                        }`}
                      />
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      className="p-3 border-gray-300 text-gray-500 hover:text-[#CFAB8D] hover:border-[#CFAB8D]"
                    >
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back to Products */}
          <div className="mt-8">
            <Link href="/products">
              <Button
                variant="outline"
                icon={ArrowRight}
                className="hover:bg-gradient-to-r hover:from-[#BBDCE5]/20 hover:to-[#ECEEDF]/20 hover:text-[#CFAB8D] hover:border-[#CFAB8D]"
              >
                بازگشت به محصولات
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
