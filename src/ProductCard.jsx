function ProductCard({ name, price, emoji, onAdd }) {
  return (
    <div style={{
      border: "2px solid white",
      borderRadius: "15px",
      padding: "20px",
      width: "200px",
      textAlign: "center",
      backgroundColor: "#1e1e1e"
    }}>
      <div style={{fontSize: "50px"}}>{emoji}</div>
      <h3>{name}</h3>
      <p>Rs. {price}</p>
      <button onClick={onAdd}>Add to Cart</button>
    </div>
  )
}
export default ProductCard