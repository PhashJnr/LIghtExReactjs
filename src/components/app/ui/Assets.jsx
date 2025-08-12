import { useAppUI } from "../../../contexts/AppUIContext";
import AssetsData from "../../app/ui/AssetsData";
import Balance from "../../app/ui/Balance";
import searchIcon from "../../../assets/icons/search.svg";
import Button from "../../app/Button";
import transactionHistory from "../../../assets/icons/transactionHistory.svg";
import { NavLink } from "react-router-dom";

function Assets() {
  const { selectedCoin } = useAppUI();
  const getImage = (imageName) => {
    return new URL(`../../../assets/assetsIcons/${imageName}`, import.meta.url)
      .href;
  };

  return (
    <div className="flex flex-col lg:flex-row flex-wrap gap-[30px] pt-3 pb-3 mx-auto mt-[30px] px-4">
      {/* Left side */}
      <div className="w-full lg:max-w-[660px]">
        <Balance />

        <div className="mt-[20px] bg-white dark:bg-[#48484A] rounded-[8px] px-[16px] py-[20px] shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="font-bold text-[#1C1C1E] dark:text-white">
              My Assets
            </h1>

            <div className="flex items-center gap-[20px] w-full md:w-auto">
              <p className="text-[#1C1C1E] dark:text-white">All</p>
              <div className="relative w-full md:w-auto">
                <img
                  src={searchIcon}
                  alt="search icon"
                  className="absolute top-1/2 left-[10px] transform -translate-y-1/2"
                />
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-white dark:bg-[#2c2c2e] text-[#48484A] dark:text-white w-full pl-[38px] pr-[10px] py-[8px] rounded-[100px] border border-[#F8F8F8] dark:border-[#48484A] shadow-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          <AssetsData showPrice={false} showVolume={false} showBalance={true} />
        </div>
      </div>

      {/* Right side */}
      <div className="w-full lg:max-w-[380px] bg-white dark:bg-[#48484A] rounded-[8px] shadow-sm">
        <div className="bg-[#ebebeb] dark:bg-[#48484A] px-[20px] py-[40px] rounded-t-[8px]">
          <img
            className="m-auto w-[64px] h-[64px]"
            src={getImage(selectedCoin?.image)}
            alt="asset"
          />
          <div className="text-center mt-[10px] tracking-[0.37px]">
            <h1 className="uppercase text-[20px] font-bold text-[#1C1C1E] dark:text-white">
              {selectedCoin.name}
            </h1>
            <p className="text-[15.63px] font-light text-[#1a1a1a] dark:text-[#c0c0c0]">
              {selectedCoin.ticker}
            </p>
          </div>
        </div>

        <div className="p-[16px]">
          <div className="flex justify-between bg-[#f8f8f8] dark:bg-[#2c2c2e] py-[8px] px-[12px] rounded-[12px] tracking-[0.37px]">
            <p className="flex flex-col text-[15.63px] text-[#070707] dark:text-white font-medium">
              Available balance
              <span className="text-[12.5px]">
                {selectedCoin.balance} {selectedCoin.ticker}
              </span>
            </p>

            <NavLink to="/app/deposit">
              <Button
                text="Deposit"
                customStyle="text-white bg-[#652d90] px-[20px] py-[8px] rounded-[8px] cursor-pointer"
              />
            </NavLink>
          </div>

          <div className="px-[8px] py-[12px] bg-[#f8f8f8] dark:bg-[#2c2c2e] mt-[15px] rounded-[8px]">
            <div className="flex justify-between items-center">
              <p className="text-[#070707] dark:text-white tracking-[0.37px]">
                Transaction History
              </p>
              <div className="text-[#0a84ff]">All</div>
            </div>

            <div className="my-[40px]">
              <img
                className="m-auto"
                src={transactionHistory}
                alt="transaction history"
              />
              <p className="text-[#8e8e93] dark:text-[#aaa] text-center mt-[10px] tracking-[0.37px] text-[15.63px]">
                Transaction History
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-[20px]">
            <NavLink to="/app/swap" className="flex-1">
              <Button
                text="Swap"
                customStyle="bg-[#652d90] w-full rounded-[8px] py-[12px] px-[20px] text-white"
              />
            </NavLink>
            <NavLink to="/app/withdraw" className="flex-1">
              <Button
                text="Withdraw"
                customStyle="text-[#652d90] w-full rounded-[8px] py-[12px] px-[20px] border border-[#652d90]"
              />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Assets;
