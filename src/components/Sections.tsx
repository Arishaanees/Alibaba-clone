
import { homeData } from "../api/homeApi";
import Carousel from "./Carousel";

export default function Sections() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8 space-y-8">

      {homeData.map((section) => (
        <div key={section.id} className="bg-gray-100 p-4 rounded-xl">

          <div className="flex justify-between mb-4">
            <h2 className="text-xl font-bold">{section.title}</h2>
            <button className="text-sm">View more →</button>
          </div>

          {section.type === "carousel" ? (
            <Carousel>
              {section.products.map((item) => (
                <div key={item.id} className="min-w-[200px] bg-white p-3 rounded-xl">
                  <img src={item.image} className="h-[140px] w-full object-contain" />
                  <p className="mt-2 font-semibold">{item.price}</p>
                  <p className="text-sm text-gray-500">{item.moq}</p>
                </div>
              ))}
            </Carousel>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {section.products.map((item) => (
                <div key={item.id} className="bg-white p-3 rounded-xl">
                  <img src={item.image} className="h-[140px] w-full object-contain" />
                  <p className="mt-2 font-semibold">{item.price}</p>
                  <p className="text-sm text-gray-500">{item.moq}</p>
                </div>
              ))}
            </div>
          )}

        </div>
      ))}
    </div>
  );
}