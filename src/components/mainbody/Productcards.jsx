import React, { useState } from 'react';
import NIKE1 from '../../assets/NIKE1.png'
import NIKE2 from '../../assets/nike2.png'
import NIKE6 from '../../assets/nike6.png'
import NIKE4 from '../../assets/nike4.png'
import NIKE5 from '../../assets/nike5.png'
import NIKE3 from '../../assets/nike3.png'

const Productcards = ({selectedColor}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('Name');
  const [showItems, setShowItems] = useState(12);
  


  // Sample product data
  const products = [
    {
      id: 1,
      name: 'Nike Air Max 270 React',
      price: 299.43,
      originalPrice: 534.33,
      discount: '24% Off',
      image: NIKE2,
      rating: 4,
      isHot: true
    },
    {
      id: 2,
      name: 'Nike Air Max 270 React',
      price: 299.43,
      originalPrice: 534.33,
      discount: '24% Off',
      image: NIKE1,
      rating: 4,
      isHot: true
    },
    {
      id: 3,
      name: 'Nike Air Max 270 React',
      price: 299.43,
      originalPrice: 534.33,
      discount: '24% Off',
      image: NIKE6,
      rating: 4,
      isHot: true
    },
    {
      id: 4,
      name: 'Nike Air Max 270 React',
      price: 299.43,
      originalPrice: 534.33,
      discount: '24% Off',
      image: NIKE5,
      rating: 4,
      isHot: true
    },
    {
      id: 5,
      name: 'Nike Air Max 270 React',
      price: 299.43,
      originalPrice: 534.33,
      discount: '24% Off',
      image: NIKE4,
      rating: 4,
      isHot: true
    },
    {
      id: 6,
      name: 'Nike Air Max 270 React',
      price: 299.43,
      originalPrice: 534.33,
      discount: '24% Off',
      image: NIKE3,
      rating: 4,
      isHot: true
    }
  ];

  
  const StarRating = ({ rating }) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-sm ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white p-4">
      
      {/* Filter and Sort Bar */}
      <div className="flex h-[40px] items-center justify-between bg-yellow-100 p-4 rounded mb-6">
        
        {/* Left side - Items count */}
        <div className="flex items-center">
          <span className="text-sm text-gray-700">13 Items</span>
        </div>

        {/*  Sort and Show options */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Sort By</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 px-3 py-1 rounded text-sm"
            >
              <option>Name</option>
              <option>Price</option>
              <option>Rating</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Show</span>
            <select 
              value={showItems}
              onChange={(e) => setShowItems(e.target.value)}
              className="border border-gray-300 px-3 py-1 rounded text-sm"
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={36}>36</option>
            </select>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button className="p-2 bg-blue-500 text-white rounded">
            <div className="w-4 h-4 grid grid-cols-2 gap-1">
              <div className="bg-white w-1 h-1"></div>
              <div className="bg-white w-1 h-1"></div>
              <div className="bg-white w-1 h-1"></div>
              <div className="bg-white w-1 h-1"></div>
            </div>
          </button>
          <button className="p-2 border border-gray-300 rounded">
            <div className="w-4 h-4 flex flex-col gap-1">
              <div className="bg-gray-600 w-full h-0.5"></div>
              <div className="bg-gray-600 w-full h-0.5"></div>
              <div className="bg-gray-600 w-full h-0.5"></div>
            </div>
          </button>
        </div>
      </div>

      {/* ProductS */}
      <div className="grid grid-cols-3 gap-6 mb-4">
        {products.map((product) => (
          <div key={product.id} className="bg-gray-100 border-transparent border-2 p-4 rounded relative  hover:border-blue-500 transition duration-300 "
          style={{backgroundColor:selectedColor}} >
            
            {/* HOT badge */}
            {product.isHot && (
              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                HOT
              </div>
            )}

            {/* Product Image */}
            <div className="bg-white p-2 rounded mb-4  h-[225.55px] flex items-center justify-center">
              <img src={product.image} className="w-full h-full  bg-gray-300 rounded" /> 
            </div>

            {/* Product info */}
            <h3 className="font-medium text-gray-800 mb-2">{product.name}</h3>
            
            {/* Rating */}
            <StarRating rating={product.rating} />
            
            {/* Price */}
            <div className="mt-2">
              <span className="text-blue-500 font-bold text-lg">${product.price}</span>
              <span className="text-gray-400 line-through ml-2">${product.originalPrice}</span>
              <span className="text-red-500 ml-2 text-sm">{product.discount}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
     <div className="flex justify-center items-center gap-2">
  {[1, 2, 3, 4, 5].map((page) => (
    <button
      key={page}
      className={`text-sm px-3 py-2 border rounded ${
        currentPage === page ? "bg-blue-500 text-white" : "border-gray-300"
      }`}
      onClick={() => setCurrentPage(page)}
    >
      {page}
    </button>
  ))}
</div>

    </div>
  );
};

export default Productcards;