import { useState } from "react";
import TriangleIcon from "../assets/icons/triangle-reverse.svg?react";

function DropDown({ options, currentLabel, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  const DropDownStyle =
    "text-gray-800 rounded-xl text-lg-regular border border-gray-200";

  return (
    <div className="relative">
      <div
        className={`${DropDownStyle} w-32 px-5 py-2 flex items-center justify-between cursor-pointer`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {currentLabel}
        <TriangleIcon />
      </div>

      {/* 드롭 다운 옵션 */}
      {isOpen && (
        <div
          className={`
          ${DropDownStyle}
          overflow-hidden
          absolute mt-2
          bg-gray-10
          w-full flex
          flex-col
          items-center`}
        >
          {options.map((option) => (
            <div
              key={option.value}
              className="
              py-2 border-b
              cursor-pointer
              border-gray-200
              w-full text-center
              ast:border-none
              hover:text-primary-100"
              onClick={() => {
                onSelect(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DropDown;
