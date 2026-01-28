import Button from "@/components/Button";
import InputTextarea from "@/components/InputTextarea";
import Profile from "@/components/Profile";
import BasicProfileImg from "@/assets/profile.png";
import KebabIcon from "@/assets/icons/kebab.svg?react";
import { formatDate } from "@/utils/formatDate";

const SORT_OPTIONS = [
  { label: "수정하기", value: "editInquiry" },
  { label: "삭제하기", value: "deleteInquiry" },
];

function CommentItem({
  comment,
  isEditing,
  editContent,
  onChangeEdit,
  onCancelEdit,
  onCompleteEdit,
  kebabOpen,
  onToggleKebab,
  onSelectOption,
}) {
  return (
    <div className="flex justify-between items-start mt-6 border-b border-secondary-300 pb-3">
      <div className="w-full">
        {isEditing ? (
          <InputTextarea
            className="py-6 px-4 h-20 mb-4 text-md-regular"
            value={editContent}
            onChange={onChangeEdit}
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
          {isEditing && (
            <div className="flex gap-1 items-center">
              <span
                className="text-gray-500 text-lg-semibold cursor-pointer mr-6"
                onClick={onCancelEdit}
              >
                취소
              </span>

              <Button
                type="button"
                className="bg-primary-100"
                onClick={onCompleteEdit}
              >
                <span>수정 완료</span>
              </Button>
            </div>
          )}
        </div>
      </div>
      {!isEditing && (
        <div className="relative">
          <KebabIcon
            className="cursor-pointer text-gray-400 mr-2"
            onClick={onToggleKebab}
          />
          {kebabOpen && (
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
                  onClick={() => onSelectOption(option.value)}
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
export default CommentItem;
