import { useSelector , useDispatch } from 'react-redux' 
import { decreaseQuantity, increaseQuantity, removeFromCart } from '../features/cart/cartSlice'


function Cart() {

    const dispatch  = useDispatch()

    const cart = useSelector(state => state.cart.cart)

    console.log(cart)
  return (
    <div>cart
      {cart.map((product)=>(
        <div key={product.id}>
          <div>{product.name}-{product.price}</div>
          <div> Quantity : 
            <button onClick={()=>dispatch(increaseQuantity(product.id))}>
              +
            </button>

            {product.quantity} 

            <button onClick={()=> dispatch(decreaseQuantity(product.id))}>
              -
            </button> 
            </div>
          <button onClick={()=> dispatch(removeFromCart(product.id))}>
            Remove
          </button>
        </div> 
      ))}
    </div>
  )
}

export default Cart