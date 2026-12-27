import Card from "./Card"
import "./App.css"

function App() {
  const students = [
    { id: 1, name: "Faizan", roll: 101, degree: "BSCS", address: "Lahore" },
    { id: 2, name: "Laiba", roll: 102, degree: "BSIT", address: "Karachi" },
    { id: 3, name: "Arfa", roll: 103, degree: "BSCS", address: "Islamabad" },
    { id: 4, name: "Uzair", roll: 104, degree: "BSSE", address: "Faisalabad" },
    { id: 5, name: "Iqra", roll: 105, degree: "BSCS", address: "Multan" },
  ]

  return (
    <div className="container">
      <h1>Student Cards</h1>
      <div className="cards">
        {students.map((student) => (
          <Card
            key={student.id}
            name={student.name}
            roll={student.roll}
            degree={student.degree}
            address={student.address}
          />
        ))}
      </div>
    </div>
  )
}

export default App