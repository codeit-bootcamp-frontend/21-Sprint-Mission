import { useEffect, useState, useRef, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductDetail } from "@/api/product.api";
import { getComments, createComment } from "@/api/comment.api";
import ProductSection from "./components/ProductSection";
import InquiryForm from "./components/InquiryForm";
import CommentItem from "./components/CommentItem";
import CommentItemSkeleton from "./components/CommentItemSkeleton";
import ProductSkeleton from "./components/ProductSkeleton";
import CommentEmptyImg from "@/assets/inquiryEmpty.png";
import ReturnIcon from "@/assets/icons/return.svg?react";

function ItemDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [badges, setBadges] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [comments, setComments] = useState([]);
  const [kebabOpen, setKebabOpen] = useState(null);
  const [inquiry, setInquiry] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [isProductLoading, setIsProductLoading] = useState(true);
  const [isCommentsLoading, setIsCommentsLoading] = useState(true);
  const [cursor, setCursor] = useState(null);
  const [hasNext, setHasNext] = useState(true);
  const observerRef = useRef(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  useEffect(() => {
    if (!productId) return;
    getProductDetail(productId)
      .then((res) => {
        setProduct(res.data);
        setBadges(res.data.tags);
        setIsFavorite(res.data.isFavorite);
        setFavoriteCount(res.data.favoriteCount);
      })
      .catch((error) => {
        console.log("상품 상세 조회 실패", error);
      })
      .finally(() => {
        setIsProductLoading(false);
      });
  }, [productId]);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      setIsFavorite(false);
      setFavoriteCount((prev) => prev - 1);
    } else {
      setIsFavorite(true);
      setFavoriteCount((prev) => prev + 1);
    }
  };

  useEffect(() => {
    const handleClickOutside = () => {
      if (kebabOpen !== null) {
        setKebabOpen(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [kebabOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inquiry.trim() === "") return;

    try {
      const res = await createComment(productId, inquiry);
      setInquiry("");
      setComments((prev) => [res.data, ...prev]);
    } catch (error) {
      console.error("댓글 등록 실패", error);
      alert("로그인을 해주세요.");
    }
  };

  const handleOptionClick = (option, comment) => {
    if (option === "editInquiry") {
      setEditingCommentId(comment.id);
      setEditContent(comment.content);
      setKebabOpen(null);
    }

    if (option === "deleteInquiry") {
      alert("삭제 권한이 없습니다.");
      setKebabOpen(null);
    }
  };

  const fetchInitialComments = useCallback(async () => {
    if (!productId) return;
    setIsCommentsLoading(true);
    try {
      const res = await getComments(productId, 10, null);
      setComments(res.data.list);
      if (res.data.list.length > 0) {
        setCursor(res.data.list[res.data.list.length - 1].id);
      }
    } catch (error) {
      console.log("초기 댓글 조회 실패", error);
    } finally {
      setIsCommentsLoading(false);
    }
  }, [productId]);

  const fetchMoreComments = useCallback(async () => {
    if (!productId || isFetchingMore || !hasNext) return;
    setIsFetchingMore(true);
    try {
      const res = await getComments(productId, 10, cursor);
      const newComments = res.data.list;
      setComments((prev) => [...prev, ...newComments]);
      if (newComments.length > 0) {
        setCursor(newComments[newComments.length - 1].id);
      }
      if (newComments.length < 10) {
        setHasNext(false);
      }
    } catch (error) {
      console.log("댓글 조회 실패", error);
    } finally {
      setIsFetchingMore(false);
    }
  }, [productId, cursor, isFetchingMore, hasNext]);

  useEffect(() => {
    setComments([]);
    setCursor(null);
    setHasNext(true);
    fetchInitialComments();
  }, [productId, fetchInitialComments]);

  const lastTriggerRef = useCallback(
    (node) => {
      if (isCommentsLoading || !hasNext) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fetchMoreComments();
          }
        },
        {
          rootMargin: "200px",
        },
      );
      if (node) observerRef.current.observe(node);
    },
    [isCommentsLoading, hasNext, fetchMoreComments],
  );

  return (
    <div className="max-w-300 mx-auto pt-6 mb-17">
      {isProductLoading ? (
        <ProductSkeleton />
      ) : (
        <ProductSection
          product={product}
          badges={badges}
          isFavorite={isFavorite}
          favoriteCount={favoriteCount}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
      <InquiryForm
        value={inquiry}
        onChange={(e) => setInquiry(e.target.value)}
        onSubmit={handleSubmit}
        disabled={inquiry.trim() === ""}
      />
      {isCommentsLoading && <CommentItemSkeleton />}
      {!isCommentsLoading && comments.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-6">
          <img src={CommentEmptyImg} alt="no inquiry" className="w-70" />
          <span className="text-gray-400 text-lg-regular">
            문의 내용이 없습니다.
          </span>
        </div>
      )}

      {!isCommentsLoading &&
        comments.map((comment, idx) => {
          const isTriggerPoint = idx === comments.length - 3;
          return (
            <div key={comment.id} ref={isTriggerPoint ? lastTriggerRef : null}>
              <CommentItem
                comment={comment}
                isEditing={editingCommentId === comment.id}
                editContent={editContent}
                kebabOpen={kebabOpen === comment.id}
                onChangeEdit={(e) => setEditContent(e.target.value)}
                onCancelEdit={() => {
                  setEditContent("");
                  setEditingCommentId(null);
                }}
                onCompleteEdit={() => alert("수정 권한이 없습니다.")}
                onToggleKebab={(e) => {
                  e.stopPropagation();
                  setKebabOpen((prev) =>
                    prev === comment.id ? null : comment.id,
                  );
                }}
                onSelectOption={(option) => handleOptionClick(option, comment)}
              />
            </div>
          );
        })}
      {isFetchingMore && <CommentItemSkeleton />}
      <Link to="/items" className="flex justify-center mt-16">
        <button
          className="
        bg-primary-100
        text-gray-10
        rounded-full
        px-10 py-2 gap-2
        flex items-center
        cursor-pointer"
        >
          <span>목록으로 돌아가기</span> <ReturnIcon />
        </button>
      </Link>
    </div>
  );
}

export default ItemDetailPage;
