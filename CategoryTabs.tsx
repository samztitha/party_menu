import React from "react";

interface CategoryTabsProps {
  selectedCategory: string;
  onChange: (category: string) => void;
  categoryCounts: Record<string, number>;
}

const categories = ["Starter", "Main Course", "Dessert", "Sides"];

const CategoryTabs: React.FC<CategoryTabsProps> = ({ selectedCategory, onChange, categoryCounts }) => {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat.toUpperCase())}
          style={{
            padding: "10px 20px",
            backgroundColor: selectedCategory === cat.toUpperCase() ? "#4caf50" : "#e0e0e0",
            color: selectedCategory === cat.toUpperCase() ? "#fff" : "#000",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          {cat} ({categoryCounts[cat.toUpperCase()] || 0})
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
