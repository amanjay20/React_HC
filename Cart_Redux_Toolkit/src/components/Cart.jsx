import { useSelector , useDispatch } from 'react-redux' 
import { decreaseQuantity, increaseQuantity, removeFromCart, selectCart, selectCartItemCount, selectCartTotal } from '../features/cart/cartSlice'


function Cart() {

    const dispatch  = useDispatch()

    const cart = useSelector(selectCart)

    const total = useSelector(selectCartTotal)

    const itemcount = useSelector(selectCartItemCount)

    // const total = cart.reduce((acc, product) => {
    // return acc + (product.quantity * product.price);
    // }, 0);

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
          <button >
            Individual total: {product.quantity * product.price} 
          </button>
          
        </div> 
        
      ))}
      <div>Total : {total} </div>
    </div>
  )
}

export default Cart