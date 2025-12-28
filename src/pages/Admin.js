import { useState, useCallback } from "react";
import FleetCard from "../components/FleetCard";

export default function Admin() {
  const [fleets, setFleets] = useState([]);
  const [form, setForm] = useState({
    regNo: "",
    category: "",
    driver: "",
    status: "Available",
  });

  const handleAdd = () => {
    if (!form.regNo || !form.category || !form.driver) {
      alert("All fields required");
      return;
    }

    setFleets([...fleets, { ...form, id: Date.now() }]);

    setForm({
      regNo: "",
      category: "",
      driver: "",
      status: "Available",
    });
  };

  const updateDriver = useCallback((id) => {
    const newName = prompt("Enter new driver name");
    if (!newName || !newName.trim()) return;

    setFleets((prev) =>
      prev.map((f) => (f.id === id ? { ...f, driver: newName } : f))
    );
  }, []);

  const toggleStatus = useCallback((id) => {
    setFleets((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              status: f.status === "Available" ? "Unavailable" : "Available",
            }
          : f
      )
    );
  }, []);

  const deleteFleet = useCallback((id) => {
    if (window.confirm("Delete vehicle?")) {
      setFleets((prev) => prev.filter((f) => f.id !== id));
    }
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Add Fleet</h3>

      <input
        placeholder="Vehicle Reg No"
        value={form.regNo}
        onChange={(e) => setForm({ ...form, regNo: e.target.value })}
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option value="">Select Category</option>
        <option>Auto</option>
        <option>Car</option>
        <option>Truck</option>
        <option>Bus</option>
      </select>

      <input
        placeholder="Driver Name"
        value={form.driver}
        onChange={(e) => setForm({ ...form, driver: e.target.value })}
      />

      <button onClick={handleAdd}>Add Fleet</button>

      <hr />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
        {fleets.map((f) => (
          <FleetCard
            key={f.id}
            fleet={f}
            updateDriver={updateDriver}
            toggleStatus={toggleStatus}
            deleteFleet={deleteFleet}
          />
        ))}
      </div>
    </div>
  );
}
