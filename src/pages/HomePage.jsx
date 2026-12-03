import { useState } from "react";
import { toast, Bounce } from "react-toastify";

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

        <div className="flex flex-row gap-2 justify-center items-center bg-black/5 border border-gray-400 p-3">

          <div className="flex flex-col gap-4 items-center bg-black/10 rounded-xl p-3 border border-gray-400">
            <p className="text-4xl text-emerald-600">Age calculator</p>

            <div className="flex flex-row justify-center items-center gap-2">
              <p className="text-sm text-slate-700">
                Select Your Birth Year:
              </p>
              <input
                value={birtday}
                onChange={(e) => setBirthday(e.target.value)}
                type="date"
                className="p-1.5 border border-gray-200"
              />
            </div>

            <button
              onClick={calculateAge}
              className="bg-emerald-50/40 p-2 border border-emerald-300 text-emerald-700 rounded-[10px] mt-2"
            >
              Calculate Age
            </button>

          </div>

          <div className="flex flex-col gap-4 items-center bg-black/10 rounded-xl p-3 border border-gray-400">
            <div className="">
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