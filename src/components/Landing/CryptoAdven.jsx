import Button from "../Landing/Button";
import easytransaction from "../../assets/imgs/easytransaction.svg";
import twofactor from "../../assets/imgs/2factorsec.svg";
import lowswapfees from "../../assets/imgs/extremelylow.svg";
import virtualcards from "../../assets/imgs/virtualcards.svg";
import crystalImg from "../../assets/imgs/crystal.svg";

function CryptoAdven() {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-28 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Hero Section */}
        <div className="relative z-0 col-span-1 md:col-span-2 bg-gradient-to-r from-[#1D0D2A] to-[#652D90] rounded-2xl px-6 py-8">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold">
            Embark on Your Crypto <br /> Adventure.
          </h2>
          <Button
            text="Get Started"
            customStyle="bg-[#79C942] rounded-full px-6 py-3 mt-6 text-white font-medium"
          />
          <img
            src={crystalImg}
            alt="crystal"
            className="absolute -top-5 right-10 w-20 sm:w-28"
          />
        </div>

        {/* Easy Transaction */}
        <div className="bg-gradient-to-r from-[#1D0D2A] to-[#652D90] rounded-2xl p-6">
          <img src={easytransaction} alt="easy transaction" className="mb-4" />
          <h2 className="text-white text-lg font-semibold">Easy Transaction</h2>
          <p className="text-white text-sm mt-2">
            Seamlessly complete transactions with just a few clicks, ensuring
            convenience and efficiency in managing your digital assets.
          </p>
        </div>

        {/* 2FA Security */}
        <div className="bg-gradient-to-r from-[#652D90] to-[#FF9F0A9C] rounded-2xl p-6">
          <img src={twofactor} alt="2 factor security" className="mb-4" />
          <h2 className="text-white text-lg font-semibold mb-2">
            2-Factor Security
          </h2>
          <p className="text-white text-sm mt-2">
            Enhance your account security with 2-factor authentication, adding
            an extra layer of protection to safeguard your assets and
            information.
          </p>
        </div>

        {/* Low Swap Fees */}
        <div className="bg-gradient-to-r from-[#1D0D2A] to-[#652D90] rounded-2xl p-6">
          <img src={lowswapfees} alt="low swap fees" className="mb-4" />
          <h2 className="text-white text-lg font-semibold">
            Extremely Low Swap Fees
          </h2>
          <p className="text-white text-sm mt-2">
            Benefit from minimal swap fees, ensuring that more of your funds go
            toward building your crypto portfolio.
          </p>
        </div>

        {/* Virtual Cards */}
        <div className="bg-gradient-to-r from-[#652D90] to-[#FF9F0A9C] rounded-2xl p-6">
          <img src={virtualcards} alt="virtual cards" className="mb-4" />
          <h2 className="text-white text-lg font-semibold">Virtual Cards</h2>
          <p className="text-white text-sm mt-2">
            Enjoy the flexibility and security of virtual card payments without
            sharing sensitive financial information.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CryptoAdven;
