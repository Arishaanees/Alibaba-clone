export default function SearchBar() {
  return (
    <div className="bg-gray-50 py-6 px-6">
      <div className="max-w-7xl mx-auto flex">
        <input
          type="text"
          placeholder="Search products, suppliers..."
          className="flex-grow border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
        />
        <button className="bg-red-600 text-white px-4 rounded-r-md hover:bg-red-700">
          Search
        </button>
      </div>
    </div>
  );
}