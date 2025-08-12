import bgImg from "../../../assets/imgs/btcSetImgLg.svg";
import profileImg from "../../../assets/imgs/profileImg.svg";
import copyIcon from "../../../assets/icons/copyIcon.svg";
import locationIcon from "../../../assets/icons/locationIcon.svg";

function Profile() {
  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 md:px-8 bg-white dark:bg-[#070707]">
      <div className="flex flex-col items-center">
        <div className="w-full max-w-4xl rounded-lg overflow-hidden shadow-sm">
          <div className="relative">
            <img src={bgImg} alt="Image" className="w-full object-cover" />
            <div className="absolute inset-0 bg-black/40 dark:block hidden" />
          </div>

          <div className="bg-white dark:bg-[#2C2C2E] p-4 sm:p-6 md:p-8">
            <div>
              <p className="text-[#1C1C1E] dark:text-white text-xl sm:text-2xl font-medium">
                My Information
              </p>

              <div className="mt-4">
                <img
                  src={profileImg}
                  alt="profile"
                  className="w-24 h-24 sm:w-32 sm:h-32 object-cover"
                />
              </div>
            </div>

            <div className="mt-8">
              <p className="text-[#48484A] dark:text-[#D1D1D6] text-base font-medium mb-2">
                Personal Information
              </p>

              <div className="bg-[#F8F8F8] dark:bg-[#3A3A3C] w-full p-4 sm:p-6 rounded-xl text-sm text-[#48484A] dark:text-[#D1D1D6] font-medium space-y-6">
                {/* Row 1 */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-full">
                    <p>First Name</p>
                    <div className="bg-[#EBEBEB] dark:bg-[#48484A] rounded-md px-4 py-3 mt-1">
                      <p>Precious</p>
                    </div>
                  </div>

                  <div className="w-full">
                    <p>Last Name</p>
                    <div className="bg-[#EBEBEB] dark:bg-[#48484A] rounded-md px-4 py-3 mt-1">
                      <p>Fredrick</p>
                    </div>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-full">
                    <p>Email</p>
                    <div className="bg-[#EBEBEB] dark:bg-[#48484A] rounded-md px-4 py-3 mt-1">
                      <p>Preciousfrederick740@gmail.com</p>
                    </div>
                  </div>

                  <div className="w-full">
                    <p>Phone Number</p>
                    <div className="bg-[#EBEBEB] dark:bg-[#48484A] rounded-md px-4 py-3 mt-1">
                      <p>+234090727090</p>
                    </div>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-full">
                    <p>My Tag</p>
                    <div className="relative bg-[#EBEBEB] dark:bg-[#48484A] rounded-md px-4 py-3 mt-1">
                      <p>
                        <span className="text-[#652D90] font-bold mr-3">@</span>
                        Precious
                      </p>
                      <img
                        src={copyIcon}
                        alt="copy tag"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2"
                      />
                    </div>
                  </div>

                  <div className="w-full">
                    <p>Country</p>
                    <div className="relative bg-[#EBEBEB] dark:bg-[#48484A] rounded-md px-4 py-3 mt-1">
                      <p>Nigeria</p>
                      <img
                        src={locationIcon}
                        alt="location"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
