import SearchInput from "./SearchInput";
import Button from "./Button";
import DropDown from "./DropDown";
import { useNavigate } from "react-router-dom";

function ListHeader({
  listName,
  showSearch,
  showRegister,
  showSort,
  onSearchChange,
  sort,
  onSortChange,
}) {
  const SORT_OPTIONS = [
    { label: "최신순", value: "recent" },
    { label: "좋아요순", value: "favorite" },
  ];
  const navigate = useNavigate();
  const currentLabel = SORT_OPTIONS.find((opt) => opt.value === sort)?.label;
  const handleClick = () => navigate("/additem");

  return (
    <div className="flex items-center justify-between mb-6 px-4 md:px-6">
      <div className="text-xl-bold">{listName}</div>
      <div className="flex items-center gap-3">
        {showSearch && (
          <SearchInput
            onChange={onSearchChange}
            placeholder="검색할 상품을 입력해주세요"
            inputName="searchInput"
          />
        )}
        {showRegister && (
          <Button onClick={handleClick}>
            <span className="hidden md:inline">상품 등록하기</span>
            <span className="md:hidden">상품 등록</span>
          </Button>
        )}
        {showSort && (
          <DropDown
            currentLabel={currentLabel}
            options={SORT_OPTIONS}
            onSelect={onSortChange}
          />
        )}
      </div>
    </div>
  );
}

export default ListHeader;
