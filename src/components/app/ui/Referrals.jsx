import bgImg from "../../../assets/imgs/btcSetImg.svg";
import copyCode from "../../../assets/icons/copyLink.svg";
import Button from "../../app/Button";

function Referrals() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-[#070707]">
      <div className="w-full max-w-[550px] rounded-[8px] overflow-hidden shadow-md bg-white dark:bg-[#1C1C1E]">
        {/* Image with dark overlay */}
        <div className="relative">
          <img src={bgImg} alt="Image" className="w-full object-cover" />
          <div className="absolute inset-0 bg-black/40 dark:block hidden" />
        </div>

        {/* Content */}
        <div className="p-5 space-y-6">
          {/* Heading */}
          <div className="text-center space-y-2">
            <h1 className="text-[#1C1C1E] dark:text-white font-bold text-lg md:text-xl">
              Invite Friends, Earn Rewards.
            </h1>
            <p className="text-[#48484A] dark:text-[#B3B3B3] text-sm md:text-base">
              Share the wealth! Refer friends to join our crypto community and
              reap exclusive rewards together.
            </p>
          </div>

          {/* Referral Code */}
          <div className="space-y-2">
            <p className="text-sm md:text-base dark:text-white">
              Share Referral Code
            </p>
            <div className="bg-[#F8F8F8] dark:bg-[#2C2C2E] rounded-[8px] px-3 py-2 flex justify-between items-center w-full">
              <p className="truncate text-sm dark:text-white">1XRGTJSMKK</p>
              <button className="bg-[#652D90] text-white rounded px-3 py-1 flex items-center gap-2 text-sm">
                <img src={copyCode} alt="copy code" className="w-4 h-4" />
                Copy
              </button>
            </div>
          </div>

          {/* Referral Link */}
          <div className="space-y-2">
            <p className="text-sm md:text-base dark:text-white">
              Share Referral Link
            </p>
            <div className="bg-[#F8F8F8] dark:bg-[#2C2C2E] rounded-[8px] px-3 py-2 flex justify-between items-center w-full overflow-auto">
              <p className="truncate text-sm dark:text-white">
                lightex:123738299287282002
              </p>
              <button className="bg-[#652D90] text-white rounded px-3 py-1 flex items-center gap-2 text-sm">
                <img src={copyCode} alt="copy code" className="w-4 h-4" />
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Referrals;
