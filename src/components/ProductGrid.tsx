import ProductCard from "./ProductCard";

const products = [
  {
    title: "Wireless Headphones",
    price: "PKR 12,500",
    originalPrice: "PKR 15,000",
    image: "https://via.placeholder.com/300x200.png?text=Headphones",
    badge: "SALE 20% OFF",
  },
  {
    title: "Smartphone",
    price: "PKR 45,000",
    image: "https://via.placeholder.com/300x200.png?text=Smartphone",
    badge: "HOT",
  },
  {
    title: "Office Chair",
    price: "PKR 9,800",
    image: "https://via.placeholder.com/300x200.png?text=Chair",
  },
  {
    title: "LED Monitor",
    price: "PKR 22,500",
    originalPrice: "PKR 25,000",
    image: "https://via.placeholder.com/300x200.png?text=Monitor",
    badge: "NEW",
  },
];

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {products.map((p, idx) => (
        <ProductCard key={idx} {...p} />
      ))}
    </div>
  );
}