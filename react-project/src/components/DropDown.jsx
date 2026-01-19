import { useState, useRef, useEffect } from "react";
import TriangleIcon from "../assets/icons/triangle-reverse.svg?react";

function DropDown({ options, currentLabel, onSelect }) {
  const DropDownStyle =
    "text-gray-800 rounded-xl text-lg-regular border border-gray-200";
  const [isOpen, setIsOpen] = useState(false);
  const dropDownRef = useRef(null);

  const handleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isOpen &&
        dropDownRef.current &&
        !dropDownRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative" ref={dropDownRef}>
      <div
        className={`${DropDownStyle} w-32 px-5 py-2 flex items-center justify-between cursor-pointer shrink-0`}
        onClick={handleDropdown}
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
