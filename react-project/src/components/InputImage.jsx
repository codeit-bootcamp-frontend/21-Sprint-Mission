function InputImage({ children }) {
  return (
    <>
      <input
        type="file"
        accept="image/*"
        id="itemImgUpload"
        className="hidden"
      />
      <label
        htmlFor="itemImgUpload"
        className="
            px-26 py-25
            bg-gray-100
            text-gray-400
            cursor-pointer"
      >
        <span>{children}</span>
      </label>
    </>
  );
}

export default InputImage;
