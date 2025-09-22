import React from 'react'
import HeroSection from './HeroSection'
import Productcards from './Productcards'

const MainContent = ({selectedColor}) => {
  return (
    <div>
        <HeroSection/>
        <Productcards selectedColor={selectedColor}/>
        
    </div>
  )
}

export default MainContent