import React from 'react';

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button onClick={toggleTheme}>
      {theme === 'light' ? 'Dark' : 'Light'}
    </button>
  );
}

export default React.memo(ThemeToggle);
