export default function Stats({ travelItems }) {
  const totalItems = travelItems.length;
  const totalPacked = travelItems.reduce((acc, d) => acc + d.packed, 0);
  return (
    <footer className="stats">
      You have {totalItems} items and you have packed {totalPacked}.
    </footer>
  );
}
