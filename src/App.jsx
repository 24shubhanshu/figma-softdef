import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MainContent from "./components/mainbody/MainContent";

import Sidebar from "./components/Sidebar";

function App() {
  const [selectedColor, setSelectedColor] = useState("pink");
  
  return (
    <div>
      <Header />

     <div className="flex ">
       <Sidebar setSelectedColor={setSelectedColor} selectedColor={selectedColor}/>
      <MainContent selectedColor={selectedColor} />
     </div>

      <Footer />
    </div>
  );
}

export default App;
