
import React from 'react';

function Search({ id, setId, rechercher }) {
  return (
    <div className="search">
      <input
        type="number"
        placeholder="Product ID..."
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <button onClick={rechercher}>
        Rechercher
      </button>
    </div>
  );
}

export default Search;
