
import { ChevronRight, ChevronLeft } from "lucide-react";

const categories = [
  "Categories for you",
  "Apparel & Accessories",
  "Consumer Electronics",
  "Sports & Entertainment",
  "Beauty",
  "Luggage, Bags & Cases",
];

const cards = [
  {
    title: "CPUs",
    img: "/images/cpu.png",
  },
  {
    title: "Hard Drives",
    img: "/images/harddrive.png",
  },
  {
    title: "Electric Scooters",
    img: "/images/scooter.png",
  },
];

export default function Home() {
  return (
    <div className="flex gap-4 px-6 py-6 bg-[#f5f5f5]">

      {/* 🔶 Sidebar */}
      <div className="w-[240px] bg-white rounded-lg border py-3">
        {categories.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-100 cursor-pointer"
          >
            <span>{item}</span>
            <ChevronRight size={16} />
          </div>
        ))}
      </div>

      {/* 🔶 Cards Section */}
      <div className="flex gap-4 flex-1">

        {cards.map((card, i) => (
          <div
            key={i}
            className="w-[260px] bg-white rounded-lg border p-4 relative"
          >
            {/* Arrows (only first & last like Alibaba feel) */}
            {i === 0 && (
              <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-white border rounded-full p-1 shadow">
                <ChevronLeft size={16} />
              </button>
            )}
            {i === cards.length - 1 && (
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white border rounded-full p-1 shadow">
                <ChevronRight size={16} />
              </button>
            )}

            <p className="text-gray-500 text-sm">Frequently searched</p>
            <h3 className="font-semibold text-gray-800 mb-3">
              {card.title}
            </h3>

            <div className="bg-gray-100 rounded-lg h-[160px] flex items-center justify-center">
              <img
                src={card.img}
                alt={card.title}
                className="h-[120px] object-contain"
              />
            </div>
          </div>
        ))}

        {/* 🔶 Right Banner */}
        <div className="flex-1 rounded-xl p-6 text-white relative overflow-hidden bg-gradient-to-r from-[#5a2d0c] to-[#c08a4d]">
          
          <div className="z-10 relative">
            <h2 className="text-2xl font-bold mb-2">
              Your AI agent team
            </h2>
            <p className="text-sm opacity-90">
              Handling your tasks, 24/7
            </p>

            <button className="mt-6 bg-green-400 text-black px-6 py-2 rounded-full font-medium">
              View more
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`h-2 w-2 rounded-full ${
                  i === 1 ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}