export function Card({ data, updateTravel, deleteItem }) {
  return (
    <li>
      <input
        type="checkbox"
        value={data.id}
        onClick={(e) => {
          updateTravel(data.id);
        }}
      />
      <span style={data.packed ? { textDecoration: "line-through" } : {}}>
        {data.quantity} {data.description}
      </span>
      <button
        onClick={() => {
          deleteItem(data.id);
        }}
      >
        ❌
      </button>
    </li>
  );
}
