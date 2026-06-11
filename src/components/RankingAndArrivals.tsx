import { ChevronLeft, ChevronRight } from "lucide-react";

type RankingItem = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
};

type ArrivalItem = {
  id: number;
  image: string;
  price: string;
  moq: string;
  tag?: string;
};

const rankingData: RankingItem[] = [
  {
    id: 1,
    title: "CPUs",
    subtitle: "Hot selling",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 2,
    title: "Electric Cars",
    subtitle: "Hot selling",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 3,
    title: "New Energy Vehicles",
    subtitle: "Hot selling",
    image: "https://via.placeholder.com/200",
  },
];

const arrivalsData: ArrivalItem[] = [
  {
    id: 1,
    image: "https://via.placeholder.com/200",
    price: "PKR 1,722",
    moq: "MOQ: 1",
    tag: "Listed in last 60 days",
  },
  {
    id: 2,
    image: "https://via.placeholder.com/200",
    price: "PKR 8,766",
    moq: "MOQ: 100",
  },
  {
    id: 3,
    image: "https://via.placeholder.com/200",
    price: "PKR 14,374",
    moq: "MOQ: 1",
    tag: "Sustainable",
  },
];

export default function RankingAndArrivals() {
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {/* LEFT - TOP RANKING */}
      <div className="bg-gray-100 rounded-xl p-4 relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <div>
            <h2 className="text-lg font-bold">Top Ranking</h2>
            <p className="text-sm text-gray-500">
              Navigate trends with data-driven rankings
            </p>
          </div>
          <button className="text-sm text-gray-600 flex items-center gap-1">
            View more →
          </button>
        </div>

        {/* Arrows */}
        <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow">
          <ChevronLeft size={18} />
        </button>
        <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow">
          <ChevronRight size={18} />
        </button>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-3">
          {rankingData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-3 text-center"
            >
              <img
                src={item.image}
                className="w-full h-[120px] object-contain"
              />

              {/* TOP badge */}
              <div className="flex justify-center -mt-4 mb-1">
                <span className="bg-black text-white text-xs px-2 py-1 rounded">
                  TOP
                </span>
              </div>

              <h3 className="font-semibold text-sm">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT - NEW ARRIVALS */}
      <div className="bg-gray-100 rounded-xl p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <div>
            <h2 className="text-lg font-bold">New Arrivals</h2>
            <p className="text-sm text-gray-500">
              Stay ahead with the latest offerings
            </p>
          </div>
          <button className="text-sm text-gray-600 flex items-center gap-1">
            View more →
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-3">
          {arrivalsData.map((item) => (
            <div key={item.id} className="bg-white rounded-xl p-3">
              <img
                src={item.image}
                className="w-full h-[120px] object-cover rounded-md"
              />

              {/* Tag */}
              {item.tag && (
                <p className="text-xs text-orange-500 mt-2">{item.tag}</p>
              )}

              {/* Price */}
              <p className="font-bold text-gray-800 mt-1">{item.price}</p>
              <p className="text-xs text-gray-500">{item.moq}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}