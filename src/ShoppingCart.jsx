import { useState } from "react"
import ProductCard from "./ProductCard"

function ShoppingCart() {
  const [cart, setCart] = useState(0)
  const [total, setTotal] = useState(0)

  const products = [
    { id: 1, name: "Nike Shoes", price: 5000, emoji: "👟" },
    { id: 2, name: "Adidas Shoes", price: 4500, emoji: "👞" },
    { id: 3, name: "Running Shoes", price: 3500, emoji: "🏃" },
    { id: 4, name: "Casual Shoes", price: 3000, emoji: "🥾" },
    { id: 5, name: "Sports Shoes", price: 6000, emoji: "⚽" },
  ]

  function addToCart(price) {
    setCart(cart + 1)
    setTotal(total + price)
  }

  return (
    <div>
      <h1 style={{textAlign: "center"}}>🛒 Cart: {cart} | Total: Rs. {total}</h1>
      <div style={{display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center"}}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            emoji={product.emoji}
            onAdd={() => addToCart(product.price)}
          />
        ))}
      </div>
    </div>
  )
}
export default ShoppingCart