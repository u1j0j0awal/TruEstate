import React from 'react';

export function TransactionsTable({ items }) {
  if (!items || items.length === 0) {
    return <div className="no-results">No records found.</div>;
  }

  return (
    <table className="transactions-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Customer</th>
          <th>Phone</th>
          <th>Region</th>
          <th>Product</th>
          <th>Category</th>
          <th>Quantity</th>
          <th>Final Amount</th>
          <th>Payment</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {items.map(row => (
          <tr key={row.id}>
            <td>{row.date}</td>
            <td>{row.customerName}</td>
            <td>{row.phoneNumber}</td>
            <td>{row.customerRegion}</td>
            <td>{row.productName}</td>
            <td>{row.productCategory}</td>
            <td>{row.quantity}</td>
            <td>{row.finalAmount}</td>
            <td>{row.paymentMethod}</td>
            <td>{row.orderStatus}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
