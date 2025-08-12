import bgImgLg from "../../../assets/imgs/btcSetImgLg.svg";
import paymentBankImg from "../../../assets/imgs/paymentBankImg.svg";

function PaymentMethod() {
  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 md:px-8 bg-white dark:bg-[#070707]">
      <div className="flex flex-col items-center">
        <div className="w-full max-w-4xl rounded-lg overflow-hidden shadow-sm">
          <div className="relative">
            <img
              src={bgImgLg}
              alt="Header Image"
              className="w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 dark:block hidden" />
          </div>

          <div className="bg-white dark:bg-[#1C1C1E] p-4 sm:p-6 md:p-8">
            <p className="text-[#1C1C1E] dark:text-white text-xl sm:text-2xl font-medium mb-1">
              Security settings
            </p>
            <span className="text-[#48484A] dark:text-[#A1A1AA] text-sm sm:text-base">
              Manage bank accounts
            </span>

            <div className="bg-[#F8F8F8] dark:bg-[#2C2C2E] mt-6 p-6 sm:p-8 rounded-xl text-sm text-[#48484A] dark:text-[#D4D4D8] font-medium flex justify-center items-center">
              <div className="text-center space-y-6">
                <img
                  className="mx-auto w-24 sm:w-32"
                  src={paymentBankImg}
                  alt="payment bank"
                />
                <div className="mx-auto w-fit rounded-lg px-6 py-2 bg-[#652D90] cursor-pointer hover:bg-[#5a2482] transition-colors">
                  <p className="text-white font-medium text-sm sm:text-base">
                    Add Bank Account
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentMethod;
