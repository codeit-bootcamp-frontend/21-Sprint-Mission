import Badge from "@/components/Badge";
import Heart from "@/assets/icons/heart.svg?react";
import BasicProfileImg from "@/assets/profile.png";
import { formatDate } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";

function ProductSection({
  product,
  badges,
  isFavorite,
  favoriteCount,
  onToggleFavorite,
}) {
  if (!product) return null;

  return (
    <div className="flex m-auto items-start gap-6 mb-20">
      <img
        src={product.images}
        alt={product.name}
        className="w-122 h-122 rounded-2xl object-cover"
      />
      <div className="flex flex-col w-full ">
        <span className="text-gray-800 text-2xl-semibold mb-4">
          {product.name}
        </span>
        <span className="text-gray-800 text-3xl-semibold mb-4">
          {formatPrice(product.price)}
        </span>
        <hr className="bg-gray-200" />
        <span className="text-gray-600 text-lg-semibold mt-6 mb-4">
          상품 소개
        </span>
        <span className="text-gray-600 text-lg-regular mb-6">
          {product.description}
        </span>
        <span className="text-gray-600 text-lg-semibold mb-4">상품 테그</span>
        <div className="flex items-center gap-3 mt-4 flex-wrap">
          {badges.map((badge, idx) => (
            <Badge key={idx} showIcon={false}>
              {`#${badge}`}
            </Badge>
          ))}
        </div>

        <div className="w-full flex items-center justify-between mt-13">
          <div className="flex items-center gap-4">
            <img
              src={product.profileImg || BasicProfileImg}
              alt="프로필이미지"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex flex-col">
              <span className="text-md-medium text-gray-600 mb-1">
                {product.ownerNickname}
              </span>
              <span className="text-md-regular text-gray-400">
                {formatDate(product.createdAt)}
              </span>
            </div>
          </div>
          <div
            className="flex items-center px-3 py-1 cursor-pointer border border-gray-200 rounded-2xl gap-2"
            onClick={onToggleFavorite}
          >
            <Heart
              className={`w-6 h-6 ${
                isFavorite
                  ? "fill-error stroke-null"
                  : "fill-none stroke-current"
              }`}
            />
            <span className="text-gray-500 text-lg-medium">
              {favoriteCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductSection;
