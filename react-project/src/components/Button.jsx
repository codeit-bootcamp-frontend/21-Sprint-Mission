function Button({ children, onClick }) {
  return (
    <button
      className="
      cursor-pointer
      text-lg-semibold
      text-gray-10
      bg-primary-100
      py-2 px-6
      rounded-lg"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
