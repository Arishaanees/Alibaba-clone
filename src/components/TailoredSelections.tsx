import React from "react";

type Product = {
  id: number;
  title: string;
  views: string;
  price: string;
  image: string;
};

type CardData = {
  id: number;
  heading: string;
  views: string;
  products: Product[];
};

const data: CardData[] = [
  {
    id: 1,
    heading: "Multi OS Compatible Smart Watches",
    views: "136K+ views",
    products: [
      {
        id: 1,
        title: "Watch 1",
        price: "PKR 5,429",
        image: "https://via.placeholder.com/200",
        views: "",
      },
      {
        id: 2,
        title: "Watch 2",
        price: "PKR 1,616",
        image: "https://via.placeholder.com/200",
        views: "",
      },
    ],
  },
  {
    id: 2,
    heading: "Versatile Lace Human Hair Wigs",
    views: "87K+ views",
    products: [
      {
        id: 1,
        title: "Wig 1",
        price: "PKR 125,229",
        image: "https://via.placeholder.com/200",
        views: "",
      },
      {
        id: 2,
        title: "Wig 2",
        price: "PKR 6,030-29,686",
        image: "https://via.placeholder.com/200",
        views: "",
      },
    ],
  },
  {
    id: 3,
    heading: "Custom Density Human Hair Extensions",
    views: "73K+ views",
    products: [
      {
        id: 1,
        title: "Extension 1",
        price: "PKR 21,602-22,855",
        image: "https://via.placeholder.com/200",
        views: "",
      },
      {
        id: 2,
        title: "Extension 2",
        price: "PKR 6,888-28,177",
        image: "https://via.placeholder.com/200",
        views: "",
      },
    ],
  },
];

const TailoredSelections: React.FC = () => {
  return (
    <section className="bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Tailored Selections
          </h2>
          <button className="text-gray-600 hover:text-black text-sm">
            View more →
          </button>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {data.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              {/* Title */}
              <h3 className="font-semibold text-lg text-gray-800 mb-1">
                {card.heading}
              </h3>
              <p className="text-sm text-gray-500 mb-4">{card.views}</p>

              {/* Products */}
              <div className="grid grid-cols-2 gap-4">
                {card.products.map((product) => (
                  <div key={product.id}>
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-36 object-cover rounded-lg bg-gray-100"
                    />
                    <p className="mt-2 font-semibold text-gray-800 text-sm">
                      {product.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TailoredSelections;