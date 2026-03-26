import React from 'react';

// Functional component - works in both React 17 and 18
function Header({ bookCount, onSearch }) {
  return (
    <header>
      <h1>Bookstore ({bookCount} books)</h1>
      <input
        type="text"
        placeholder="Search books..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </header>
  );
}

export default Header;
