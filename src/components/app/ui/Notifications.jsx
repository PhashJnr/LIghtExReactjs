import calenderIcon from "../../../assets/icons/calendarIcon.svg";

function Notifications() {
  const currentDate = new Date().toLocaleDateString();

  return (
    <div className="flex justify-center my-5 mt-10 px-4">
      <div className="border-[3px] border-white dark:border-[#333333] bg-white dark:bg-[#1A1A1A] w-full max-w-[795px] rounded-[8px] overflow-hidden">
        <div className="w-full flex flex-wrap justify-between items-center bg-[#F8F8F8] dark:bg-[#2E2E2E] p-4 gap-4">
          <h1 className="text-[#1C1C1E] dark:text-[#F8F8F8] text-base font-bold">
            Notifications
          </h1>

          <div className="flex items-center gap-4 bg-white dark:bg-[#333333] rounded-md px-3 py-2 shadow-sm">
            <p className="text-[#83899A] dark:text-[#D1D1D6] font-medium text-sm">
              Filter by Date
            </p>
            <img
              className="cursor-pointer w-4 h-4"
              src={calenderIcon}
              alt="Filter by date"
              aria-label="Filter by date"
            />
          </div>
        </div>

        <div className="mt-2">
          <div className="bg-[#f8f8f8] dark:bg-[#2E2E2E] px-6 py-1 text-[#48484A] dark:text-[#D1D1D6] text-sm">
            <p>{currentDate}</p>
          </div>

          <div className="px-6 py-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="bg-[#edd4ff] dark:bg-[#6F4DB2] h-8 w-8 rounded-[8px] flex items-center justify-center">
                  <p className="text-[#652D90] dark:text-[#F8F8F8] text-lg font-bold">
                    L
                  </p>
                </div>
                <p className="text-[#48484A] dark:text-[#D1D1D6] text-sm font-bold">
                  Light Team
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 flex-1 sm:ml-6">
                <p className="text-[#070707] dark:text-[#D1D1D6] text-xs whitespace-nowrap">
                  Security Alert
                </p>
                <p className="text-[#8E8E93] dark:text-[#A1A1A1] text-xs font-medium break-words">
                  We've detected unusual activity on your account
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Notifications;
