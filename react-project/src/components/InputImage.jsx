function InputImage({ onChange, children }) {
  return (
    <>
      <input
        type="file"
        accept="image/*"
        id="itemImgUpload"
        className="hidden"
        onChange={onChange}
      />
      <label
        htmlFor="itemImgUpload"
        className="
            w-35 h-35
            md:w-70 md:h-70
            p-8 md:p-25
            bg-gray-100
            text-gray-400
            rounded-xl
            cursor-pointer"
      >
        <span>{children}</span>
      </label>
    </>
  );
}

export default InputImage;
