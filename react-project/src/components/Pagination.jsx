import LeftIcon from "../assets/icons/arrow-left.svg?react";
import RightIcon from "../assets/icons/arrow-right.svg?react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  const paginationStyle =
    "w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 hover:border-primary-100 p-4 cursor-pointer";
  const pageGroup = Math.floor((currentPage - 1) / 5);

  const startPage = pageGroup * 5 + 1;
  const endPage = Math.min(startPage + 4, totalPages);

  const currentPages = [];
  for (let i = startPage; i <= endPage; i++) {
    currentPages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-1 mb-12">
      <div
        className={`${paginationStyle}`}
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
      >
        <LeftIcon />
      </div>
      {currentPages.map((pageNum) => (
        <div
          key={pageNum}
          className={`${paginationStyle}
          ${pageNum === currentPage ? "bg-primary-100 text-gray-10" : null}`}
          onClick={() => onPageChange(pageNum)}
        >
          {pageNum}
        </div>
      ))}
      <div
        className={`${paginationStyle}`}
        onClick={() =>
          currentPage < totalPages && onPageChange(currentPage + 1)
        }
      >
        <RightIcon />
      </div>
    </div>
  );
}

export default Pagination;
