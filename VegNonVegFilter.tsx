import React from "react";

interface VegNonVegFilterProps {
  veg: boolean;
  nonVeg: boolean;
  onToggleVeg: () => void;
  onToggleNonVeg: () => void;
}

const VegNonVegFilter: React.FC<VegNonVegFilterProps> = ({ veg, nonVeg, onToggleVeg, onToggleNonVeg }) => {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <button onClick={onToggleVeg} style={{ padding: "10px", backgroundColor: veg ? "#4caf50" : "#e0e0e0", color: veg ? "#fff" : "#000", borderRadius: "5px", border: "none" }}>Veg</button>
      <button onClick={onToggleNonVeg} style={{ padding: "10px", backgroundColor: nonVeg ? "#f44336" : "#e0e0e0", color: nonVeg ? "#fff" : "#000", borderRadius: "5px", border: "none" }}>Non-Veg</button>
    </div>
  );
};

export default VegNonVegFilter;
