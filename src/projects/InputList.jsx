import { useState } from "react";

function InputList() {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (input.trim() === "") return;
    setItems([...items, input]);
    setInput("");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-20">
      <h1 className="text-3xl font-bold mb-6">Add Anything</h1>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something..."
          className="border border-gray-400 rounded px-3 py-2 bg-white"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>

      <ul className="mt-6 w-64">
        {items.map((item, i) => (
          <li key={i} className="bg-white rounded px-3 py-2 mb-2 shadow">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InputList;