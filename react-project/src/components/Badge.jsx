function Badge({ children, Icon, showIcon = false, onRemove }) {
  return (
    <div
      className="
          flex gap-1
          justify-between
          items-center
          rounded-full
          bg-gray-100
          text-lg-regular
          text-gray-800
          px-4 py-1
          "
    >
      <span>{children}</span>
      {showIcon && (
        <span className="text-gray-400 cursor-pointer" onClick={onRemove}>
          {Icon}
        </span>
      )}
    </div>
  );
}

export default Badge;
