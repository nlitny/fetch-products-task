import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getPageNumbers = () => {
    const pages = [];

    const isMobile = window.innerWidth < 640;
    const maxVisiblePages = isMobile ? 3 : 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (isMobile) {
        if (currentPage === 1) {
          pages.push(1);
          pages.push(2);
          if (totalPages > 2) {
            pages.push("...");
            pages.push(totalPages);
          }
        } else if (currentPage === totalPages) {
          pages.push(1);
          pages.push("...");
          pages.push(totalPages - 1);
          pages.push(totalPages);
        } else {
          pages.push(1);
          if (currentPage > 2) pages.push("...");
          pages.push(currentPage);
          if (currentPage < totalPages - 1) pages.push("...");
          pages.push(totalPages);
        }
      } else {
        if (currentPage <= 3) {
          for (let i = 1; i <= 4; i++) {
            pages.push(i);
          }
          pages.push("...");
          pages.push(totalPages);
        } else if (currentPage >= totalPages - 2) {
          pages.push(1);
          pages.push("...");
          for (let i = totalPages - 3; i <= totalPages; i++) {
            pages.push(i);
          }
        } else {
          pages.push(1);
          pages.push("...");
          for (let i = currentPage - 1; i <= currentPage + 1; i++) {
            pages.push(i);
          }
          pages.push("...");
          pages.push(totalPages);
        }
      }
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2">
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className={`hidden sm:flex p-1.5 sm:p-2 rounded-lg transition-all duration-200 ${
          currentPage === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-gradient-to-r hover:from-[#BBDCE5]/20 hover:to-[#ECEEDF]/20 hover:text-[#CFAB8D] border border-gray-200"
        }`}
        aria-label="صفحه اول"
      >
        <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Previous Page */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`p-1.5 sm:p-2 rounded-lg transition-all duration-200 ${
          currentPage === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-gradient-to-r hover:from-[#BBDCE5]/20 hover:to-[#ECEEDF]/20 hover:text-[#CFAB8D] border border-gray-200"
        }`}
        aria-label="صفحه قبل"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1 sm:gap-2">
        {getPageNumbers().map((page, index) => (
          <React.Fragment key={index}>
            {page === "..." ? (
              <span className="px-1 sm:px-3 py-1 sm:py-2 text-gray-500 text-sm sm:text-base">
                ...
              </span>
            ) : (
              <button
                onClick={() => onPageChange(page as number)}
                className={`min-w-[32px] sm:min-w-[40px] px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg font-medium text-sm sm:text-base transition-all duration-200 ${
                  currentPage === page
                    ? "bg-gradient-to-r from-[#CFAB8D] to-[#D9C4B0] text-white shadow-md transform scale-105"
                    : "bg-white text-gray-700 hover:bg-gradient-to-r hover:from-[#BBDCE5]/20 hover:to-[#ECEEDF]/20 hover:text-[#CFAB8D] border border-gray-200"
                }`}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Next Page */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`p-1.5 sm:p-2 rounded-lg transition-all duration-200 ${
          currentPage === totalPages
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-gradient-to-r hover:from-[#BBDCE5]/20 hover:to-[#ECEEDF]/20 hover:text-[#CFAB8D] border border-gray-200"
        }`}
        aria-label="صفحه بعد"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className={`hidden sm:flex p-1.5 sm:p-2 rounded-lg transition-all duration-200 ${
          currentPage === totalPages
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-gradient-to-r hover:from-[#BBDCE5]/20 hover:to-[#ECEEDF]/20 hover:text-[#CFAB8D] border border-gray-200"
        }`}
        aria-label="صفحه آخر"
      >
        <ChevronsLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );
};

export default Pagination;
