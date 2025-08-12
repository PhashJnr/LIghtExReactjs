import { useState } from "react";
import { useAppUI } from "../../../contexts/AppUIContext";
import Button from "../../app/Button";
import warningIcon from "../../../assets/icons/warning.svg";
import arrowDown from "../../../assets/icons/arrowDown.svg";

function WithdrawAddress() {
  const { selectedCoin } = useAppUI();
  const [withdrawalAmount, setWithdrawalAmount] = useState("");
  const [selectedPercentage, setSelectedPercentage] = useState(null);

  const getImage = (imageName) => {
    return new URL(`../../../assets/assetsIcons/${imageName}`, import.meta.url)
      .href;
  };

  function handlePercentageClick(percentage) {
    if (!selectedCoin) return;

    const calculatedAmount = (selectedCoin.balance * percentage) / 100;
    setWithdrawalAmount(calculatedAmount.toFixed(6));
    setSelectedPercentage(percentage);
  }

  function handleInputChange(e) {
    setWithdrawalAmount(e.target.value);
    setSelectedPercentage(null);
  }

  return (
    <div className="self-start">
      <p className="mt-[20px]">Wallet Address</p>

      <div className="flex flex-col mt-[6px] ">
        <div className="relative">
          <input
            className="focus:outline-none border w-full border-[#ebebeb] rounded-[8px] bg-[#f8f8f8] p-[12px]  "
            type="text"
            placeholder="Enter Wallet Address"
          />
        </div>
      </div>

      <div className="mt-[15px]">
        <p>Network</p>

        <div className="relative mt-[6px] ">
          <select
            id="select network"
            className=" text-[#8e8e93] w-full appearance-none bg-[#f8f8f8]  p-[12px] rounded-[8px] border border-[#ebebeb] focus:outline-none"
          >
            <option value="">Click to select</option>
            {Object.values(selectedCoin.network).map((network, index) => (
              <option className="cursor-pointer" key={index} value="Option 1">
                {network}
              </option>
            ))}
          </select>

          <img
            src={arrowDown}
            alt="drop down arrow"
            className="absolute right-3 top-[40%] transform-translate-y-[56%]  "
          />
        </div>
      </div>

      <div>
        <div className="mt-[15px] flex justify-between">
          <p>Amount</p>

          <p className="text-[#652D90]">
            Available Bal: {selectedCoin.balance}
          </p>
        </div>

        <div className="relative  mt-[6px] ">
          <input
            className=" focus:outline-none border w-full border-[#ebebeb] rounded-[8px] bg-[#f8f8f8] p-[12px] focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none "
            type="number"
            placeholder="0.00"
            value={withdrawalAmount}
            onChange={handleInputChange}
          />
          <div className="flex items-center gap-[5px] absolute right-3 top-[25%] transform-translate-y-[56%] ">
            <img
              className="h-[20px]"
              src={getImage(selectedCoin.image)}
              alt={selectedCoin.name}
            />
            <span className="text-[12.5px]">{selectedCoin.ticker}</span>
          </div>
        </div>

        <div className="flex justify-center gap-[15px] mt-[20px] ">
          {[25, 50, 75, 100].map((percentage) => (
            <Button
              onClick={() => handlePercentageClick(percentage)}
              customStyle={`${
                selectedPercentage === percentage
                  ? " bg-[#652D90] text-[#fff]  "
                  : "bg-[#EBEBEB] "
              } ml-[10px] rounded-[8px] px-[12px] py-[7px] `}
              text={`${percentage}%`}
            />
          ))}
        </div>

        <div>
          <div className="flex justify-between mt-[15px] ">
            <p>Memo (optional)</p>
            <p>120 characters</p>
          </div>

          <textarea
            rows="5"
            placeholder="Type in memo..."
            className="border border-[#EBEBEB] bg-[#F8F8F8] w-full rounded-[8px] p-[12px] resize-none focus:outline-none mt-[5px] "
          ></textarea>
        </div>

        <div className="bg-[#FFEDA3] w-full rounded-full p-[10px] mt-[20px] flex items-center gap-[5px] ">
          <img src={warningIcon} alt="warning icon" />
          <p>Minimum withdrawal: 0.0002{selectedCoin.ticker} </p>
        </div>

        <Button
          text="Withdraw"
          customStyle=" bg-[#652D90] text-[#fff] w-full rounded-[8px] px-[20px] py-[12px] mt-[20px] "
        />
      </div>
    </div>
  );
}

export default WithdrawAddress;
