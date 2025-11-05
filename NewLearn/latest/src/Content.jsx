import { useState } from "react";

export default function Content() {
  const [items, setItems] = useState([
    { id: 1, checked: true, itemName: "Learn React" },
    { id: 2, checked: true, itemName: "Do WorkOut" },
    { id: 3, checked: true, itemName: "Meet Fnds" },
  ]);
  const handleCheck = (id) => {
    const itemvalue = items.map((item) =>
      item.id === id ? { checked: !item.checked } : item
    );
  };
  return (
    <div>
      <ul className="gradient">
        {items.map((item) => (
          <li key={item.id} className="font-semibold ">
            <input
              type="checkbox"
              checked={item.checked}
              on
              onChange={() => handleCheck(item.id)}
            />
            <label>{item.itemName}</label>
            <button className="btn-secondary ml-2 ">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
