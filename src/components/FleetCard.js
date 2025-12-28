import React from "react";

function FleetCard({ fleet, updateDriver, toggleStatus, deleteFleet }) {
  console.log("Rendered:", fleet.regNo);

  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <img
        src="https://via.placeholder.com/150"
        alt="vehicle"
      />
      <p>Reg No: {fleet.regNo}</p>
      <p>Category: {fleet.category}</p>
      <p>Driver: {fleet.driver}</p>
      <p>Status: {fleet.status}</p>

      <button onClick={() => updateDriver(fleet.id)}>Update Driver</button>
      <button onClick={() => toggleStatus(fleet.id)}>Change Status</button>
      <button onClick={() => deleteFleet(fleet.id)}>Delete</button>
    </div>
  );
}

export default React.memo(FleetCard);
