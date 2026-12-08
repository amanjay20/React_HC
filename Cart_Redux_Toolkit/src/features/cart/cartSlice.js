import { createSlice } from "@reduxjs/toolkit"



const initialState = {
    cart: [{ id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 1000, quantity: 1 }]
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingProduct = state.cart.find((product) => product.id === action.payload.id)
            if (existingProduct) {
                existingProduct.quantity += 1
            }
            else {
                const product = action.payload
                state.cart.push({ ...product, quantity: 2 })

            }
        },
        removeFromCart: (state, action) => {
            state.cart = state.cart.filter((product) => product.id !== action.payload)
        },
        decreaseQuantity: (state, action) => {
            const existingProduct = state.cart.find((product) => product.id === action.payload)
            if (existingProduct.quantity > 1) {
                existingProduct.quantity -= 1
            }
            else {
                state.cart = state.cart.filter((product) => product.id !== action.payload)
            }
        },
        increaseQuantity: (state, action) => {
            const existingProduct = state.cart.find((product) => product.id === action.payload)
            existingProduct.quantity += 1
        }
    }
})

export const selectCart = (state) => state.cart.cart


export const selectCartTotal = (state) => {
    return state.cart.cart.reduce((acc, product) => {
        return acc + product.price * product.quantity
    }, 0)
}

export const selectCartItemCount = (state) => {
    return state.cart.cart.reduce( (acc,product)=>{
        return acc + product.quantity
    } , 0 )
};
export const { addToCart, removeFromCart, decreaseQuantity, increaseQuantity } = cartSlice.actions

export default cartSlice.reducer