import { useState } from "react";
export default function Form({ fn }) {
  const [quantity, setQuantity] = useState(1);
  const [item, setItem] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (item == "") return;
    fn((d) => [
      ...d,
      { quantity, id: Date.now(), description: item, packed: false },
    ]);
  }
  const arr = [1, 2, 3, 4, 5, 6];
  return (
    <div className="add-form">
      Add Items
      <form onSubmit={handleSubmit}>
        <select value={quantity} onChange={(e) => setQuantity(e.target.value)}>
          {arr.map((d, i) => (
            <option key={i} value={d}>
              {d}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Enter value"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
