import React from 'react';
import { ShoppingCart, Diamond } from '@mui/icons-material';

const Header = () => {
  return (
    <header className="w-full h-45px" >
      <div className="flex items-center justify-between h-full px-5 py-[26.27px] max-w-[1499.39px] m-auto" >
       
        {/* Logo  */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded flex items-center justify-center">
            <Diamond />
          </div>
          <div className="text-m font-bold text-gray-800">E-Comm</div>
        </div>

        {/* Navigation Section */}
        <nav className="flex items-center h-full w-[804px] ml-[407.4px] mt-[17.27px]">
          <div className="flex items-center h-full  rounded">
            <a 
              href="#home" 
              className="px-8 py-2   text-gray-700 font-medium text-sm  rounded-l">
              HOME
            </a>
            <a 
              href="#bag" 
              className="px-8 py-2 text-gray-700 font-medium text-sm"
            >
              BAG
            </a>
            <a 
              href="#sneakers" 
              className="px-8 py-2 text-gray-700 font-medium text-sm "
            >
              SNEAKERS
            </a>
            <a 
              href="#belt" 
              className="px-8 py-2 text-gray-700 font-medium text-sm "
            >
              BELT
            </a>
            <a 
              href="#contact" 
              className="px-8 py-2 text-gray-700 font-medium text-sm "
            >
              CONTACT
            </a>
          </div>
        </nav>

        {/* Cart Section */}
        <div className="flex items-center gap-2 text-gray-700">
          <ShoppingCart style={{ fontSize: '20px' }} />
          <span className="text-sm font-medium">Items</span>
          <span className="text-sm font-bold">$0.00</span>
        </div>
      </div>
    </header>
  );
};

export default Header;