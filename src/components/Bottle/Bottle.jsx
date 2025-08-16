import React from 'react';
import './Bottle.css'

const Bottle = ({bottle, handleAddToCart}) => {
    console.log(bottle)
    const {id, name, img, price, stock} = bottle;
    return (
        <div className='bottle-card bottle'>
            <img src={img} alt="" />
            <h3>Name: {name}</h3>
            <p>Price: ${price}</p>
            <p>Stock: {stock} remaining</p>
            <button onClick={()=>handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;