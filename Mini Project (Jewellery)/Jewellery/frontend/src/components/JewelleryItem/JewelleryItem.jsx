import React, { useContext } from 'react';
import './JewelleryItem.css'
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';


const JewelleryItem = ({ id, name, price, description, image, item }) => {

    const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext);

    return (
        <div className='jewellery-item'>
            <div className="jewellery-item-img-container">
                <img className='jewellery-item-image' src={url + "/images/" + image} alt="" />
                {cartItems && typeof cartItems[id] !== "undefined" && cartItems[id] > 0 ? (
                    <div className='jewellery-item-counter'>
                        <img onClick={() => removeFromCart(id)} src={assets.icon.remove} alt="remove" />
                        <p>{cartItems[id]}</p>
                        <img onClick={() => addToCart(id)} src={assets.icon.add_green} alt="add" />
                    </div>
                ) : (
                    <img
                        className='add'
                        onClick={() => addToCart(id)}
                        src={assets.icon.add}
                        alt="add"
                    />
                )}



            </div>

            <div className="jewellery-item-info">
                <div className="jewellery-item-name-rating">
                    <p>{name}</p>
                    <img src={assets.icon.rating} alt="" />
                </div>
                <p className="jewellery-item-desc">{description}</p>
                <p className="jewellery-item-price">₹{price}</p>
            </div>
        </div>
    );
};

export default JewelleryItem;
