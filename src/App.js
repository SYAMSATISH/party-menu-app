import React, { useState } from 'react';
import { dishes } from './data/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientModal from './components/IngredientModal';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('STARTER');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);

  // Filter dishes based on category, search, and veg filter
  const filteredDishes = dishes.filter(dish => 
    dish.mealType === selectedCategory &&
    dish.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (!vegOnly || dish.type === 'VEG')
  );

  const handleAddDish = (id) => {
    setSelectedDishes([...selectedDishes, id]);
  };

  const handleRemoveDish = (id) => {
    setSelectedDishes(selectedDishes.filter(dishId => dishId !== id));
  };

  const handleViewIngredients = (dish) => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setCurrentDish(null);
    setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      <h1>Party Menu Selection</h1>
      <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
        selectedDishes={selectedDishes}
      />
      <DishList
        dishes={filteredDishes}
        onAddDish={handleAddDish}
        onRemoveDish={handleRemoveDish}
        selectedDishes={selectedDishes}
        onViewIngredients={handleViewIngredients}
      />
      <div className="summary">
        <p>Total Selected Dishes: {selectedDishes.length}</p>
        <button>Continue</button>
      </div>
      {isModalOpen && <IngredientModal dish={currentDish} onClose={handleCloseModal} />}
    </div>
  );
}

export default App;
