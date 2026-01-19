import ListHeader from "../components/ListHeader";
import CloseIcon from "../assets/icons/close.svg?react";
import InputBox from "../components/InputBox";
import InputTextarea from "../components/InputTextarea";
import Badge from "../components/Badge";
// import InputImage from "../components/InputImage";
import { useState } from "react";

//         <div className="flex flex-col items-start gap-4">
//           <span className="text-2lg-bold">상품이미지</span>
//           <InputImage>+</InputImage>
//         </div>

function AddItemPage() {
  const [badges, setBadges] = useState([]);
  const [touched, setTouched] = useState({
    itemName: false,
    itemInfo: false,
    itemPrice: false,
    tags: false,
  });
  const [itemName, setItemName] = useState("");
  const [itemInfo, setItemInfo] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [tagInput, setTagInput] = useState("");

  const itemNameError = touched.itemName && itemName.trim() === "";
  const itemInfoError = touched.itemInfo && itemInfo.trim() === "";
  const itemPriceError =
    touched.itemPrice && (itemPrice.trim() === "" || isNaN(Number(itemPrice)));
  const tagError = touched.tags && badges.length === 0;

  const handleFocusOut = (fieldName) => {
    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      itemName: true,
      itemInfo: true,
      itemPrice: true,
      tags: true,
    });

    if (
      itemName.trim() === "" ||
      itemInfo.trim() === "" ||
      itemPrice.trim() === "" ||
      isNaN(Number(itemPrice)) ||
      badges.length === 0
    ) {
      return;
    }
  };
  const handleAddTag = () => {
    const value = tagInput.trim();
    if (!value) return;

    setBadges((prev) => [...prev, tagInput.trim()]);
    setTagInput("");

    setTouched((prev) => ({
      ...prev,
      tags: true,
    }));
  };

  const handleRemoveBadge = (removeIdx) => {
    setBadges((prev) => prev.filter((_, idx) => idx !== removeIdx));
  };

  const isFormValid =
    itemName.trim() &&
    itemInfo.trim() &&
    itemPrice.trim() &&
    !isNaN(Number(itemPrice)) &&
    badges.length > 0;

  return (
    <div className="max-w-300 mx-auto pt-6 mb-17">
      <form
        className="flex flex-col items-stretch gap-8 px-4 md:px-6 lg:px-0"
        onSubmit={handleSubmit}
      >
        <ListHeader
          listName="상품 등록하기"
          showRegister={true}
          btnName="등록"
          btnNameMobile="등록"
          isSubmit
          disabled={!isFormValid}
        />
        <div className="flex flex-col items-start w-full">
          <span className="text-2lg-bold mb-4">상품명</span>
          <InputBox
            placeholder="상품명을 입력해주세요"
            inputId="itemName"
            className="py-6 px-4"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            onBlur={() => handleFocusOut("itemName")}
            isError={itemNameError}
          />
          {itemNameError && (
            <span className="text-error mt-2">상품명을 입력해주세요</span>
          )}
        </div>
        <div className="flex flex-col items-start w-full">
          <span className="text-2lg-bold mb-4">상품 소개</span>
          <InputTextarea
            placeholder="상품 소개를 입력해주세요"
            inputId="itemName"
            className="py-6 px-4 h-57"
            value={itemInfo}
            onChange={(e) => setItemInfo(e.target.value)}
            onBlur={() => handleFocusOut("itemInfo")}
            isError={itemInfoError}
          />
          {itemInfoError && (
            <span className="text-error mt-2">상품 소개를 입력해주세요</span>
          )}
        </div>
        <div className="flex flex-col items-start w-full">
          <span className="text-2lg-bold mb-4">상품 가격</span>
          <InputBox
            placeholder="상품 가격을 입력해주세요"
            inputId="itemPrice"
            className="py-6 px-4"
            value={itemPrice}
            onChange={(e) => setItemPrice(e.target.value)}
            onBlur={() => handleFocusOut("itemPrice")}
            isError={itemPriceError}
          />
          {itemPriceError && (
            <span className="text-error mt-2">
              상품 가격을 숫자로 입력해주세요
            </span>
          )}
        </div>
        <div className="flex flex-col items-start w-full">
          <span className="text-2lg-bold mb-4">테그</span>
          <InputBox
            placeholder="테그를 입력해주세요"
            inputId="itemTags"
            className="py-6 px-4"
            value={tagInput}
            isError={tagError}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                if (e.nativeEvent.isComposing) return;
                handleAddTag();
              }
            }}
            onBlur={() => handleFocusOut("tags")}
          />
          {tagError && (
            <span className="text-error mt-2">테그을 설정해주세요</span>
          )}
          <div className="flex items-center gap-3 mt-4 flex-wrap">
            {badges.map((badge, idx) => (
              <Badge
                key={idx}
                Icon={<CloseIcon className="text-gray-400" />}
                showIcon
                onRemove={() => handleRemoveBadge(idx)}
              >
                {`#${badge}`}
              </Badge>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddItemPage;
