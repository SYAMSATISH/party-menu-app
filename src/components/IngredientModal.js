import React from 'react';

function IngredientModal({ dish, onClose }) {
  if (!dish) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{dish.name}</h2>
        <p>{dish.description}</p>
        <ul>
          {dish.ingredients.map((ing, index) => (
            <li key={index}>{ing.name}: {ing.quantity}</li>
          ))}
        </ul>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default IngredientModal;
