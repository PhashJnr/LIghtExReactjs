import React, { useState } from "react";
import { useAppUI } from "../../../contexts/AppUIContext";
import Button from "../../app/Button";
import Balance from "../../app/ui/Balance";
import Swap from "../../app/ui/Swap";
import USDT from "../../../assets/coinsIcons/USDT2.svg";
import closeicon from "../../../assets/icons/close-circle.svg";
import bitcoinbank from "../../../assets/imgs/Bitcoinapp.svg";
import searchIcon from "../../../assets/icons/search.svg";
import greenArrowUP from "../../../assets/icons/greenarrowup.svg";
import redArrowDown from "../../../assets/icons/redarrowdown.svg";
import arrowNavBack from "../../../assets/icons/arrowNavBack.svg";
import arrowNavForward from "../../../assets/icons/arrowNavForward.svg";
import AssetsData from "../ui/AssetsData";
import topData from "../data/assets.json";

function Home() {
  const [closeAd, setCloseAd] = useState(true);
  function handleClick() {
    setCloseAd(!closeAd);
  }

  return (
    <div className="flex flex-col xl:flex-row gap-6  md:px-8 pt-4 pb-8 max-w-screen-2xl mx-auto  ">
      <div className="w-full xl:w-3/4">
        <HomeAd closeAd={closeAd} handleClick={handleClick} />

        <div className="mt-6">
          <p className="text-lg font-semibold">Welcome Kodak</p>
          <Balance />
          <div className="flex flex-wrap gap-4 mt-4">
            <Button
              customStyle="min-w-[100px] px-6 py-2 rounded-lg  text-white text-sm"
              text="Deposit"
            />
            <Button
              customStyle="min-w-[100px] px-6 py-2 rounded-lg  text-white text-sm"
              text="Withdraw"
            />
            <Button
              customStyle="min-w-[100px] px-6 py-2 rounded-lg  text-white text-sm"
              text="Swap"
            />
          </div>
        </div>

        <Assets />
      </div>

      <div className="w-full xl:w-1/4">
        <Widget />
      </div>
    </div>
  );
}

function Assets() {
  return (
    <div className="bg-[#fff] dark:bg-[#48484A] rounded-[8px] mt-[30px] px-[16px] py-[20px] shadow-sm ">
      <div>
        <div className="flex justify-between items-center">
          <h1 className="text-[#070707] text-[20px] font-bold ">All Assets</h1>

          <div className="relative">
            <img
              src={searchIcon}
              alt="search icon"
              className="absolute top-[50%] left-[10px] transform -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Search Assets"
              className="bg-[#FFF] text-[#48484A]  w-[100%] pl-[38px] px-[10px] py-[8px] rounded-[100px] border-[1px] border-[#F8F8F8] focus:outline-none shadow-sm"
            />
          </div>
        </div>

        <AssetsData showBalance={false} showPrice={true} showVolume={true} />
      </div>
    </div>
  );
}

function Widget() {
  return (
    <div className="flex flex-col gap-6 w-full xl:w-[350px]">
      <Swap
        viewHistoryOption={false}
        customStyle="rounded-md shadow-sm"
        showQuickAccess={true}
        withPadding={false}
        withMargin={false}
      />
      <TopBuys />
    </div>
  );
}

function TopBuys() {
  const getImage = (imageName) => {
    return new URL(`../../../assets/assetsIcons/${imageName}`, import.meta.url)
      .href;
  };

  return (
    <div className="bg-white dark:bg-[#48484A] rounded-md px-4 py-6 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold">Top Buys</h2>
        <div className="flex items-center gap-2">
          <img src={greenArrowUP} alt="up" />
          <p>Buy</p>
          <div className="flex gap-2 items-center">
            <img src={arrowNavBack} alt="back" />
            <img src={arrowNavForward} alt="forward" />
          </div>
        </div>
      </div>

      {topData
        ?.filter((data) => data.hrsChange > 0)
        .map((data) => (
          <div
            key={data.id}
            className="flex justify-between items-center py-2 last:border-0"
          >
            <div className="flex items-center gap-3">
              <img src={getImage(data.image)} alt={data.name} className="w-8" />
              <div>
                <p className="font-medium dark:text-[#EBEBEB] ">{data.name}</p>
                <p className="text-xs text-gray-500 dark:text-[#F8F8F8] ">
                  {data.ticker}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold dark:text-[#EBEBEB]">{data.volume}</p>
              <div className="flex items-center justify-end gap-1 text-green-600 text-sm">
                <img
                  src={data.hrsChange > 0 ? greenArrowUP : redArrowDown}
                  alt="trend"
                />
                <p className="">{data.hrsChange}%</p>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}

function HomeAd({ handleClick, closeAd }) {
  return (
    <div
      className={`transition-all duration-300 ${
        closeAd ? "block" : "hidden"
      } bg-[#D1FFB1] text-sm px-4 py-4 rounded-xl border border-[#ebebeb] shadow-sm`}
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
        <img src={USDT} alt="usdt logo" className="w-8 md:w-auto" />
        <p className="text-[#1C1C1E] font-semibold text-center md:text-left">
          Ready to grow your crypto? Let’s add funds and seize new chances.
        </p>
        <img src={bitcoinbank} alt="bitcoin bank" className="w-10 md:w-auto" />
        <Button
          text="Deposit Funds"
          customStyle="bg-[#652D90] text-white px-6 py-2 rounded-full"
        />
        <img
          src={closeicon}
          alt="close"
          className="absolute top-2 right-2 w-4 h-4 cursor-pointer"
          onClick={handleClick}
        />
      </div>
    </div>
  );
}

export default Home;
