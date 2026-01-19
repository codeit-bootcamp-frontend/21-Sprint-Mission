function Button({ children, onClick, type = "button", disabled = false }) {
  return (
    <button
      type={type}
      className={`
      shrink-0
      cursor-pointer
      text-lg-semibold
      text-gray-10
      py-2 md:px-6 px-4
      rounded-lg
      leading-none
      ${disabled ? "bg-gray-400" : "bg-primary-100"}
      `}
      onClick={!disabled ? onClick : undefined}
    >
      {children}
    </button>
  );
}

export default Button;
