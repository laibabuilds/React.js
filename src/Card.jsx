function Card({ name, roll, degree, address }) {
  return (
    <div style={{
      border: "2px solid white",
      borderRadius: "15px",
      padding: "20px",
      width: "220px",
      textAlign: "center",
      backgroundColor: "#1e1e1e",
      boxShadow: "0 4px 10px rgba(0,0,0,0.5)"
    }}>
      <h2>{name}</h2>
      <p><b>Roll No:</b> {roll}</p>
      <p><b>Degree:</b> {degree}</p>
      <p><b>Address:</b> {address}</p>
    </div>
  )
}

export default Card