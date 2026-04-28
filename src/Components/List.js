import { useState } from "react";
import { Card } from "./Card";

export default function List({
  travelItems,
  updateTravel,
  deleteItem,
  setTravelItems,
}) {
  const actionArr = [
    "ORDER BY DESCRIPTION",
    "ORDER BY QUANTITY",
    "ORDER BY PACKED",
  ];
  const [action, setAction] = useState("ORDER BY DESCRIPTION");
  return (
    <div className="list">
      <ul>
        {travelItems.map((d, i) => (
          <Card
            key={i}
            data={d}
            updateTravel={updateTravel}
            deleteItem={deleteItem}
          />
        ))}
      </ul>
      <div className="actions">
        <select
          onChange={(e) => {
            const value = e.target.value;
            setTravelItems((d) => {
              console.log(value);
              if (value == "ORDER BY DESCRIPTION")
                return d.toSorted(
                  (a, b) => a.description.length - b.description.length
                );
              if (value == "ORDER BY QUANTITY")
                return d.toSorted((a, b) => a.quantity - b.quantity);
            });
          }}
        >
          {actionArr.map((d) => (
            <option value={d}>{d}</option>
          ))}
        </select>
        <button
          onClick={() => {
            setTravelItems((d) => []);
          }}
        >
          Clear List
        </button>
      </div>
    </div>
  );
}
