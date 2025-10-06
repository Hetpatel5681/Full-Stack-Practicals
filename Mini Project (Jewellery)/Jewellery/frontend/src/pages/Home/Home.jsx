import React, {useState, useRef} from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreItems from '../../components/ExploreItems/ExploreItems'
import ProductDisplay from '../../components/ProductDisplay/ProductDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'


const Home = () => {

    const [category,setCategory] = useState("All");

    // Create ref for ExploreItems section
  const exploreRef = useRef(null);

  // Scroll function
  const scrollToExplore = () => {
    exploreRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
        <Header onViewItemsClick={scrollToExplore} />

        <div ref={exploreRef}>
          <ExploreItems category={category} setCategory={setCategory}/>
        </div>

        <ProductDisplay category={category}/>
        <AppDownload />
    </div>
  )
}

export default Home
