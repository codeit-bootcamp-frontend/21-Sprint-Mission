import ItemCardSkeleton from "./ItemCardSkeleton";

function ItemsListSkeleton({ count, cols, className = "" }) {
  const gridCols = {
    bestItems: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    allItems: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  };

  return (
    <div
      className={`grid ${gridCols[cols]} gap-6 px-4 md:px-6 lg:px-0 ${className}`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <ItemCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export default ItemsListSkeleton;
