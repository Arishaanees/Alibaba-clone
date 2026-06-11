import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

type Product = {
  id: number;
  title: string;
  price: string;
  moq: string;
  image: string;
  tag: string;
};

const products: Product[] = [
  {
    id: 1,
    title: "Custom Shoes",
    price: "PKR 2,818",
    moq: "MOQ: 2",
    image: "https://via.placeholder.com/150",
    tag: "Logo/graphic design",
  },
  {
    id: 2,
    title: "Rubber Hose",
    price: "PKR 304",
    moq: "MOQ: 1",
    image: "https://via.placeholder.com/150",
    tag: "Logo/graphic design",
  },
  {
    id: 3,
    title: "Pregnancy Pillow",
    price: "PKR 3,914",
    moq: "MOQ: 50",
    image: "https://via.placeholder.com/150",
    tag: "Hang tag",
  },
  {
    id: 4,
    title: "Towels",
    price: "PKR 210",
    moq: "MOQ: 99",
    image: "https://via.placeholder.com/150",
    tag: "Care label",
  },
  {
    id: 5,
    title: "Liquid Bottle",
    price: "PKR 141",
    moq: "MOQ: 1",
    image: "https://via.placeholder.com/150",
    tag: "Logo/graphic design",
  },
];

export default function FastCustomization() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 300;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full bg-gradient-to-r from-purple-800 to-purple-700 text-white p-6 rounded-xl">
      <div className="flex gap-6">
        {/* LEFT PANEL */}
        <div className="w-[300px] flex-shrink-0">
          <h2 className="text-2xl font-bold mb-2">Fast customization</h2>
          <p className="text-sm text-gray-200 mb-4">
            Realize your custom product ideas fast and easy
          </p>

          <ul className="space-y-2 text-sm mb-6">
            <li>✔ Low MOQ</li>
            <li>✔ 14-day dispatch</li>
            <li>✔ True to design</li>
          </ul>

          <button className="bg-white text-purple-700 px-4 py-2 rounded-full font-medium hover:bg-gray-100">
            Explore now
          </button>
        </div>

        {/* RIGHT CAROUSEL */}
        <div className="relative flex-1">
          {/* Arrows */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white text-black p-2 rounded-full shadow z-10"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white text-black p-2 rounded-full shadow z-10"
          >
            <ChevronRight size={18} />
          </button>

          {/* Scroll container */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide px-8"
          >
            {products.map((item) => (
              <div
                key={item.id}
                className="min-w-[200px] bg-white text-black rounded-xl p-3 shadow"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[140px] object-cover rounded-md"
                  />
                  <span className="absolute bottom-2 left-2 bg-gray-800 text-white text-xs px-2 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="font-semibold">{item.price}</p>
                  <p className="text-sm text-gray-500">{item.moq}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}