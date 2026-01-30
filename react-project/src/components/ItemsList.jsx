import { Link } from "react-router-dom";
import Heart from "@/assets/icons/heart.svg?react";
import { formatPrice } from "@/utils/formatPrice";
function ItemsList({ items, cols, ...props }) {
  const gridCols = {
    bestItems: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4", // 베스트 상품용
    allItems: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5", // 전체 상품용
  };
  return (
    <div
      {...props}
      className={`grid ${gridCols[cols]} grid-rows-1 gap-6 px-4 md:px-6 lg:px-0 ${props.className || ""}`}
    >
      {items.map((product) => {
        return (
          <Link to={`/items/${product.id}`}>
            <div
              key={product.id}
              className="flex flex-col gap-4 cursor-pointer"
            >
              <img
                src={product.images}
                alt={product.name}
                className="w-full h-full object-cover aspect-square rounded-2xl"
              />
              <div className="flex flex-col items-start gap-1.5">
                <div className="text-md-medium">{product.name}</div>
                <div className="text-lg-bold">
                  {formatPrice(product.price)}원
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="fill-none w-4 h-4" />
                  <div className="text-xs-medium">{product.favoriteCount}</div>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default ItemsList;
