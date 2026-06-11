import { useState } from "react";

export default function Filters() {
  const [open, setOpen] = useState(false);

  return (
    <aside className="w-64 p-4 border-r hidden lg:block">
      {/* Toggle button for mobile */}
      <button
        className="lg:hidden mb-2 bg-red-600 text-white px-3 py-1 rounded"
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide Filters" : "Show Filters"}
      </button>

      {/* Filters */}
      <div className={`${open ? "block" : "hidden"} lg:block`}>
        <h2 className="text-lg font-semibold">Filters</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block font-medium">Supplier Type</label>
            <select className="w-full border rounded px-2 py-1">
              <option>All</option>
              <option>Verified</option>
            </select>
          </div>
          <div>
            <label className="block font-medium">Product Type</label>
            <select className="w-full border rounded px-2 py-1">
              <option>All</option>
              <option>Sample</option>
            </select>
          </div>
          <div>
            <label className="block font-medium">Country</label>
            <select className="w-full border rounded px-2 py-1">
              <option>All</option>
              <option>China</option>
              <option>Pakistan</option>
            </select>
          </div>
        </div>
      </div>
    </aside>
  );
}