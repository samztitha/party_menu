import React from "react";

interface DishSummaryProps {
  totalSelected: number;
}

const DishSummary: React.FC<DishSummaryProps> = ({ totalSelected }) => {
  return (
    <div style={{ marginTop: "20px", padding: "15px", borderTop: "1px solid #ccc" }}>
      <h3>Total Selected Dishes: {totalSelected}</h3>
      <button style={{ padding: "10px 20px", backgroundColor: "#2196f3", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Continue</button>
    </div>
  );
};

export default DishSummary;
