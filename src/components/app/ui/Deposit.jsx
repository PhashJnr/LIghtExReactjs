import { useAppUI } from "../../../contexts/AppUIContext";
import arrowDown from "../../../assets/icons/arrowDown.svg";
import Button from "../../app/Button";

function Deposit() {
  const { selectedCoin } = useAppUI();

  const getImage = (imageName) => {
    return new URL(`../../../assets/assetsIcons/${imageName}`, import.meta.url)
      .href;
  };

  return (
    <div className="h-[calc(100vh-100px)] flex justify-center items-center ">
      <div className="bg-[#fff] rounded-[8px] w-[600px] p-[20px] ">
        <div>
          <h1 className="font-bold">Deposit Token</h1>

          <div className="mt-[20px]">
            <p>Token</p>

            <div className="flex gap-[10px] items-center p-[12px] bg-[#f8f8f8] rounded-[8px] border border-[#ebebeb] w-full ">
              <img
                className="h-[20px]"
                src={getImage(selectedCoin.image)}
                alt={`${selectedCoin.name} logo`}
              />
              <p>{selectedCoin.name}</p>
            </div>

            <p className="mt-[20px]">Network</p>

            <div className="relative ">
              <select
                id="select network"
                className=" text-[#8e8e93] w-full appearance-none bg-[#f8f8f8] mt-[10px] p-[12px] rounded-[8px] border border-[#ebebeb] focus:outline-none"
              >
                <option value="">Click to select</option>
                {Object.values(selectedCoin.network).map((network, index) => (
                  <option
                    className="cursor-pointer"
                    key={index}
                    value="Option 1"
                  >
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

            <Button
              text="Generate Address"
              customStyle=" w-full mt-[20px] text-[15.63px] tracking-[0.37px] text-[#fff] bg-[#652d90] rounded-[8px] py-[12px] px-[20px] "
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Deposit;
