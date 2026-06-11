interface Props {
  title: string;
  price: string;           // final price
  originalPrice?: string;   // optional original price
  image: string;
  badge?: string;          // optional badge
}

export default function ProductCard({ title, price, originalPrice, image, badge }: Props) {
  return (
    <div className="border rounded-lg overflow-hidden relative group hover:shadow-xl transition">
      
      {/* Badge */}
      {badge && (
        <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
          {badge}
        </span>
      )}

      {/* Product Image */}
      <img
        src={image}
        className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
      />

      {/* Product Info */}
      <div className="p-3 space-y-1">
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="flex items-center space-x-2">
          <p className="text-red-600 font-bold">{price}</p>
          {originalPrice && <p className="text-gray-400 line-through text-sm">{originalPrice}</p>}
        </div>
      </div>
    </div>
  );
}