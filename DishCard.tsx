import React from "react";

export interface Dish {
  id: number;
  name: string;
  mealType: string;
  type: string; // VEG or NON-VEG
  description: string;
  category: {
    id: number;
    name: string;
    image: string; // category icon
  };
  dishType: string;
  image?: string; // ✅ new dish-specific image
}

export interface DishCardProps {
  dish: Dish;
  isSelected?: boolean;
  onSelect?: (dish: Dish) => void;
}

const DishCard: React.FC<DishCardProps> = ({ dish, isSelected = false, onSelect }) => {
  return (
    <div
      onClick={() => onSelect && onSelect(dish)}
      className={`border rounded-lg shadow-md p-4 hover:shadow-lg transition cursor-pointer ${
        isSelected ? "ring-2 ring-green-500" : ""
      }`}
    >
      {/* ✅ Prefer dish.image, fallback to category.image */}
      <img
        src={dish.image || dish.category.image}
        alt={dish.name}
        className="w-full h-40 object-cover rounded"
      />

      <h3 className="font-bold text-lg mt-2">{dish.name}</h3>
      <p className="text-gray-600 text-sm">{dish.description}</p>
      <p className="mt-2"><b>Meal Type:</b> {dish.mealType}</p>
      <p><b>Category:</b> {dish.category.name}</p>
      <p><b>Dish Type:</b> {dish.dishType}</p>

      {/* Badge for VEG / NON-VEG */}
      <span
        className={`inline-block mt-2 px-2 py-1 text-xs rounded font-semibold ${
          dish.type === "VEG" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        }`}
      >
        {dish.type}
      </span>
    </div>
  );
};

export default DishCard;
