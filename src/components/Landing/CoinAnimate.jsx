import btclogo from "../../assets/coinsIcons/bitcoin.svg";
import ethlogo from "../../assets/coinsIcons/ethereum.svg";
import bnb1logo from "../../assets/coinsIcons/bnb1.svg";
import bnb2logo from "../../assets/coinsIcons/bnb2.svg";
import chainlinklogo from "../../assets/coinsIcons/chainlink.svg";
import ftxlogo from "../../assets/coinsIcons/ftx.svg";
import monerologo from "../../assets/coinsIcons/monero.svg";
import thorchainlogo from "../../assets/coinsIcons/thorchain.svg";
import usdtlogo from "../../assets/coinsIcons/USDT.svg";
import tronlogo from "../../assets/coinsIcons/Tron.svg";
import solanalogo from "../../assets/coinsIcons/solana.svg";
import eoslogo from "../../assets/coinsIcons/eos.svg";
import xrplogo from "../../assets/coinsIcons/xrp.svg";
import cosmoslogo from "../../assets/coinsIcons/cosmos.svg";
import huobilogo from "../../assets/coinsIcons/huobi.svg";

function CoinAnimate() {
  return (
    <>
      <div className="flex flex-col gap-[20px]">
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={xrplogo}
          alt="xrp logo"
        />
        <img
          className="border-[2px] rounded-full border-[#1A1A1A]"
          src={bnb1logo}
          alt="bnb logo"
        />
        <img src={ftxlogo} alt="ftx logo" />
      </div>
      <div className="flex flex-col gap-[20px] mt-[30px]  ">
        <img
          className="border-[2px] rounded-full border-[#1A1A1A]"
          src={usdtlogo}
          alt="usdt logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={solanalogo}
          alt="solana logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={chainlinklogo}
          alt="chainlink logo"
        />
      </div>
      <div className="flex flex-col gap-[20px]  ">
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={bnb2logo}
          alt="bnb logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={btclogo}
          alt="btc logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={thorchainlogo}
          alt="thorchain logo"
        />
      </div>
      <div className="flex flex-col gap-[20px] mt-[30px] ">
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={huobilogo}
          alt="huobi logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={cosmoslogo}
          alt="cosmos logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={eoslogo}
          alt="eos logo"
        />
      </div>
      <div className="flex flex-col gap-[20px]  ">
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={ethlogo}
          alt="ethereum logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={tronlogo}
          alt="tron logo"
        />
        <img
          className="border-[1px] rounded-full border-[#1A1A1A]"
          src={monerologo}
          alt="monero logo"
        />
      </div>
    </>
  );
}

export default CoinAnimate;
