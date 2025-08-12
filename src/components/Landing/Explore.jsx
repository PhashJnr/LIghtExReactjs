import CoinAnimate from "../Landing/CoinAnimate";
import keyboardImg from "../../assets/imgs/keyboard.png";
import frequentlyUsed from "../../assets/imgs/frequentlyused.svg";

function Explore() {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-24 my-16">
      {/* Text Block */}
      <div className="max-w-4xl">
        <h1 className="text-[clamp(1.75rem,4vw,38px)] leading-tight bg-gradient-to-r from-[#7AC844] to-[#6B2B94] bg-clip-text text-transparent font-semibold">
          Explore Our Diverse and Varied Crypto <br />
          Portfolio for Seamless and Smarter Swapping.
        </h1>
        <p className="text-base sm:text-lg text-[#a1a1aa] mt-6">
          Discover a diverse array of cryptocurrencies, including Bitcoin,
          Ethereum, and promising emerging tokens. Seamlessly swap between
          assets with ease and confidence.
        </p>
      </div>

      {/* Card Section */}
      <div className="flex flex-col lg:flex-row gap-10 mt-12">
        {/* Left Card */}
        <div className="border-2 border-[#1A1A1A] p-6 sm:p-10 rounded-2xl bg-gradient-to-r from-[#1d0d2a] to-[#652d90] shadow-2xl flex-1">
          <div className="flex justify-between items-center mb-6">
            <CoinAnimate />
          </div>
          <h2 className="text-lg text-[#a1a1aa] font-semibold mb-2">
            Maximize Your Crypto Potential
          </h2>
          <p className="text-sm text-[#a1a1aa]">
            Effortlessly Integrate Essential Tools for Smoother Swapping:
            Accounting, Revenue Management, and More
          </p>
        </div>

        {/* Right Card */}
        <div className="border-2 border-[#1A1A1A] bg-[#070707] rounded-2xl flex-1 flex flex-col justify-end p-5 sm:p-8 relative overflow-hidden">
          <div className="pt-12">
            <div className="relative">
              <img
                className="absolute -top-10 left-4 z-10 w-16 sm:w-auto"
                src={frequentlyUsed}
                alt="frequently used"
              />
              <img
                src={keyboardImg}
                alt="keyboard"
                className="relative z-0 w-full"
              />
            </div>
            <div className="mt-4">
              <h2 className="text-lg text-[#E4E4E7] font-semibold">
                Experience Intuitive Swapping
              </h2>
              <p className="text-sm text-[#a1a1aa] mt-2">
                Simplify Your Crypto Journey with Seamless Navigation and
                User-Friendly Design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Explore;
