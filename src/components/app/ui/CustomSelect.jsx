import { useState } from "react";
import dropdownIcon from "../../../assets/icons/arrowDown.svg"; // make sure this path is correct
// import arrowUp from "../../../assets/icons/arrowup2.svg"; // optional if you want it to change

const getImage = (imageName) => {
  try {
    return new URL(`../../../assets/assetsIcons/${imageName}`, import.meta.url)
      .href;
  } catch {
    return "";
  }
};

function CustomSelect({ options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.ticker === value);

  const handleSelect = (ticker) => {
    onChange(ticker);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="min-w-[120px] border border-[#ebebeb] bg-[#fff] shadow-sm rounded-full px-[15px] py-[8px] flex items-center gap-2 dark:bg-[#333] dark:text-white"
      >
        {selectedOption && (
          <>
            <img
              src={getImage(selectedOption.image)}
              alt={selectedOption.ticker}
              className="w-5 h-5"
            />
            {selectedOption.ticker}
          </>
        )}
        <img
          src={dropdownIcon}
          alt="toggle"
          className={`ml-2 w-3 h-3 transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {isOpen && (
        <ul className="min-w-[120px] absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-md shadow-lg dark:bg-[#333]">
          {options.map((coin) => (
            <li
              key={coin.ticker}
              onClick={() => handleSelect(coin.ticker)}
              className="px-4 py-2 dark:text-[#EBEBEB] hover:bg-gray-100 cursor-pointer flex items-center gap-2 dark:hover:bg-gray-700"
            >
              <img
                src={getImage(coin.image)}
                alt={coin.ticker}
                className="w-5 h-5"
              />
              {coin.ticker}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CustomSelect;
