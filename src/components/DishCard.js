import React from 'react';

function DishCard({ dish, isSelected, onAddDish, onRemoveDish, onViewIngredients }) {
  return (
    <div className="dish-card">
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      {dish.image ? <img src={dish.image} alt={dish.name} /> : <div className="placeholder">No Image</div>}
      <button onClick={() => isSelected ? onRemoveDish(dish.id) : onAddDish(dish.id)}>
        {isSelected ? 'Remove' : 'Add'}
      </button>
      <button onClick={() => onViewIngredients(dish)}>Ingredients</button>
    </div>
  );
}

export default DishCard;
