import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import { CalendarDays } from "lucide-react";

const HomePage = () => {
  const [birtday, setBirthday] = useState("");
  const [age, setAge] = useState("");

  const calculateAge = () => {
    if (birtday === "") {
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
    let birth = new Date(birtday);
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
    setAge(`${year} Year, ${month} month, ${day} days`);
  }

  return (
    <>
      <section className="flex justify-center items-center min-h-screen">

        <div className="flex flex-row gap-2 justify-center items-center bg-white/95 border border-gray-200 p-8 rounded-xl">

          <div className="flex flex-col gap-4 bg-white/90 rounded-xl p-8 border border-gray-200">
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
                  value={birtday}
                  onChange={(e) => setBirthday(e.target.value)}
                  type="date"
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-3 text-sm text-gray-700 outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </div>
              <p className="text-xs text-slate-600">Select your date of birth.</p>
            </div>

            <button
              onClick={calculateAge}
              className="flex items-center justify-center text-white bg-teal-700 hover:bg-teal-700/90 p-2 border rounded-[10px] mt-2"
            >
              <CalendarDays className="" size={20} strokeWidth={1.5} />
              <span className="pl-2">Calculate Age</span>
            </button>

          </div>

          <div className="flex flex-col gap-4 items-center bg-white/90 rounded-xl p-3 border border-gray-400">
            <div className="flex flex-row">
              <CalendarDays strokeWidth={1} />
              <p className="">YOUR AGE SUMMARY</p>
            </div>
            {age && (
              <div className="mt-3">
                <p className="font-bold text-slate-700">
                  Your Age:{" "}
                  <span className="text-rose-700">{age}</span>
                </p>
              </div>
            )}
          </div>

        </div>

      </section>
    </>
  )
};

export default HomePage;