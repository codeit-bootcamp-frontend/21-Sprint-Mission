import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatDate } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";
import Button from "@/components/Button";
import InputTextarea from "@/components/InputTextarea";
import Profile from "@/components/Profile";
import Badge from "@/components/Badge";
import BasicProfileImg from "@/assets/profile.png";
import Heart from "@/assets/icons/heart.svg?react";
import KebabIcon from "@/assets/icons/kebab.svg?react";
import ReturnIcon from "@/assets/icons/return.svg?react";

const SORT_OPTIONS = [
  { label: "수정하기", value: "editInquiry" },
  { label: "삭제하기", value: "deleteInquiry" },
];

function ItemDetailPage() {
  const API_BASE = "https://panda-market-api.vercel.app";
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

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(`${API_BASE}/products/${productId}`);
        setProduct(res.data);
        setBadges(res.data.tags);
        setIsFavorite(res.data.isFavorite);
        setFavoriteCount(res.data.favoriteCount);
      } catch (error) {
        console.log("상품 상세 조회 실패", error);
      }
    }
    if (productId) fetchProduct();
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
    async function fetchComments() {
      if (!productId) return;

      try {
        const res = await axios.get(
          `${API_BASE}/products/${productId}/comments`,
          { params: { limit: 10 } },
        );
        setComments(res.data.list);
      } catch (error) {
        console.error("댓글 조회 실패", error);
      }
    }
    fetchComments();
  }, [productId]);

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
      const res = await axios.post(
        `${API_BASE}/articles/${productId}/comments`,
        {
          content: inquiry,
        },
      );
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

  return (
    <div className="max-w-300 mx-auto pt-6 mb-17">
      {/* 상품 상세정보 */}
      {product && (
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
            <span className="text-gray-600 text-lg-semibold mb-4">
              상품 테그
            </span>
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
                onClick={handleToggleFavorite}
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
      )}
      {/* 상품 문의하기 */}
      <div className="mb-6">
        <span className="text-lg-semibold text-gray-800">문의하기</span>
        <form onSubmit={handleSubmit}>
          <InputTextarea
            placeholder="개인정보를 공유 및 요청하거나, 명예 훼손, 무단 광고, 불법 정보 유포시 모니터링 후 삭제될 수 있으며 이에 대한 민형사상 책임은 게시자에게 있습니다."
            inputId="inquiry"
            value={inquiry}
            className="py-6 px-4 h-26 mt-2 mb-4"
            onChange={(e) => setInquiry(e.target.value)}
          />
          <div className="flex justify-end items-center">
            <Button
              type="submit"
              disabled={inquiry.trim() === ""}
              className={`${
                inquiry.trim() === "" ? "bg-gray-400" : "bg-primary-100"
              }`}
            >
              <span>등록</span>
            </Button>
          </div>
        </form>
      </div>
      {/* 질문리스트 */}
      {comments.map((comment) => (
        <div
          key={comment.id}
          className="flex justify-between items-start mt-6 border-b border-secondary-300 pb-3"
        >
          <div className="w-full">
            {editingCommentId === comment.id ? (
              <InputTextarea
                className="py-6 px-4 h-20 mb-4 text-md-regular"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />
            ) : (
              <div className="text-md-regular text-gray-800 mb-6">
                {comment.content}
              </div>
            )}
            <div className="flex justify-between">
              <Profile
                profileImg={comment.writer.image || BasicProfileImg}
                nickname={comment.writer.nickname}
                updatedAt={formatDate(comment.updatedAt)}
              />
              {editingCommentId === comment.id && (
                <div className="flex gap-1 items-center">
                  <span
                    className="text-gray-500 text-lg-semibold cursor-pointer mr-6"
                    onClick={() => {
                      setEditContent("");
                      setEditingCommentId(null);
                    }}
                  >
                    취소
                  </span>

                  <Button
                    type="button"
                    className="bg-primary-100"
                    onClick={() => {
                      alert("수정 권한이 없습니다.");
                    }}
                  >
                    <span>수정 완료</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
          {editingCommentId !== comment.id && (
            <div className="relative">
              <KebabIcon
                className="cursor-pointer text-gray-400 mr-2"
                onClick={(e) => {
                  e.stopPropagation();
                  setKebabOpen((prev) =>
                    prev === comment.id ? null : comment.id,
                  );
                }}
              />
              {kebabOpen === comment.id && (
                <div
                  className={`
                  text-gray-800
                  rounded-xl
                  text-lg-regular
                  border border-gray-200
                  overflow-hidden
                  absolute mt-2
                  bg-gray-10
                  flex w-35
                  flex-col
                  right-2 top-4
                  items-center`}
                >
                  {SORT_OPTIONS.map((option) => (
                    <div
                      key={option.value}
                      className="
                      py-2 border-b
                      cursor-pointer
                      border-gray-200
                      w-full text-center
                      ast:border-none
                      hover:text-primary-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOptionClick(option.value, comment);
                      }}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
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
