import React, { useContext } from 'react'
import './ProductDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import JewelleryItem from '../JewelleryItem/JewelleryItem'

const ProductDisplay = ({category}) => {

    const { product_list } = useContext(StoreContext)


  return (
    <div className='product-display' id='product-display'>
      <h2>Top products near you</h2>
      <div className="product-display-list">
        {product_list.map((item,index)=>{
          if(category==="All" || category===item.category) {
            return <JewelleryItem key={index} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image}/>
          } 
        })}
      </div>
    </div>
  )
}

export default ProductDisplay
