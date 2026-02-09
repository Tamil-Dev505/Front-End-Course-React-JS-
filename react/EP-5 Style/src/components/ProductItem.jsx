import React from 'react'
import ProductDetails from './ProductDetails';
// Props - Sending parent class to childclass
const Productitem = ({product}) => {

    //console.log(props);

    //let {product} = props
    //console.log(product);
    
    
  return (
    <div>
      <h1>Displaying Product Items</h1>
  

    
    <ProductDetails //props drillying deep conversation
        deepName = {product.name}
        deepPrice = {product.price}
        deepDescription = {product.description}
    
    />
    </div>
  )
}

export default Productitem;