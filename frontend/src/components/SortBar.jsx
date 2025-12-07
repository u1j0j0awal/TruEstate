import React from 'react';

export function SortBar({ sortBy, sortOrder, onSortByChange, onSortOrderChange }) {
  return (
    <div className="sort-bar">
      <label>
        Sort by
        <select value={sortBy} onChange={e => onSortByChange(e.target.value)}>
          <option value="date">Date (Newest)</option>
          <option value="quantity">Quantity</option>
          <option value="customerName">Customer Name (A–Z)</option>
        </select>
      </label>

      <label>
        Order
        <select value={sortOrder} onChange={e => onSortOrderChange(e.target.value)}>
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </label>
    </div>
  );
}
