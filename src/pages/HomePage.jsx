

const HomePage = () => {
  return (
    <>
      <section className="flex justify-center items-center min-h-screen bg-black/5">

        <div className="flex flex-col gap-4 items-center bg-white rounded-xl p-10">
          <p className="text-4xl text-emerald-600">Age calculator</p>

          <div className="flex flex-row justify-center items-center gap-2">
            <p className="text-sm">
              Select Your Birth Year:
            </p>
            <input type="date" className="p-1.5 border border-gray-200" />
          </div>

          <button className="bg-emerald-50/40 p-2 border border-emerald-300 text-emerald-700 rounded-[10px] mt-2">Calculate Age</button>
        </div>

      </section>
    </>
  )
};

export default HomePage;