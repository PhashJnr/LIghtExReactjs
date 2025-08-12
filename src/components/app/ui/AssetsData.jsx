import { useState } from "react";
import { useAppUI } from "../../../contexts/AppUIContext";
import assetData from "../data/assets.json";
import greenArrow from "../../../assets/icons/greenarrowup.svg";
import redarrow from "../../../assets/icons/redarrowdown.svg";

function AssetsData({ showBalance, showPrice, showVolume }) {
  const { showUserBalance, setSelectedCoin } = useAppUI();

  return (
    <div className="w-full overflow-x-auto mt-5">
      <div className="w-full min-w-max">
        {/* Headers */}
        <div className="grid grid-cols-[150px_150px_100px_100px] md:grid-cols-[200px_1fr_1fr_1fr] text-sm font-medium text-[#5A5A5A] dark:text-[#EBEBEB] ">
          <div className="sticky left-0 bg-white dark:bg-[#48484A]  px-4 py-4 z-10">
            Name
          </div>
          {showBalance && <div className="px-4 py-4">Balance</div>}
          <div className="px-4 py-4">24hrs Change</div>
          {showPrice && <div className="px-4 py-4">Price</div>}
          {showVolume && <div className="px-4 py-4">Volume</div>}
        </div>

        {/* Asset Rows */}
        {assetData.map((asset) => (
          <AssetList
            key={asset.id}
            asset={asset}
            showBalance={showBalance}
            showPrice={showPrice}
            showVolume={showVolume}
            showUserBalance={showUserBalance}
            setSelectedCoin={setSelectedCoin}
          />
        ))}
      </div>
    </div>
  );
}

function AssetList({
  asset,
  showBalance,
  showPrice,
  showVolume,
  showUserBalance,
  setSelectedCoin,
}) {
  const getImage = (imageName) => {
    return new URL(`../../../assets/assetsIcons/${imageName}`, import.meta.url)
      .href;
  };

  const isUp = asset.hrsChange > 0;

  return (
    <div
      className="grid grid-cols-[150px_150px_100px_100px] md:grid-cols-[200px_1fr_1fr_1fr] items-center hover:bg-[#FAFAFA] dark:hover:bg-[#48484A] cursor-pointer text-sm text-[#070707]  "
      onClick={() => setSelectedCoin(asset)}
    >
      {/* Coin Name + Ticker */}
      <div className="sticky bg-white dark:bg-[#48484A] left-0 z-10 px-4 py-4 flex items-center gap-3">
        <img src={getImage(asset.image)} alt={asset.name} className="w-6 h-6" />
        <div>
          <div className="font-semibold dark:text-[#F8F8F8] ">{asset.name}</div>
          <div className="text-xs text-[#8E8E93] dark:text-[#EBEBEB] ">
            {asset.ticker}
          </div>
        </div>
      </div>

      {/* Balance */}
      {showBalance && (
        <div className="font-medium dark:text-[#EBEBEB] px-4 py-4 text-sm">
          {showUserBalance ? asset.balance : "****"}
        </div>
      )}

      {/* Price */}
      {showPrice && (
        <div className="text-[#48484A] dark:text-[#EBEBEB] px-4 py-4 ">
          {asset.price}
        </div>
      )}

      {/* 24h Change */}
      <div
        className={`flex items-center gap-1 font-medium px-4 py-4 ${
          isUp ? "text-green-500" : "text-red-500"
        }`}
      >
        <img
          src={isUp ? greenArrow : redarrow}
          alt="change"
          className="w-3 h-3"
        />
        {isUp ? "+" : ""}
        {asset.hrsChange}%
      </div>

      {/* Volume */}
      {showVolume && (
        <div className="text-[#48484A] dark:text-[#EBEBEB] px-4 py-4">
          {asset.volume ? asset.volume : "N/A"}
        </div>
      )}
    </div>
  );
}

export default AssetsData;
