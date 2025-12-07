import React from 'react';

export function FiltersPanel({
  region,
  setRegion,
  gender,
  setGender,
  ageMin,
  ageMax,
  setAgeMin,
  setAgeMax,
  productCategory,
  setProductCategory,
  paymentMethod,
  setPaymentMethod,
  tags,
  setTags,
  dateFrom,
  dateTo,
  setDateFrom,
  setDateTo,
  onClear
}) {
  return (
    <div className="filters-panel">
      <h2>Filters</h2>

      <label>
        Region
        <select value={region} onChange={e => setRegion(e.target.value)}>
          <option value="">All</option>
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="East">East</option>
          <option value="West">West</option>
        </select>
      </label>

      <label>
        Gender
        <select value={gender} onChange={e => setGender(e.target.value)}>
          <option value="">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </label>

      <label>
        Age Min
        <input
          type="number"
          value={ageMin}
          onChange={e => setAgeMin(e.target.value)}
          placeholder="min"
        />
      </label>

      <label>
        Age Max
        <input
          type="number"
          value={ageMax}
          onChange={e => setAgeMax(e.target.value)}
          placeholder="max"
        />
      </label>

      <label>
        Product Category
        <select
          value={productCategory}
          onChange={e => setProductCategory(e.target.value)}
        >
          <option value="">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Home Appliance">Home Appliance</option>
          <option value="Fashion">Fashion</option>
        </select>
      </label>

      <label>
        Payment Method
        <select
          value={paymentMethod}
          onChange={e => setPaymentMethod(e.target.value)}
        >
          <option value="">All</option>
          <option value="Cash">Cash</option>
          <option value="UPI">UPI</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Debit Card">Debit Card</option>
        </select>
      </label>

      <label>
        Tags (comma-separated)
        <input
          type="text"
          value={tags}
          onChange={e => setTags(e.target.value)}
          placeholder="e.g. phone, music"
        />
      </label>

      <label>
        Date From
        <input
          type="date"
          value={dateFrom}
          onChange={e => setDateFrom(e.target.value)}
        />
      </label>

      <label>
        Date To
        <input
          type="date"
          value={dateTo}
          onChange={e => setDateTo(e.target.value)}
        />
      </label>

      <button type="button" className="btn-secondary" onClick={onClear}>
        Clear Filters
      </button>
    </div>
  );
}
