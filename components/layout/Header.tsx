"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Menu,
  X,
  ShoppingCart,
  Home,
  Package,
  Heart,
  User,
  Sparkles,
} from "lucide-react";
import { usePathname } from "next/navigation";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(
        searchQuery.trim()
      )}`;
    }
  };

  const navigation = [
    { name: "خانه", href: "/", icon: Home },
    { name: "محصولات", href: "/products", icon: Package },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <span className="flex items-center">
                <Sparkles className="w-4 h-4 ml-1" />
                ارسال رایگان برای خرید بالای 500 هزار تومان
              </span>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <button className="hover:text-[#ECEEDF] transition-colors duration-200">
                <Heart className="w-4 h-4" />
              </button>
              <button className="hover:text-[#ECEEDF] transition-colors duration-200">
                <User className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`bg-white/95 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#BBDCE5] to-[#D9C4B0] rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                <div className="relative w-10 h-10 bg-gradient-to-br from-[#CFAB8D] to-[#D9C4B0] rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mr-3">
                <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  فروشگاه آنلاین
                </span>
                <span className="block text-xs text-[#CFAB8D] font-medium">
                  بهترین محصولات
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      relative flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-300
                      ${
                        isActive
                          ? "text-[#CFAB8D] bg-gradient-to-r from-[#BBDCE5]/10 to-[#D9C4B0]/10"
                          : "text-gray-700 hover:text-[#CFAB8D] hover:bg-[#ECEEDF]/50"
                      }
                    `}
                  >
                    <item.icon className="w-4 h-4 ml-2" />
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Search Bar */}
            <div className="hidden md:block flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="relative group">
                <div
                  className={`
                    absolute inset-0 bg-gradient-to-r from-[#BBDCE5]/20 to-[#D9C4B0]/20 rounded-xl blur-xl 
                    transition-all duration-300 ${
                      searchFocused ? "opacity-100" : "opacity-0"
                    }
                  `}
                ></div>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <Search
                      className={`h-5 w-5 transition-colors duration-300 ${
                        searchFocused ? "text-[#CFAB8D]" : "text-gray-400"
                      }`}
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="جستجوی محصولات..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    className="block w-full pr-12 pl-4 py-3 border-2 border-[#ECEEDF] rounded-xl bg-[#ECEEDF]/30 
                             placeholder-gray-500 focus:outline-none focus:border-[#CFAB8D] focus:bg-white
                             transition-all duration-300 text-gray-700"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute inset-y-0 left-0 pl-4 flex items-center"
                    >
                      <X className="h-4 w-4 text-gray-400 hover:text-[#CFAB8D] transition-colors" />
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-3 space-x-reverse">
              <button className="relative p-2 text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200">
                <Heart className="w-6 h-6" />
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] 
                               text-white text-xs rounded-full flex items-center justify-center"
                >
                  0
                </span>
              </button>
              <button className="relative p-2 text-gray-600 hover:text-[#CFAB8D] transition-colors duration-200">
                <ShoppingCart className="w-6 h-6" />
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] 
                               text-white text-xs rounded-full flex items-center justify-center"
                >
                  0
                </span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-gray-600 hover:text-[#CFAB8D] hover:bg-[#ECEEDF]/50 
                         transition-all duration-200"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden transition-all duration-300 ${
            isMenuOpen
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="px-4 py-4 space-y-3 bg-white border-t border-[#ECEEDF]">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    flex items-center px-4 py-3 rounded-lg font-medium transition-all duration-300
                    ${
                      isActive
                        ? "text-[#CFAB8D] bg-gradient-to-r from-[#BBDCE5]/10 to-[#D9C4B0]/10"
                        : "text-gray-700 hover:text-[#CFAB8D] hover:bg-[#ECEEDF]/50"
                    }
                  `}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5 ml-2" />
                  {item.name}
                </Link>
              );
            })}

            {/* Mobile Search */}
            <div className="pt-3 border-t border-[#ECEEDF]">
              <form onSubmit={handleSearch} className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="جستجوی محصولات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pr-12 pl-4 py-3 border-2 border-[#ECEEDF] rounded-xl bg-[#ECEEDF]/30 
                           placeholder-gray-500 focus:outline-none focus:border-[#CFAB8D] focus:bg-white
                           transition-all duration-300"
                />
              </form>
            </div>

            {/* Mobile Action Buttons */}
            <div className="flex items-center justify-around pt-3 border-t border-[#ECEEDF]">
              <button className="flex flex-col items-center space-y-1 text-gray-600 hover:text-[#CFAB8D] transition-colors">
                <Heart className="w-6 h-6" />
                <span className="text-xs">علاقه‌مندی‌ها</span>
              </button>
              <button className="flex flex-col items-center space-y-1 text-gray-600 hover:text-[#CFAB8D] transition-colors">
                <ShoppingCart className="w-6 h-6" />
                <span className="text-xs">سبد خرید</span>
              </button>
              <button className="flex flex-col items-center space-y-1 text-gray-600 hover:text-[#CFAB8D] transition-colors">
                <User className="w-6 h-6" />
                <span className="text-xs">حساب کاربری</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
