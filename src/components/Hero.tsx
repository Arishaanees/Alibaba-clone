
import { FaCamera, FaSearch } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-[#f3eee7] to-[#e7f0f3] py-16">
      <div className="max-w-[1100px] mx-auto px-4 text-center">

        {/* 🔥 Tabs */}
        <div className="flex justify-center items-center gap-6 text-xl md:text-3xl font-semibold mb-10">
          <span className="text-gray-800 cursor-pointer flex items-center gap-1">
            AI Mode ✨
          </span>

          <span className="text-gray-400">|</span>

          <span className="text-orange-500 border-b-2 border-orange-500 pb-1">
            Products
          </span>

          <span className="text-gray-800">Manufacturers</span>
          <span className="text-gray-800">Worldwide</span>
        </div>

        {/* 🔍 Search Box */}
        <div className="bg-white rounded-[20px] border border-gray-300 shadow-md p-5 md:p-6">

          {/* Input Row */}
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="desktops"
              className="flex-1 outline-none text-gray-700 text-lg"
            />

            {/* Search Button */}
            <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full hover:opacity-90">
              <FaSearch />
              <span>Search</span>
            </button>
          </div>

          {/* Bottom Row */}
          <div className="flex items-center gap-2 mt-4 text-gray-600 text-sm">
            <FaCamera />
            <span>Image Search</span>
          </div>
        </div>

      </div>
    </section>
  );
}