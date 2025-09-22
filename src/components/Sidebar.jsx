import React, { useState } from "react";

const Sidebar = ({setSelectedColor,selectedColor}) => {
  const [priceRange, setPriceRange] = useState([13.99, 25.99]);


  const brands = [
    { name: "Nike", count: 53 },
    { name: "Airmax", count: 48 },
    { name: "Nike", count: 35 },
    { name: "Adidas", count: 18 },
    { name: "Vans", count: 23 },
    { name: "All Stars", count: "" },
  ];

  const colors = [
    { name: "blue", color: "#3B82F6" },
    { name: "lightblue", color: "#38BDF8" },
    { name: "black", color: "#1F2937" },
    { name: "gray", color: "#6B7280" },
    { name: "yellow", color: "#EAB308" },
    { name: "pink", color: "#EC4899" },
  ];

  const moreBrands = [
    { name: "Nike", count: 59 },
    { name: "Adidas", count: 67 },
    { name: "Siemens", count: 60 },
    { name: "Vans", count: 60 },
    { name: "All Stars", count: 60 },
  ];

  return (
    <div
      className="bg-[#F6F7F8] p-4 "
      style={{
        width: "355px",
      }}
    >
      {/* Hot Deals Section */}
      <div
        className="mb-2 pt-4 w-[333.23px]"
      >
        <h3 className="text-sm font-medium text-gray-900 mb-8">Hot Deals</h3>
        <div className="space-y-6">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm"> {brand.name}</span>
              <span className="text-sm text-gray-400">{brand.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Prices Section */}
      <div className="mb-6 pt-4 h-[100.55px] w-[330.94px]">
        <h3 className="text-sm font-bold text-gray-900 mb-8">PRICES</h3>
        <div className="mb-4">
          <div className="flex justify-between text-gray-600 text-sm mb-2">
            <span className="mt-2 mb-2">Ranger:</span>
            <span>
              ${priceRange[0]} - ${priceRange[1]}
            </span>
          </div>
          <div className="relative h-6">
            <input
              type="range"
              min="10"
              max="50"
              step="0.01"
              value={priceRange[0]}
              onChange={(e) =>
                setPriceRange([parseFloat(e.target.value), priceRange[1]])
              }
              className="absolute w-full h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
            <input
              type="range"
              min="10"
              max="50"
              step="0.01"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([priceRange[0], parseFloat(e.target.value)])
              }
              className="absolute w-full h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Color Section */}
      <div className="mb-6 pt-4">
        <h3 className="text-sm font-medium text-gray-900 mt-8 mb-8">COLOR</h3>
        <div className="flex gap-3">
          {colors.map((color, index) => (
            <button
              key={index}
              onClick={() => setSelectedColor(color.name)}
              className={`w-10 h-10  rounded-full border-2 ${
                selectedColor === color.name
                  ? "border-gray-400"
                  : "border-gray-200"
              }`}
              style={{ backgroundColor: color.color }}
            />
          ))}
        </div>
      </div>

      {/* Brand Section */}
      <div className="mb-10 pt-4">
        <h3 className="text-gray-900 mb-8 text-sm font-medium">BRAND</h3>
        <div className="space-y-6">
          {moreBrands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-between w-full"
            >
              <span className="text-sm text-gray-600">{brand.name}</span>
              <span className="text-sm text-gray-400">{brand.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* More Section */}
      <div className="">
        <h3 className="text-sm font-medium text-gray-900 mb-4">MORE</h3>
      </div>
    </div>
  );
};

export default Sidebar;
