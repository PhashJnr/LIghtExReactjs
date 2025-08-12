import { useState } from "react";
import { useAppUI } from "../../../contexts/AppUIContext";
import coinSwapOptions from "../data/assets.json";
import Button from "../../app/Button";
import swaparrow from "../../../assets/icons/arrowswap.svg";
import swaparrowdark from "../../../assets/icons/arrowswapdark.svg";
import CustomSelect from "./CustomSelect"; // Create this component separately

function Swap({
  viewHistoryOption = true,
  customStyle,
  showQuickAccess,
  withPadding = false,
  withMargin = false,
}) {
  const [swapSource, setSwapSource] = useState(coinSwapOptions[0]);
  const [swapDestination, setSwapDestination] = useState(coinSwapOptions[1]);
  const [swapSourceAmount, setSwapSourceAmount] = useState("");
  const [swapDestinationAmount, setSwapDestinationAmount] = useState("");
  const [selectedPercentage, setSelectedPercentage] = useState(null);

  const { theme } = useAppUI();
  const swapIconTheme = theme === "dark" ? swaparrowdark : swaparrow;

  function handlePercentageClick(percentage) {
    if (!swapSource) return;
    const calculatedAmount = (swapSource.balance * percentage) / 100;
    setSwapSourceAmount(calculatedAmount.toFixed(6));
    setSelectedPercentage(percentage);
  }

  function handleInputChange(e) {
    setSwapSourceAmount(e.target.value);
    setSwapDestinationAmount(e.target.value);
    setSelectedPercentage(null);
  }

  function handleSwapSourceSelect(ticker) {
    const selectedCoin = coinSwapOptions.find((coin) => coin.ticker === ticker);
    if (selectedCoin.ticker === swapDestination.ticker) {
      setSwapDestination(swapSource);
    }
    setSwapSourceAmount("");
    setSwapDestinationAmount("");
    setSelectedPercentage(null);
    setSwapSource(selectedCoin);
  }

  function handleSwapDestinationSelect(ticker) {
    const selectedCoin = coinSwapOptions.find((coin) => coin.ticker === ticker);
    if (selectedCoin.ticker === swapSource.ticker) {
      setSwapSource(swapDestination);
    }
    setSwapDestinationAmount("");
    setSwapSourceAmount("");
    setSelectedPercentage(null);
    setSwapDestination(selectedCoin);
  }

  return (
    <div
      className={`${withPadding ? "px-[20px] pt-[12px] pb-[12px]" : ""} ${
        withMargin ? "mt-9" : ""
      } mt-7 `}
    >
      <div
        className={`px-[20px] py-[23px] m-auto bg-[#fff] rounded-[12px] dark:bg-[#48484A] max-w-[600px] ${customStyle}`}
      >
        <div>
          {showQuickAccess && (
            <p className="text-[#48484a] dark:text-[#F8F8F8] text-[15.63px] font-bold mb-[9px]">
              Quick Access
            </p>
          )}

          {/* Swap Source */}
          <div className="bg-[#F8F8F8] dark:bg-[#1C1C1E] p-[8px] rounded-[8px] relative">
            <p className="dark:text-[#F8F8F8]">You Pay</p>

            <div
              className={`absolute text-[#fff] top-[-45%] translate-x-[55%] bg-red-600 py-[12px] px-[20px] opacity-50 rounded-[8px] ${
                swapSource.balance >= swapSourceAmount ? "hidden" : "block"
              }`}
            >
              <p>Amount Exceeds Balance</p>
            </div>

            <div className="flex justify-between items-center">
              <input
                onChange={handleInputChange}
                value={swapSourceAmount}
                type="number"
                placeholder="0.000"
                className="text-[24px] max-w-[150px] w-auto focus:outline-none dark:bg-[#333333] dark:text-[#F8F8F8] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />

              <CustomSelect
                options={coinSwapOptions}
                value={swapSource.ticker}
                onChange={handleSwapSourceSelect}
              />
            </div>

            <div className="flex justify-between mt-[15px] items-center">
              <p>$0.023</p>
              <p className="text-[#0a84ff] dark:text-[#79C942]">
                Balance: {swapSource.balance}
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-[15px] mt-[20px]">
            {[25, 50, 75, 100].map((percentage) => (
              <Button
                key={percentage}
                onClick={() => handlePercentageClick(percentage)}
                customStyle={`${
                  selectedPercentage === percentage
                    ? "bg-[#652D90] dark:bg-[#79C942] text-white"
                    : "bg-[#EBEBEB]"
                } ml-[10px] rounded-[8px] px-[12px] py-[7px] dark:text-white`}
                text={`${percentage}%`}
              />
            ))}
          </div>

          {/* Swap Arrow */}
          <div className="my-[15px]">
            <img
              className="mx-auto cursor-pointer"
              src={swapIconTheme}
              alt="swap icon"
            />
          </div>

          {/* Swap Destination */}
          <div className="bg-[#F8F8F8] dark:bg-[#1C1C1E] p-[8px] rounded-[8px]">
            <p className="dark:text-[#F8F8F8]">You Receive</p>

            <div className="flex justify-between items-center">
              <input
                value={swapDestinationAmount}
                type="number"
                placeholder="0.000"
                className="text-[24px] max-w-[150px] w-auto focus:outline-none dark:bg-[#333333] dark:text-[#F8F8F8] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />

              <CustomSelect
                options={coinSwapOptions}
                value={swapDestination.ticker}
                onChange={handleSwapDestinationSelect}
              />
            </div>

            <div className="flex justify-between mt-[15px] items-center">
              <p>$0.023</p>
              <p className="text-[#0a84ff] dark:text-[#79C942]">
                Balance: {swapDestination.balance}
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-[20px]">
            <Button
              customStyle="block text-white bg-[#652d90] dark:bg-[#79C942] rounded-[8px] px-[20px] py-[12px] max-w-[326px] w-full"
              text="Swap"
            />
          </div>

          <div className="flex justify-between mt-[10px]">
            <p className="text-[#79C942] dark:text-[#79C942]">
              Transaction fee: $0
            </p>
            {viewHistoryOption && (
              <p className="dark:text-[#F8F8F8]">View Swap History</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Swap;
