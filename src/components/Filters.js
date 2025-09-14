import React from 'react';

const categories = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];

function Filters({ activeCategory, onCategoryChange, searchTerm, onSearchChange, vegOnly, onVegOnlyChange }) {
  return (
    <div className="filters">
      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={activeCategory === cat ? 'active' : ''}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Search dishes..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={vegOnly}
          onChange={() => onVegOnlyChange(!vegOnly)}
        />
        Veg Only
      </label>
    </div>
  );
}

export default Filters;
