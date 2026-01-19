function InputBox({
  placeholder,
  inputId,
  onChange,
  showIcon = false,
  Icon,
  className = "",
  onKeyDown,
  value,
  onBlur,
  isError = false,
  ariaLabel,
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
      flex-1
      items-center
      ${
        isError
          ? "ring-1 ring-error"
          : "focus-within:ring-1 focus-within:ring-primary-100"
      }
      ${className}
      `}
    >
      {showIcon && Icon}
      <input
        type="text"
        id={inputId}
        aria-label={ariaLabel}
        placeholder={placeholder}
        className="outline-none bg-transparent w-full"
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
      />
    </label>
  );
}

export default InputBox;
