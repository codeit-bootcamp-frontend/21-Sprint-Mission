import { Skeleton } from "@/components/ui/skeleton";

function ProductSkeleton() {
  return (
    <div className="flex m-auto items-start gap-6 mb-20">
      <Skeleton className="w-122 h-122 rounded-2xl" />
      <div className="flex flex-col w-full">
        <Skeleton className="h-6 w-1/2 mb-4" />
        <Skeleton className="h-8 w-1/3 mb-4" />
        <Skeleton className="h-px w-full bg-gray-200 mb-6" />
        <Skeleton className="h-5 w-24 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-5/6 mb-6" />
        <Skeleton className="h-5 w-24 mb-4" />
        <div className="flex gap-2 mt-4 flex-wrap">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <div className="w-full flex items-center justify-between mt-13">
          <div className="flex items-center gap-4">
            <Skeleton className="w-10 h-10 rounded-full" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
          <Skeleton className="h-8 w-16 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export default ProductSkeleton;
