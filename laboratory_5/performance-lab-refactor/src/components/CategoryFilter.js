import React from 'react';

const categories = ['All', 'Electronics', 'Education'];

function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  return (
    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
    >
      {categories.map(category => (
        <option key={category} value={category}>{category}</option>
      ))}
    </select>
  );
}

export default React.memo(CategoryFilter);
