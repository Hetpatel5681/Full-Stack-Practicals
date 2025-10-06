import React from 'react'
import './ExploreItems.css'
import { item_list } from '../../assets/assets'

const ExploreItems = ({ category, setCategory }) => {

    return (
        <div className="explore-item" id='explore-item'>
            <h1>Explore Our Items</h1>
            <p className='explore-item-text'>Explore our exquisite collection of handcrafted jewellery, thoughtfully curated to celebrate every moment. From dazzling rings and elegant necklaces to timeless bangles and graceful anklets, each piece reflects a legacy of artistry and tradition. Discover the perfect adornment that matches your style and story.</p>
            <div className="explore-item-list">
                {item_list.map((item, index) => {
                    return (
                        <div onClick={() => setCategory(prev => prev === item.item_name ? "All" : item.item_name)} key={index} className='explore-item-list-items'>
                            <img className={category === item.item_name ? 'active' : ''}
                                src={item.item_image} alt="" />
                            <p>{item.item_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
        </div>
    )
}

export default ExploreItems
