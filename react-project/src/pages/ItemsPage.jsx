import { useEffect, useState } from "react";
import axios from "axios";
import ListHeader from "../components/ListHeader";
import ItemsList from "../components/ItemsList";
import Pagination from "../components/Pagination";

function ItemsPage() {
  const [bestProducts, setBestProducts] = useState([]);
  const [AllProducts, setAllProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const pageSize = 10;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  // 데이터 불러오기
  useEffect(() => {
    axios
      .get("https://panda-market-api.vercel.app/products", {
        params: {
          page: 1,
          pageSize: 4,
          orderBy: "favorite",
        },
      })
      .then((res) => setBestProducts(res.data.list))
      .catch((error) => {
        (console.error("오류 발생"), error);
      });
  }, []);

  useEffect(() => {
    axios
      .get("https://panda-market-api.vercel.app/products", {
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
      });
  }, [currentPage, keyword, sort]);

  return (
    <div className="max-w-300 mx-auto pt-6">
      {/* 베스트 상품 */}
      <ListHeader listName="베스트 상품" />
      <ItemsList items={bestProducts} className="mb-10" cols={"bestItems"} />

      {/* 전체 상품 */}
      <ListHeader
        listName="전체 상품"
        showSearch={true}
        showRegister={true}
        showSort={true}
        onSearchChange={setKeyword}
        sort={sort}
        onSortChange={(newSort) => {
          setSort(newSort);
          setCurrentPage(1);
        }}
      />
      <ItemsList items={AllProducts} className="mb-11" cols={"allItems"} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default ItemsPage;
