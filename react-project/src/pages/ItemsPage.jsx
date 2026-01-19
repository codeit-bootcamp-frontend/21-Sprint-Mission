import { useEffect, useState } from "react";
import axios from "axios";
import ListHeader from "../components/ListHeader";
import ItemsList from "../components/ItemsList";
import Pagination from "../components/Pagination";
import ItemsListSkeleton from "../components/ItemsListSkeleton";

const getPageSize = () => {
  const width = window.innerWidth;
  if (width >= 1024) return 10;
  if (width >= 768) return 6;
  return 4;
};

function ItemsPage() {
  const [bestProducts, setBestProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(getPageSize);
  const [isBestLoading, setIsBestLoading] = useState(true);
  const [isAllLoading, setIsAllLoading] = useState(true);

  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  const API_BASE = "https://panda-market-api.vercel.app";

  useEffect(() => {
    const handleResize = () => {
      const newSize = getPageSize();
      setPageSize((prev) => {
        if (prev !== newSize) {
          setCurrentPage(1);
        }
        return newSize;
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 데이터 불러오기
  useEffect(() => {
    setIsAllLoading(true);
    axios
      .get(`${API_BASE}/products`, {
        params: {
          page: 1,
          pageSize: 4,
          orderBy: "favorite",
        },
      })
      .then((res) => setBestProducts(res.data.list))
      .catch((error) => {
        (console.error("오류 발생"), error);
      })
      .finally(() => setIsBestLoading(false));
  }, []);

  useEffect(() => {
    setIsAllLoading(true);
    axios
      .get(`${API_BASE}/products`, {
        params: {
          page: currentPage,
          pageSize,
          orderBy: sort,
          keyword: keyword,
        },
      })
      .then((res) => {
        setAllProducts(res.data.list);
        setTotalCount(res.data.totalCount);
      })
      .catch((error) => {
        (console.error("오류 발생"), error);
      })
      .finally(() => setIsAllLoading(false));
  }, [currentPage, keyword, sort, pageSize]);

  return (
    <div className="max-w-300 mx-auto pt-6">
      {/* 베스트 상품 */}
      <ListHeader listName="베스트 상품" />
      {isBestLoading ? (
        <ItemsListSkeleton cols="bestItems" count={4} className="mb-10" />
      ) : (
        <ItemsList items={bestProducts} className="mb-10" cols={"bestItems"} />
      )}

      {/* 전체 상품 */}
      <ListHeader
        listName="전체 상품"
        ariaLabel="상품 검색"
        showSearch={true}
        showRegister={true}
        showSort={true}
        onSearchChange={(value) => setKeyword(value)}
        btnName="상품 등록하기"
        btnNameMobile="+"
        sort={sort}
        onSortChange={(newSort) => {
          setSort(newSort);
          setCurrentPage(1);
        }}
      />
      {isAllLoading ? (
        <ItemsListSkeleton
          className="mb-11"
          count={pageSize}
          cols={"allItems"}
        />
      ) : (
        <ItemsList items={allProducts} className="mb-11" cols={"allItems"} />
      )}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default ItemsPage;
