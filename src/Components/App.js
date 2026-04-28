import { useState } from "react";
import Form from "./Form";
import Logo from "./Logo";
import List from "./List";
import Stats from "./Stats";
const initialItems = [
  { id: 1, description: "Passports", quantity: 1, packed: false },
  { id: 2, description: "Shoes", quantity: 3, packed: false },
];
export default function App() {
  const [travelItems, setTravelItems] = useState(initialItems);
  function updateTravel(id) {
    console.log(id);
    setTravelItems((d) => {
      return d.map((a) => {
        if (a.id == id) a.packed = !a.packed;
        console.log(a);
        return a;
      });
    });
  }
  function deleteItem(id) {
    setTravelItems((d) => {
      return d.filter((item) => item.id !== id);
    });
  }
  return (
    <div className="app">
      <Logo />
      <Form fn={setTravelItems} />
      <List
        travelItems={travelItems}
        updateTravel={updateTravel}
        deleteItem={deleteItem}
        setTravelItems={setTravelItems}
      />
      <Stats travelItems={travelItems} />
    </div>
  );
}
