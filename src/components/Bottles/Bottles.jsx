import React, { use, useState } from "react";
import Bottle from "../Bottle/Bottle";
import './Bottles.css'

const Bottles = ({ bottlesPromise }) => {
  const [cart, setCart] = useState([])
  const bottles = use(bottlesPromise);
//   console.log(bottles);
  
  const handleAddToCart = (bottle) =>{
    console.log('bottle will be added to the cart', bottle)
    const newCart = [...cart, bottle]
    setCart(newCart)
  }
  
  return (
    <div>
      <h3>Bottles: {bottles.length}</h3>
      <h4>New Cart: {cart.length}</h4>
      <div className="bottle-container">
        {bottles.map((bottle) => (
          <Bottle handleAddToCart={handleAddToCart} key={bottle.id} bottle={bottle}></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
