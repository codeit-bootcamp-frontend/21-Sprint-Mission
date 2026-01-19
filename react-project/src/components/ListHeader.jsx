import InputBox from "./InputBox";
import Button from "./Button";
import DropDown from "./DropDown";
import { useNavigate } from "react-router-dom";
import MagnifyIcon from "../assets/icons/magnify.svg?react";

function ListHeader({
  listName,
  showSearch,
  showRegister,
  showSort,
  onSearchChange,
  sort,
  onSortChange,
  btnName,
  btnNameMobile,
  isSubmit = false,
  disabled = false,
}) {
  const SORT_OPTIONS = [
    { label: "최신순", value: "recent" },
    { label: "좋아요순", value: "favorite" },
  ];
  const navigate = useNavigate();
  const currentLabel = SORT_OPTIONS.find((opt) => opt.value === sort)?.label;

  return (
    <div className="flex items-center justify-between mb-6 px-4 md:px-6 lg:px-0">
      <div className="text-xl-bold">{listName}</div>
      <div className="flex items-center gap-3">
        {showSearch && (
          <InputBox
            onChange={onSearchChange}
            placeholder="검색할 상품을 입력해주세요"
            inputId="searchInput"
            showIcon
            Icon={<MagnifyIcon className="text-gray-400" />}
            className="py-2 pl-4 pr-8 md:pr-27"
          />
        )}
        {showRegister && (
          <Button
            type={isSubmit ? "submit" : "button"}
            disabled={disabled}
            onClick={!isSubmit ? () => navigate("/additem") : undefined}
          >
            <span className="hidden md:inline">{btnName}</span>
            <span className="md:hidden">{btnNameMobile}</span>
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
