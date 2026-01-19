import ListHeader from "../components/ListHeader";
import CloseIcon from "../assets/icons/close.svg?react";
import InputBox from "../components/InputBox";
import InputTextarea from "../components/InputTextarea";
import Badge from "../components/Badge";
import InputImage from "../components/InputImage";
import PlusIcon from "../assets/icons/plus.svg?react";
import { useState } from "react";

function AddItemPage() {
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState("");
  const MAX_IMAGES = 1;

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

  //이미지 등록
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (images.length >= MAX_IMAGES) {
      setImageError("*이미지 등록은 최대 1개까지 가능합니다.");
      return;
    }

    setImages([file]);
    setImageError("");
  };

  //이미지 삭제
  const handleRemoveImage = (idx) => {
    const newImages = [...images];
    newImages.splice(idx, 1);
    setImages(newImages);
    setImageError("");
  };

  //아무것도 작성안하고 인풋 포커스아웃 됐을 때
  const handleFocusOut = (fieldName) => {
    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));
  };

  //모든 조건이 충족되면 폼 제출되게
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

  //테그입력 시 밑에 뱃지 추가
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

  //뱃지 닫기 아이콘 누르면 삭제되게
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
        <div className="flex flex-col items-start gap-4">
          <span className="text-2lg-bold">상품 이미지</span>
          <div className="flex gap-6">
            <InputImage onChange={handleImageChange}>
              <div className="flex flex-col items-center gap-3">
                <PlusIcon />
                <span className="text-gray-400 text-lg-regular">
                  이미지 등록
                </span>
              </div>
            </InputImage>
            {images.map((img, idx) => (
              <div
                key={idx}
                className="relative w-35 h-35 md:w-70 md:h-70 rounded-xl overflow-hidden"
              >
                <img
                  src={URL.createObjectURL(img)}
                  alt="상품 이미지"
                  className="w-full h-full object-cover"
                />
                <CloseIcon
                  className="text-gray-400 absolute top-1 right-1 cursor-pointer"
                  onClick={handleRemoveImage}
                />
              </div>
            ))}
          </div>
          {imageError && <span className="text-error mt-2">{imageError}</span>}
        </div>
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
          <span className="text-2lg-bold mb-4">판매 가격</span>
          <InputBox
            placeholder="판매 가격을 입력해주세요"
            inputId="itemPrice"
            className="py-6 px-4"
            value={itemPrice}
            onChange={(e) => setItemPrice(e.target.value)}
            onBlur={() => handleFocusOut("itemPrice")}
            isError={itemPriceError}
          />
          {itemPriceError && (
            <span className="text-error mt-2">
              판매 가격을 숫자로 입력해주세요
            </span>
          )}
        </div>
        <div className="flex flex-col items-start w-full">
          <span className="text-2lg-bold mb-4">태그</span>
          <InputBox
            placeholder="태그를 입력해주세요"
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
            <span className="text-error mt-2">태그을 설정해주세요</span>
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
