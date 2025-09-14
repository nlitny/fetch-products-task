import Link from "next/link";
import {
  ShoppingCart,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Send,
  Twitter,
  Youtube,
  ArrowLeft,
} from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#BBDCE5] rounded-full opacity-5 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#CFAB8D] rounded-full opacity-5 blur-3xl translate-x-1/2 translate-y-1/2"></div>

      {/* Newsletter Section */}
      <div className="relative border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-gradient-to-r from-[#CFAB8D]/10 to-[#D9C4B0]/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-[#BBDCE5] to-[#D9C4B0] bg-clip-text text-transparent">
                  عضویت در خبرنامه
                </h3>
                <p className="text-gray-300">
                  از جدیدترین محصولات و تخفیف‌های ویژه باخبر شوید
                </p>
              </div>
              <form className="flex gap-3">
                <input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید"
                  className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl 
                           text-white placeholder-gray-400 focus:outline-none focus:border-[#CFAB8D] 
                           transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white rounded-xl 
                           hover:from-[#D9C4B0] hover:to-[#CFAB8D] transition-all duration-300 
                           transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center"
                >
                  <span className="ml-2">عضویت</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#BBDCE5] to-[#D9C4B0] rounded-xl blur-lg opacity-40"></div>
                  <div className="relative w-12 h-12 bg-gradient-to-br from-[#CFAB8D] to-[#D9C4B0] rounded-xl flex items-center justify-center shadow-xl">
                    <ShoppingCart className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="mr-3">
                  <span className="text-2xl font-bold">فروشگاه آنلاین</span>
                  <span className="block text-sm text-[#D9C4B0] font-medium">
                    تجربه خرید متفاوت
                  </span>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-md mb-6">
                ما در فروشگاه آنلاین متعهد به ارائه بهترین محصولات با کیفیت بالا
                و قیمت مناسب هستیم. تجربه خرید آنلاین راحت، امن و سریع را با ما
                تجربه کنید.
              </p>

              {/* Social Media */}
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center 
                           hover:bg-gradient-to-r hover:from-[#CFAB8D] hover:to-[#D9C4B0] transition-all duration-300 
                           transform hover:scale-110 border border-white/20"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center 
                           hover:bg-gradient-to-r hover:from-[#CFAB8D] hover:to-[#D9C4B0] transition-all duration-300 
                           transform hover:scale-110 border border-white/20"
                >
                  <Send className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center 
                           hover:bg-gradient-to-r hover:from-[#CFAB8D] hover:to-[#D9C4B0] transition-all duration-300 
                           transform hover:scale-110 border border-white/20"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center 
                           hover:bg-gradient-to-r hover:from-[#CFAB8D] hover:to-[#D9C4B0] transition-all duration-300 
                           transform hover:scale-110 border border-white/20"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#CFAB8D] to-[#D9C4B0] rounded-full ml-2"></span>
                دسترسی سریع
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/"
                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-200"
                  >
                    <ArrowLeft className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      خانه
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-200"
                  >
                    <ArrowLeft className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      محصولات
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-200"
                  >
                    <ArrowLeft className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      درباره ما
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-200"
                  >
                    <ArrowLeft className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      تماس با ما
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#CFAB8D] to-[#D9C4B0] rounded-full ml-2"></span>
                تماس با ما
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:02112345678"
                    className="group flex items-center text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <div
                      className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center ml-3 
                                  group-hover:bg-gradient-to-r group-hover:from-[#CFAB8D] group-hover:to-[#D9C4B0] transition-all duration-300"
                    >
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="block text-xs text-gray-400">
                        تلفن تماس
                      </span>
                      <span className="block" dir="ltr">
                        021-12345678
                      </span>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@shop.com"
                    className="group flex items-center text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <div
                      className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center ml-3 
                                  group-hover:bg-gradient-to-r group-hover:from-[#CFAB8D] group-hover:to-[#D9C4B0] transition-all duration-300"
                    >
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="block text-xs text-gray-400">ایمیل</span>
                      <span className="block">info@shop.com</span>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="group flex items-center text-gray-300">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center ml-3">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="block text-xs text-gray-400">آدرس</span>
                      <span className="block">تهران، ایران</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-gray-400 text-sm">
                © {currentYear} فروشگاه آنلاین. تمامی حقوق محفوظ است.
              </p>
              <p className="text-gray-400 text-sm mt-2 md:mt-0 flex items-center">
                ساخته شده توسط Nlitny
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
