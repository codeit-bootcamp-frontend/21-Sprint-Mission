import Button from "@/components/Button";
import InputTextarea from "@/components/InputTextarea";

function InquiryForm({ value, onSubmit, onChange, disabled }) {
  return (
    <div className="mb-6">
      <span className="text-lg-semibold text-gray-800">문의하기</span>
      <form onSubmit={onSubmit}>
        <InputTextarea
          placeholder="개인정보를 공유 및 요청하거나, 명예 훼손, 무단 광고, 불법 정보 유포시 모니터링 후 삭제될 수 있으며 이에 대한 민형사상 책임은 게시자에게 있습니다."
          inputId="inquiry"
          value={value}
          className="py-6 px-4 h-26 mt-2 mb-4"
          onChange={onChange}
        />
        <div className="flex justify-end items-center">
          <Button
            type="submit"
            disabled={disabled}
            className={`${disabled ? "bg-gray-400" : "bg-primary-100"}`}
          >
            <span>등록</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
export default InquiryForm;
