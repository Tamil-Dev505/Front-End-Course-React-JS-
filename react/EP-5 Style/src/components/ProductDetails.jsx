import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import { userContext } from '../App'
// Default Props using parameter
const ProductDetails = ({deepName = "Samsung", deepPrice = 20000, deepDescription = "12 GB RAm With 256"}) => {
  //console.log(props);
  
  let {user} = useContext( userContext ) // We receive the data from parent Component by userContext From Provider its one way another one is consumer
  console.log(user);
  
  // prop Drillying - Deeper level - it is better
  return (
    <section>
      <article>
        <h1>UserName : {user.uName}</h1>
        <h1>Age : {user.age}</h1>
        <h1>email: {user.email}</h1>

      </article>
    
        <h3>{deepName}</h3>
        <h6>{deepPrice}</h6>
        <p>{deepDescription}</p>
    </section>
  )
}

export default ProductDetails

//ProductDetails.defaultProps ={
//  deepName : "Samsung",
//  deepPrice : 20000,
//  deepDescription : "12 GB RAm With 256"
//}

ProductDetails.PropTypes = {
  deepName : PropTypes.string.isRequired,
  deepPrice : PropTypes.number.isRequired,
  deepDescription : PropTypes.string.isRequired
}