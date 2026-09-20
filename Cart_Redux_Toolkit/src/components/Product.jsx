import React from 'react'

import { useDispatch } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'

function Product({data}) {
  

    const dispatch = useDispatch()

  return (
    <div>Product <br />
        {data.name} <br />
        {data.price} <br />
        {data.quantity} <br />
    <button onClick={()=> dispatch(addToCart(data))}>Add to cart</button>
    </div>
  )
}

export default Product