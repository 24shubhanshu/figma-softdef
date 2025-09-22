
import shoeImage from "../../assets/shoe.jpg";       
 

const HeroSection = () => {
  return (
    <section className="w-[880px] h-[160px] m-2 bg-sky-400 flex items-center justify-between px-12 py-10 rounded-md">
      {/* Left Content */}
      <div className=" text-white space-y-1">
        <h2 className="text-xl font-bold leading-snug">
          Adidas Men Running <br /> Sneakers
        </h2>
        <p className="text-sm opacity-90">
          Performance and design. Taken right to the edge.
        </p>
        <a
          href="#"
          className="inline-block text-sm font-semibold underline hover:text-gray-200 transition"
        >
          SHOP NOW
        </a>
      </div>

      {/* Right Image Section */}
      <div className="relative">
        {/* Main shoe image */}
        <img
          src={shoeImage}
          alt="Running Sneakers"
          className="w-[250px] object-contain"
        />

      
        
      </div>
    </section>
  );
};

export default HeroSection;
