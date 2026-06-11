import { ArrowDown } from "lucide-react";

type Product = {
  id: number;
  title: string;
  image: string;
  price: string;
  moq: string;
  bestSeller?: boolean;
};

const products: Product[] = [
  {
    id: 1,
    title: "Nitro Software",
    image: "https://via.placeholder.com/220",
    price: "PKR 2,192",
    moq: "MOQ: 1",
    bestSeller: true,
  },
  {
    id: 2,
    title: "Cards",
    image: "https://via.placeholder.com/220",
    price: "PKR 314",
    moq: "MOQ: 1",
  },
  {
    id: 3,
    title: "Machine",
    image: "https://via.placeholder.com/220",
    price: "PKR 87,660",
    moq: "MOQ: 1",
  },
  {
    id: 4,
    title: "Metal Tube",
    image: "https://via.placeholder.com/220",
    price: "PKR 141",
    moq: "MOQ: 1000",
  },
  {
    id: 5,
    title: "Teeth Kit",
    image: "https://via.placeholder.com/220",
    price: "PKR 5,166",
    moq: "MOQ: 50",
  },
  {
    id: 6,
    title: "Tyre",
    image: "https://via.placeholder.com/220",
    price: "PKR 5,010",
    moq: "MOQ: 100",
  },
];

export default function TopDeals() {
  return (
    <div className="bg-gray-100 p-6 rounded-xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Top Deals</h2>
          <p className="text-sm text-gray-500">
            Score the lowest prices on Alibaba.com
          </p>
        </div>

        <button className="text-sm font-medium text-gray-700 hover:text-black flex items-center gap-1">
          View more →
        </button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl p-3 hover:shadow-md transition"
          >
            {/* Image */}
            <div className="relative">
              {item.bestSeller && (
                <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                  Best Seller
                </span>
              )}

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[140px] object-contain"
              />
            </div>

            {/* Price */}
            <div className="mt-3">
              <div className="flex items-center gap-1 text-red-600 font-bold text-lg">
                <ArrowDown size={16} />
                {item.price}
              </div>

              <p className="text-sm text-gray-500 mt-1">{item.moq}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}