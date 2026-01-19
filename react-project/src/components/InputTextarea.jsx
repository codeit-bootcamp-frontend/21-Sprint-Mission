function InputTextarea({
  placeholder,
  inputId,
  onChange,
  className = "",
  value,
  onBlur,
  isError = false,
}) {
  return (
    <label
      htmlFor={inputId}
      className={`
      w-full
      rounded-xl
      text-lg-regular
      bg-gray-100
      placeholder:text-gray-400
      text-gray-800
      flex gap-2
      items-start
      ${
        isError
          ? "ring-1 ring-error"
          : "focus-within:ring-1 focus-within:ring-primary-100"
      } 
      ${className}
      `}
    >
      <textarea
        type="text"
        id={inputId}
        placeholder={placeholder}
        className="outline-none bg-transparent w-full resize-none h-full leading-relaxed
      overflow-y-auto"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      />
    </label>
  );
}

export default InputTextarea;
