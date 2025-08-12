import bgImgLg from "../../../assets/imgs/btcSetImgLg.svg";
import editIcon from "../../../assets/icons/editIcon.svg";
import switchIcon from "../../../assets/icons/switchIcon.svg";

function Security() {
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
            <p className="text-[#1C1C1E] dark:text-white text-xl sm:text-2xl font-medium mb-4">
              Security settings
            </p>

            <div className="bg-[#F8F8F8] dark:bg-[#2C2C2E] w-full p-4 sm:p-6 rounded-xl text-sm text-[#48484A] dark:text-[#D4D4D8] font-medium space-y-6">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Transaction Pin */}
                <div className="w-full">
                  <p>Change Transaction Pin</p>
                  <div className="relative bg-[#EBEBEB] dark:bg-[#3A3A3C] rounded-md px-4 py-3 mt-2">
                    <p>****</p>
                    <img
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                      src={editIcon}
                      alt="edit"
                    />
                  </div>
                  <span className="text-[#8E8E93] text-xs">
                    Click to change your transaction pin
                  </span>
                </div>

                {/* Password */}
                <div className="w-full">
                  <p>Change Password</p>
                  <div className="relative bg-[#EBEBEB] dark:bg-[#3A3A3C] rounded-md px-4 py-3 mt-2">
                    <p>********</p>
                    <img
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                      src={editIcon}
                      alt="edit"
                    />
                  </div>
                  <span className="text-[#8E8E93] text-xs">
                    Click to change your password
                  </span>
                </div>
              </div>

              {/* 2FA */}
              <div className="w-full">
                <p>Two-Factor Authentication (2FA)</p>
                <div className="relative bg-[#EBEBEB] dark:bg-[#3A3A3C] rounded-md px-4 py-3 mt-2">
                  <p>Activate (Google Authenticator)</p>
                  <img
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    src={switchIcon}
                    alt="toggle"
                  />
                </div>
                <span className="text-[#8E8E93] text-xs">
                  Improve your security with (2FA)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Security;
