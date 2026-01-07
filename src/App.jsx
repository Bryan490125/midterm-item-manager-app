import { useState } from "react";

import penIcon from "./assets/ink_pen.svg";
import flatwareIcon from "./assets/flatware.svg";
import applianceIcon from "./assets/electrical_services.svg";
import deleteIcon from "./assets/delete.svg";

const categoryIcons = {
  Stationary: penIcon,
  Kitchenware: flatwareIcon,
  Appliance: applianceIcon,
};

export default function App() {
  const [items, setItems] = useState([]);
  const [nextId, setNextId] = useState(1);

  const [name, setName] = useState("");
  const [category, setCategory] = useState(""); // no default category
  const [price, setPrice] = useState("");

  const [error, setError] = useState("");

  const addItem = () => {
    setError("");

    if (!name.trim()) return setError("Item name must not be empty");

    const dup = items.some(
      (it) => it.name.trim().toLowerCase() === name.trim().toLowerCase()
    );
    if (dup) return setError("Item must not be duplicated");

    if (!category) return setError("Please select a category");

    const numPrice = Number(price);
    if (Number.isNaN(numPrice)) return setError("Price must not be less than 0");
    if (numPrice < 0) return setError("Price must not be less than 0");

    const newItem = { id: nextId, name: name.trim(), category, price: numPrice };

    setItems([...items, newItem]);
    setNextId(nextId + 1);

    setName("");
    setCategory("");
    setPrice("");
  };

  const deleteItem = (id) => setItems(items.filter((it) => it.id !== id));

  return (
    <div style={{ padding: 20 }}>
      <h2>Item Management App</h2>

      <table width="100%" cellPadding="10" style={{ borderCollapse: "collapse" }} border="1">
        <thead>
          <tr>
            <th width="60">ID</th>
            <th>Name</th>
            <th width="140">Category</th>
            <th width="120">Price</th>
            <th width="60"></th>
          </tr>
        </thead>

        <tbody>
          {/* Form row inside table */}
          <tr>
            <td>–</td>
            <td>
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </td>
            <td>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">-- Select --</option>
                <option value="Stationary">Stationary</option>
                <option value="Kitchenware">Kitchenware</option>
                <option value="Appliance">Appliance</option>
              </select>
            </td>
            <td>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </td>
            <td>
              <button onClick={addItem}>Add Item</button>
            </td>
          </tr>

          {/* Items */}
          {items.map((it) => (
            <tr key={it.id}>
              <td>{it.id}</td>
              <td>{it.name}</td>
              <td>
                <img src={categoryIcons[it.category]} alt={it.category} width="22" />
              </td>
              <td>{it.price}</td>
              <td>
                <img
                  src={deleteIcon}
                  alt="delete"
                  width="18"
                  style={{ cursor: "pointer" }}
                  onClick={() => deleteItem(it.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Error message below table */}
      {error && <div style={{ color: "red", marginTop: 10 }}>{error}</div>}
    </div>
  );
}
