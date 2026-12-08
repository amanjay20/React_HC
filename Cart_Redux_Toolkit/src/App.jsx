import Cart from './components/Cart'
import './App.css'
import Product from './components/Product'

function App() {

   const product = {
    id: 3,
    name: "car",
    price: 50000,
  };

  

  return (
    <>
      <Product
      data = {product}
      /> <br />
      <Cart/>
    </>
  )
}

export default App
