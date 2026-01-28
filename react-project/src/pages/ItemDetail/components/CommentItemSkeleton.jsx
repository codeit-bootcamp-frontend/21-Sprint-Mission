import { Skeleton } from "@/components/ui/skeleton";

function CommentItemSkeleton() {
  return (
    <div className="flex justify-between items-start mt-6 border-b border-secondary-300 pb-3">
      <div className="w-full">
        <Skeleton className="h-4 w-full mb-6" />
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="w-8 h-8 rounded-full" />
            <div className="flex flex-col items-start">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-32 mt-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommentItemSkeleton;
