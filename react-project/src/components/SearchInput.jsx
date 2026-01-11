import MagnifyIcon from "../assets/icons/magnify.svg?react";

function SearchInput({ placeholder, inputName, onChange }) {
  return (
    <label
      htmlFor={inputName}
      className="
      pl-4 py-2 pr:4
      lg:pr-27
      rounded-xl
      text-lg-regular
      bg-gray-100
      text-gray-400
      flex gap-2
      items-center
      focus-within:ring-2
      focus-within:ring-primary-100
      focus-within:bg-gray-10"
    >
      <MagnifyIcon />
      <input
        type="text"
        name={inputName}
        placeholder={placeholder}
        className="outline-none bg-transparent text-gray-400"
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export default SearchInput;
