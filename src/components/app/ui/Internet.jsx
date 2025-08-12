import arrowDown from "../../../assets/icons/arrowDown.svg";
import nairaLogo from "../../../assets/icons/naira.svg";
import Button from "../../app/Button";

function Internet() {
  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Submitted");
  }

  return (
    <div className="bg-[#fff] dark:bg-[#1A1A1A] rounded-[8px] w-[368px]">
      <div className="px-[20px] py-[12px]">
        <h1 className="font-bold text-[#1c1c1e] dark:text-[#F8F8F8]">
          Internet data purchase
        </h1>
        <form onSubmit={handleSubmit} className="mt-[16px]">
          <div className="flex flex-col relative">
            <label
              className="text-[12.5px] text-[#1c1c1e] dark:text-[#F8F8F8] tracking-[0.37px] font-medium"
              htmlFor="meter number"
            >
              Select provider
            </label>

            <select
              id="meter number"
              className="text-[#8e8e93] dark:text-[#D1D1D6] appearance-none bg-[#f8f8f8] dark:bg-[#333333] mt-[10px] p-[12px] rounded-[8px] border border-[#ebebeb] dark:border-[#333333] focus:outline-none"
            >
              <option value="">Click to select</option>
              <option value="Option 1">Option 1</option>
            </select>

            <img
              src={arrowDown}
              alt="drop down arrow"
              className="absolute right-3 top-[56%] transform-translate-y-[56%]"
            />
          </div>

          <div className="flex flex-col mt-[16px] relative">
            <label
              className="text-[12.5px] text-[#1c1c1e] dark:text-[#F8F8F8] tracking-[0.37px] font-medium"
              htmlFor="meter number"
            >
              Enter phone number
            </label>

            <input
              type="number"
              placeholder="Enter number"
              className="bg-[#f8f8f8] dark:bg-[#333333] mt-[10px] p-[12px] rounded-[8px] border border-[#ebebeb] dark:border-[#333333] focus:outline-none focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
          </div>

          <div className="flex flex-col mt-[16px] relative">
            <label
              className="text-[12.5px] text-[#1c1c1e] dark:text-[#F8F8F8] tracking-[0.37px] font-medium"
              htmlFor="meter number"
            >
              Select data bundle
            </label>

            <select
              id="meter number"
              className="text-[#8e8e93] dark:text-[#D1D1D6] appearance-none bg-[#f8f8f8] dark:bg-[#333333] mt-[10px] p-[12px] rounded-[8px] border border-[#ebebeb] dark:border-[#333333] focus:outline-none"
            >
              <option value="">Click to select</option>
              <option value="Option 1">Option 1</option>
            </select>

            <img
              src={arrowDown}
              alt="drop down arrow"
              className="absolute right-3 top-[56%] transform-translate-y-[56%]"
            />
          </div>

          <Button
            onChange={handleSubmit}
            text={`Confirm payment`}
            customStyle={`bg-[#652d90] mt-[20px] text-[#fff] rounded-[100px] w-full p-[12px]`}
          />
        </form>
      </div>
    </div>
  );
}

export default Internet;
