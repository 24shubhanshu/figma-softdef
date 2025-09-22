import React from "react";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
const Footer = () => {
  return (
    <div className="bg-blue-100 p-30 w-full ">
      
      <div className="flex justify-between pr-15 ">
        

        <div className="w-[30%]">
          <h3 className="text-lg font-bold mb-2">E-Comm</h3>
          <p className="text-sm mb-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem has been the industry standard dummy text ever since
            the 1500s.
          </p>
        </div>
        <div className="w-[25%]">
          <div>
            <p className="font-bold mb-2">Follow Us</p>
          <p className="text-sm mb-4">
            Since the 1500s, when an unknown printer took a galley of type and
            scrambled.
          </p>
          </div>
          <div className="flex justify-between w-[50%]">
           <FacebookIcon/>
           <TwitterIcon/>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4">Contact Us</h3>
          <p className="text-sm mb-1">E-Comm : +948 558 6897</p>
          <p className="text-sm mb-1">Madinnon Road,</p>
          <p className="text-sm mb-6">Glasgow G04 9GA</p>
        </div>
      </div>

      <div className="flex pt-11 justify-between">
        {/* Information column */}
        <div className="w-1/6 mr-8">
          <h3 className="font-bold mb-4">Information</h3>
          <p className="text-sm mb-2">About Us</p>
          <p className="text-sm mb-2">Information</p>
          <p className="text-sm mb-2">Privacy Policy</p>
          <p className="text-sm">Terms & Conditions</p>
        </div>

        {/* Service column */}
        <div className="w-1/6 mr-8">
          <h3 className="font-bold mb-4">Service</h3>
          <p className="text-sm mb-2">About Us</p>
          <p className="text-sm mb-2">Information</p>
          <p className="text-sm mb-2">Privacy Policy</p>
          <p className="text-sm">Terms & Conditions</p>
        </div>

        {/* My Account column */}
        <div className="w-1/6 mr-8">
          <h3 className="font-bold mb-4">My Account</h3>
          <p className="text-sm mb-2">About Us</p>
          <p className="text-sm mb-2">Information</p>
          <p className="text-sm mb-2">Privacy Policy</p>
          <p className="text-sm">Terms & Conditions</p>
        </div>

        <div>
          <h3 className="font-bold mb-4">Our Offers</h3>
          <p className="text-sm mb-2">Information</p>
          <p className="text-sm mb-2">Privacy Policy</p>
          <p className="text-sm">Terms & Conditions</p>
        </div>
      </div>

      {/*  Payment cards */}
      <div className="flex  justify-end  mt-16">
        <div className="w-12 h-8 bg-black text-white text-center mr-2">
          VISA
        </div>
        <div className="w-12 h-8 bg-red-500 text-white text-center mr-2">
          MC
        </div>
        <div className="w-12 h-8 bg-blue-600 text-white text-center mr-2">
          PP
        </div>
        <div className="w-12 h-8 bg-purple-600 text-white text-center">Pay</div>
      </div>
    </div>
  );
};

export default Footer;
