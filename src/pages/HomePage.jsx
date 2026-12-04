import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import { CalendarDays, CalendarCheck,CalendarClock,RotateCcw } from "lucide-react";

const Cake = ({ className = "" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 
      4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 
      3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 
      0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 
      1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12M12.265 3.11a.375.375 0 1 1-.53 
      0L12 2.845l.265.265Zm-3 0a.375.375 0 1 1-.53 0L9 2.845l.265.265Zm6 0a.375.375 0 1 1-.53 0L15 2.845l.265.265Z"
      />
    </svg>
  )
};

const HomePage = () => {
  const [birthday, setBirthday] = useState("");
  const [age, setAge] = useState("");
  const [nextBirthday, setNextBirthday] = useState("");
  const [daysLeft, setDaysLeft] = useState(null);
  const [totalDays, setTotalDays] = useState(null);
  const [totalWeeks, setTotalWeeks] = useState(null);
  const [totalMonths, setTotalMonths] = useState(null);

  const calculateAge = () => {
    if (birthday === "") {
      toast.error('🦄 Please enter your age!', {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      return;
    }

    let today = new Date();
    let birth = new Date(birthday);
    let year = today.getFullYear() - birth.getFullYear();
    let month = today.getMonth() - birth.getMonth();
    let day = today.getDate() - birth.getDate();

    if (day < 0) {
      month--;
      day += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (month < 0) {
      year--;
      month += 12;
    }
    setAge(`${year} Years ${month} months ${day} days`);

    //Total days
    const totalDays = Math.floor(
      (today - birth) / (1000 * 60 * 60 * 24)
    );
    setTotalDays(totalDays);

    // Total weeks
    const totalWeeks = Math.floor(totalDays / 7);
    setTotalWeeks(totalWeeks);

    // Total months (calendar months)
    let totalMonths =
      (today.getFullYear() - birth.getFullYear()) * 12 +
      (today.getMonth() - birth.getMonth());

    if (today.getDate() < birth.getDate()) {
      totalMonths--;
    }
    setTotalMonths(totalMonths);

    // Get this year's birthday
    let nextBirthday = new Date(
      today.getFullYear(),
      birth.getMonth(),
      birth.getDate()
    );

    // If birthday has already passed, use next year
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    // Calculate remaining days
    const daysLeft = Math.ceil(
      (nextBirthday - today) / (1000 * 60 * 60 * 24)
    );
    setNextBirthday(nextBirthday);
    setDaysLeft(daysLeft);
  }

  const reset = () => {
    setBirthday("");
    setAge("");
    setNextBirthday("");
    setDaysLeft(null);
    setTotalDays(null);
    setTotalWeeks(null);
    setTotalMonths(null);
  };

  return (
    <>
      <section className="flex justify-center items-center min-h-screen">

        {/* Main div */}
        <div className="flex flex-row gap-6 justify-center items-center bg-gray-50/50 border border-gray-300 p-8 rounded-xl">

          {/* Age Summary section */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 bg-linear-to-r from-sky-600 to-teal-600 text-white/90 rounded-t-xl pl-6 pr-16 py-6 border border-gray-200">

              <div className="flex flex-row items-center gap-2">
                <div className="p-2.25 w-10.25 bg-white/20 rounded-xl">
                  <CalendarDays className="" strokeWidth={1.5} />
                </div>
                <p className="font-bold text-sm">YOUR AGE SUMMARY</p>
              </div>

              {!age ? (
                <div className="flex flex-col gap-2 mt-1">
                  <p className="text-3xl font-bold">Discover your exact age</p>
                  <p className="max-w-sm text-xs text-white/90 wrap-break-word">
                    Enter your date of birth to explore your age, total days lived, and upcoming birthday.
                  </p>
                </div>
              ) : (
                <div className="">
                  <p className="text-sm">Your exact age is</p>
                  <p className="font-bold pt-1 pb-3">{age}</p>
                  <div className="flex flex-row gap-1 items-center">
                    <CalendarCheck className="text-white" size={16} strokeWidth={1.5} />
                    <p className="text-sm">
                      Calculated as of{" "}
                      {new Date().toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              )}

            </div>

            {!age ? (
              <div className="flex flex-col justify-center items-center gap-3 mt-12 mb-8">
                <div className="bg-teal-100/60 p-3 rounded-xl">
                  <CalendarClock className="text-teal-600" size={30} strokeWidth={1.5} />
                </div>
                <div className="text-base font-bold mt-1">Your age details will appear here</div>
                <p className="mx-auto max-w-md text-center text-sm leading-relaxed text-slate-500 wrap-break-word">
                  Select your birth date and calculate to see your complete age breakdown and birthday information.
                </p>
              </div>
              ) : (
              <div className="flex flex-col gap-6">
                <div className="flex flex-row items-center justify-center gap-3">
                  <div className="flex flex-col gap-1 items-center bg-gray-50 border border-slate-200 px-9.25 py-3 ml-3 rounded-xl">
                    <p className="text-xl font-bold">{totalDays}</p>
                    <p className="text-xs text-slate-700">Total Days</p>
                  </div>
                  <div className="flex flex-col gap-1 items-center bg-gray-50 border border-slate-200 px-9.25 py-3 rounded-xl">
                    <p className="text-xl font-bold">{totalWeeks}</p>
                    <p className="text-xs text-slate-700">Total Weeks</p>
                  </div>
                  <div className="flex flex-col gap-1 items-center bg-gray-50 border border-slate-200 px-9.25 py-3 mr-3 rounded-xl">
                    <p className="text-xl font-bold">{totalMonths}</p>
                    <p className="text-xs text-slate-700">Total Months</p>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-3 bg-teal-100/60 rounded-lg p-5">
                  <div className="flex flex-row gap-2">
                    <div className="bg-white/80 p-1.5 mb-1 rounded-lg">
                      <Cake className="size-6 text-teal-600" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-bold">Your Next Birthday</p>
                      <p className="text-xs text-slate-700">
                        {new Date(nextBirthday).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row gap-2 items-center ml-10">
                    <div className="bg-teal-500 p-2 rounded-lg">
                      <p className="text-sm text-white font-bold">{daysLeft} days left</p>
                    </div>
                    <p className="text-xs text-slate-500">
                      {new Date(nextBirthday).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>
          
          {/* Age calculator section */}
          <div className="flex flex-col gap-4 bg-gray-50 rounded-xl p-8 border border-gray-300">
            <div className="p-2.5 w-11 bg-teal-100/60 rounded-lg">
              <CalendarDays className="text-teal-600" strokeWidth={2} />
            </div>
            <p className="text-4xl text-slate-800">Age calculator</p>
            <p className="text-sm text-slate-600">Enter your date details below to calculate your exact age.</p>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-slate-700">
                Date of Birth
              </p>
              <div className="relative flex items-center">
                <CalendarDays className="absolute left-3 text-gray-500" size={18} strokeWidth={1.5} />
                <input
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  type="date"
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm text-gray-700 outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </div>
              <p className="text-xs text-slate-600">Select your date of birth.</p>
            </div>

            <button
              onClick={calculateAge}
              className="flex items-center justify-center text-white bg-teal-600 hover:bg-teal-700/90 p-3 border rounded-[10px] mt-2"
            >
              <CalendarDays className="" size={20} strokeWidth={1.5} />
              <span className="pl-2 text-sm">Calculate Age</span>
            </button>

            <button
              onClick={reset}
              className="flex items-center justify-center hover:bg-gray-200/50 p-3 border rounded-[10px] border-gray-300"
            >
              <RotateCcw className="" size={20} strokeWidth={1.5} />
              <span className="pl-2 text-sm">Clear All</span>
            </button>

          </div>

        </div>

      </section>
    </>
  )
};

export default HomePage;