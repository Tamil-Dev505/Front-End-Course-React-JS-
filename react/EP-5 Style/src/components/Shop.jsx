import React, { useState } from 'react';
import Productitem from './Productitem';


const Shop = () => {
    
    let [product, setproduct] = useState({
        name:"IPhone7",
        price: 100000, 
        description: "8GB Ram 256",
    });
return (
    <div>
        <h1>Welcome To My Shop</h1>
        <Productitem product = {product}/>
    </div>
)
}

export default Shop;