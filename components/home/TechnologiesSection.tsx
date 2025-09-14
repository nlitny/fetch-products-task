import React from "react";
import {
  Code2,
  Palette,
  FileCode2,
  Network,
  Database,
  Layers,
  Sparkles,
  Zap,
  Globe,
  Layout,
  Search,
  Package,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

interface Technology {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgGradient: string;
  features: string[];
}

interface ProjectFeature {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  url: string;
}

const technologies: Technology[] = [
  {
    id: "nextjs",
    name: "Next.js 14",
    description: "فریمورک قدرتمند React با App Router",
    icon: Layers,
    color: "#000000",
    bgGradient: "from-gray-900 to-gray-700",
    features: [
      "Server Components",
      "App Router",
      "Metadata API",
      "Image Optimization",
    ],
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Type Safety و بهبود Developer Experience",
    icon: FileCode2,
    color: "#3178C6",
    bgGradient: "from-blue-600 to-blue-500",
    features: [
      "Type Safety",
      "IntelliSense",
      "Error Prevention",
      "Better Refactoring",
    ],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    description: "Utility-First CSS Framework",
    icon: Palette,
    color: "#06B6D4",
    bgGradient: "from-cyan-500 to-teal-500",
    features: [
      "Responsive Design",
      "Custom Animations",
      "JIT Compiler",
      "Design System",
    ],
  },
  {
    id: "reactquery",
    name: "React Query",
    description: "مدیریت حرفه‌ای Server State",
    icon: Database,
    color: "#FF4154",
    bgGradient: "from-red-500 to-pink-500",
    features: [
      "Data Caching",
      "Auto Refetching",
      "Optimistic Updates",
      "Infinite Queries",
    ],
  },
  {
    id: "axios",
    name: "Axios",
    description: "HTTP Client پیشرفته",
    icon: Network,
    color: "#5A29E4",
    bgGradient: "from-purple-600 to-indigo-600",
    features: [
      "Request Interceptors",
      "Error Handling",
      "Request Cancellation",
      "TypeScript Support",
    ],
  },
];

const projectFeatures: ProjectFeature[] = [
  {
    icon: Layout,
    title: "Landing Page",
    description: "صفحه اصلی با نمایش محصولات ویژه",
    color: "from-[#BBDCE5] to-[#ECEEDF]",
    url: "/",
  },
  {
    icon: Search,
    title: "Products Page",
    description: "لیست محصولات با قابلیت جستجو و صفحه‌بندی",
    color: "from-[#ECEEDF] to-[#D9C4B0]",
    url: "/products",
  },
  {
    icon: Package,
    title: "Product Detail",
    description: "نمایش جزئیات کامل هر محصول",
    color: "from-[#D9C4B0] to-[#CFAB8D]",
    url: "/products/1",
  },
];

const TechnologiesSection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white via-[#F5F3EF] to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#BBDCE5]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D9C4B0]/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#CFAB8D]/20 to-[#D9C4B0]/20 px-6 py-3 rounded-full mb-6">
            <Code2 className="w-5 h-5 text-[#CFAB8D]" />
            <span className="text-sm font-semibold text-gray-700">
              Tech Stack
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] bg-clip-text text-transparent">
              تکنولوژی‌های
            </span>
            <span className="text-gray-900"> استفاده شده</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            این پروژه با استفاده از جدیدترین و قدرتمندترین ابزارهای توسعه وب
            ساخته شده است
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={tech.id}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Card Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon Container */}
              <div
                className={`relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${tech.bgGradient} mb-4 group-hover:scale-110 transition-transform duration-500`}
              >
                <tech.icon className="w-8 h-8 text-white" />
                <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#CFAB8D] group-hover:to-[#D9C4B0] group-hover:bg-clip-text transition-all duration-300">
                {tech.name}
              </h3>

              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {tech.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {tech.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-sm text-gray-500 group-hover:text-gray-700 transition-colors"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0]" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#BBDCE5]/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Project Details Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#BBDCE5]/20 to-[#D9C4B0]/20 px-6 py-3 rounded-full mb-6">
              <Globe className="w-5 h-5 text-[#CFAB8D]" />
              <span className="text-sm font-semibold text-gray-700">
                Project Details
              </span>
            </div>

            <h3 className="text-3xl lg:text-4xl font-bold mb-6">
              <span className="text-gray-900">جزئیات </span>
              <span className="bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] bg-clip-text text-transparent">
                پروژه
              </span>
            </h3>
          </div>

          {/* Data Source Card */}
          <div className="bg-gradient-to-r from-[#BBDCE5]/10 via-[#ECEEDF]/10 to-[#D9C4B0]/10 rounded-3xl p-8 backdrop-blur-sm mb-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] flex items-center justify-center flex-shrink-0">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">منبع داده</h4>
                  <p className="text-gray-600">
                    دریافت اطلاعات محصولات از DummyJSON API
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-xl px-4 py-2">
                <code className="text-sm text-green-400 font-mono">
                  https://dummyjson.com/products
                </code>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-gray-900 mb-1">200+</p>
                <p className="text-sm text-gray-600">محصول</p>
              </div>
              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-gray-900 mb-1">20+</p>
                <p className="text-sm text-gray-600">صفحه</p>
              </div>
              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-gray-900 mb-1">10+</p>
                <p className="text-sm text-gray-600">محصول در هر صفحه</p>
              </div>
            </div>
          </div>

          {/* Project Pages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectFeatures.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                <Link href={feature.url}>
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-500`}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>

                  <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#CFAB8D] group-hover:to-[#D9C4B0] group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h4>

                  <p className="text-gray-600 mb-4">{feature.description}</p>

                  <div className="flex items-center gap-2 text-sm text-[#CFAB8D] group-hover:gap-3 transition-all duration-300">
                    <ChevronRight className="w-4 h-4" />
                    <span>مشاهده</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-gradient-to-r from-[#BBDCE5]/10 via-[#ECEEDF]/10 to-[#D9C4B0]/10 rounded-3xl p-8 backdrop-blur-sm">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">معماری مدرن</h4>
                <p className="text-sm text-gray-600">بهترین روش‌های توسعه وب</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#D9C4B0] to-[#CFAB8D] flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">عملکرد بالا</h4>
                <p className="text-sm text-gray-600">
                  بهینه‌سازی شده برای سرعت
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Code Preview */}
        <div className="mt-12 bg-gray-900 rounded-2xl p-6 overflow-hidden">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>

          <pre className="text-sm text-gray-300 overflow-x-auto">
            <code>{`// پیکربندی پروژه
{
  "framework": "Next.js 15 (App Router)  (react 19+)",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "dataFetching": "React Query + Axios",
  "api": {
    "endpoint": "https://dummyjson.com/products",
    "pagination": {
      "pages": 10,
      "limit": 10,
      "totalProducts": 200
    }
  },
  "pages": [
    {
      "name": "Landing Page",
      "path": "/",
      "features": ["Featured Products", "Lazy Loading"]
    },
    {
      "name": "Products Page", 
      "path": "/products",
      "features": ["Search", "Pagination", "Filters", "Sort"]
    },
    {
      "name": "Product Detail",
      "path": "/products/[id]",
      "features": ["Image Gallery", "Product Info", "Related Products"]
    }
  ]
}`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
