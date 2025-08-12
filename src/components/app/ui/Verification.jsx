import bgImgLg from "../../../assets/imgs/btcSetImgLg.svg";
import starActive from "../../../assets/icons/starActive.svg";
import starInactive from "../../../assets/icons/starInactive.svg";

function Verification() {
  return (
    <div className="py-12 px-4 sm:px-6 md:px-8">
      <div className="flex flex-col items-center">
        <div className="w-full max-w-4xl rounded-lg overflow-hidden">
          <div className="relative">
            <img src={bgImgLg} alt="Image" className="w-full object-cover" />
            <div className="absolute inset-0 bg-black/40 dark:block hidden" />
          </div>

          <div className="bg-white dark:bg-[#1C1C1E] p-4 sm:p-6 md:p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xl sm:text-2xl text-[#48484a] font-medium">
                Confirm your identity
              </p>
              <div className="flex items-center gap-2">
                <p className="text-[#652D90] text-sm sm:text-base font-bold">
                  Your Level:
                </p>
                <div className="flex items-center gap-1 rounded-md border border-[#652D90] px-3 py-2 bg-[#EDD4FF]">
                  <img src={starActive} alt="level active" />
                  <p className="text-sm sm:text-base bg-gradient-to-r from-[#652D90] to-[#FF9F0A9C] bg-clip-text text-transparent font-bold">
                    Level 1
                  </p>
                </div>
              </div>
            </div>

            {/* Subtext */}
            <p className="mt-4 text-sm sm:text-base text-[#48484a] font-medium">
              Access unlimited withdrawals, crypto swaps and deposits by{" "}
              <br className="hidden sm:block" />
              verifying your identity
            </p>

            {/* Level 1 */}
            <div className="border border-[#3B2D44] rounded-xl px-4 py-3 sm:px-6 sm:py-4 mt-6 bg-[#D1FFB1]">
              <p className="text-[#070707] text-sm sm:text-base font-bold mb-2">
                Basic Verification: Level 1
              </p>
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <ul className="list-disc list-inside text-[#48484a] text-sm sm:text-base font-medium max-w-2xl">
                  <li>
                    Requirements: Confirmation of phone number and email
                    address.
                  </li>
                  <li>
                    Benefits: Access to essential features of the app, including
                    account management and basic transactions.
                  </li>
                </ul>
                <div className="flex self-start md:self-center items-center gap-1 rounded-md border border-[#652D90] px-3 py-2 bg-[#EDD4FF]">
                  <img src={starActive} alt="level active" />
                  <p className="text-sm bg-gradient-to-r from-[#652D90] to-[#FF9F0A9C] bg-clip-text text-transparent font-bold">
                    Level 1
                  </p>
                </div>
              </div>
            </div>

            {/* Level 2 */}
            <div className="px-4 py-3 sm:px-6 sm:py-4 mt-6">
              <p className="text-[#070707] text-sm sm:text-base font-bold mb-2">
                Identity Verification: Level 2
              </p>
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <ul className="list-disc list-inside text-[#8E8E93] text-sm sm:text-base font-medium max-w-2xl">
                  <li>
                    Requirements: Submission of a solid form of identity
                    confirmation such as BVN, national ID, or driver's license.
                  </li>
                  <li>
                    Benefits: Expanded access to advanced features, increased
                    transaction limits, and enhanced security measures.
                  </li>
                </ul>
                <div className="flex self-start md:self-center items-center gap-1 rounded-md border border-[#F8F8F8] px-3 py-2 bg-[#EBEBEB]">
                  <img src={starInactive} alt="level inactive" />
                  <p className="text-sm text-[#48484A] font-bold">Level 1</p>
                </div>
              </div>
            </div>

            {/* Level 3 */}
            <div className="px-4 py-3 sm:px-6 sm:py-4 mt-6">
              <p className="text-[#070707] text-sm sm:text-base font-bold mb-2">
                Advanced Verification: Level 3
              </p>
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <ul className="list-disc list-inside text-[#8E8E93] text-sm sm:text-base font-medium max-w-2xl">
                  <li>
                    Requirements: Completion of transactions totaling over 500k
                    on the app.
                  </li>
                  <li>
                    Benefits: Elevated privileges, priority customer support,
                    and exclusive offers and promotions.
                  </li>
                </ul>
                <div className="flex self-start md:self-center items-center gap-1 rounded-md border border-[#F8F8F8] px-3 py-2 bg-[#EBEBEB]">
                  <img src={starInactive} alt="level inactive" />
                  <p className="text-sm text-[#48484A] font-bold">Level 1</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Verification;
