const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

let SALES_DATA = [];

function loadData() {
  try {
    const csvPath = path.join(__dirname, '..', 'data', 'sales_sample.csv');
    const csvContent = fs.readFileSync(csvPath, 'utf-8');
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true
    });

    SALES_DATA = records.map((r, index) => ({
      id: index + 1,
      customerId: r['Customer ID'],
      customerName: r['Customer Name'],
      phoneNumber: r['Phone Number'],
      gender: r['Gender'],
      age: r['Age'] ? Number(r['Age']) : null,
      customerRegion: r['Customer Region'],
      customerType: r['Customer Type'],
      productId: r['Product ID'],
      productName: r['Product Name'],
      brand: r['Brand'],
      productCategory: r['Product Category'],
      tags: r['Tags'],
      quantity: r['Quantity'] ? Number(r['Quantity']) : 0,
      pricePerUnit: r['Price per Unit'] ? Number(r['Price per Unit']) : 0,
      discountPercentage: r['Discount Percentage'] ? Number(r['Discount Percentage']) : 0,
      totalAmount: r['Total Amount'] ? Number(r['Total Amount']) : 0,
      finalAmount: r['Final Amount'] ? Number(r['Final Amount']) : 0,
      date: r['Date'],
      paymentMethod: r['Payment Method'],
      orderStatus: r['Order Status'],
      deliveryType: r['Delivery Type'],
      storeId: r['Store ID'],
      storeLocation: r['Store Location'],
      salespersonId: r['Salesperson ID'],
      employeeName: r['Employee Name']
    }));

    console.log(`Loaded ${SALES_DATA.length} rows from sample dataset.`);
  } catch (err) {
    console.error('Failed to load CSV data:', err.message);
    SALES_DATA = [];
  }
}

loadData();

function querySales(params) {
  const {
    search,
    regions,
    genders,
    ageMin,
    ageMax,
    productCategories,
    tags,
    paymentMethods,
    dateFrom,
    dateTo,
    sortBy = 'date',
    sortOrder = 'desc',
    page = 1,
    limit = 10
  } = params;

  let results = [...SALES_DATA];

  // Search
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(r => {
      return (
        (r.customerName && r.customerName.toLowerCase().includes(q)) ||
        (r.phoneNumber && r.phoneNumber.toLowerCase().includes(q))
      );
    });
  }

  // Filters
  if (regions && regions.length > 0) {
    const set = new Set(regions.map(v => v.toLowerCase()));
    results = results.filter(r => r.customerRegion && set.has(r.customerRegion.toLowerCase()));
  }

  if (genders && genders.length > 0) {
    const set = new Set(genders.map(v => v.toLowerCase()));
    results = results.filter(r => r.gender && set.has(r.gender.toLowerCase()));
  }

  if (ageMin !== null || ageMax !== null) {
    results = results.filter(r => {
      if (r.age === null || Number.isNaN(r.age)) return false;
      if (ageMin !== null && r.age < ageMin) return false;
      if (ageMax !== null && r.age > ageMax) return false;
      return true;
    });
  }

  if (productCategories && productCategories.length > 0) {
    const set = new Set(productCategories.map(v => v.toLowerCase()));
    results = results.filter(
      r => r.productCategory && set.has(r.productCategory.toLowerCase())
    );
  }

  if (tags && tags.length > 0) {
    const lowered = tags.map(t => t.toLowerCase());
    results = results.filter(r => {
      if (!r.tags) return false;
      const rowTags = String(r.tags).toLowerCase();
      return lowered.some(tag => rowTags.includes(tag));
    });
  }

  if (paymentMethods && paymentMethods.length > 0) {
    const set = new Set(paymentMethods.map(v => v.toLowerCase()));
    results = results.filter(
      r => r.paymentMethod && set.has(r.paymentMethod.toLowerCase())
    );
  }

  if (dateFrom || dateTo) {
    const fromTime = dateFrom ? dateFrom.getTime() : null;
    const toTime = dateTo ? dateTo.getTime() : null;
    results = results.filter(r => {
      if (!r.date) return false;
      const t = new Date(r.date).getTime();
      if (isNaN(t)) return false;
      if (fromTime !== null && t < fromTime) return false;
      if (toTime !== null && t > toTime) return false;
      return true;
    });
  }

  // Sorting
  const factor = sortOrder === 'asc' ? 1 : -1;
  results.sort((a, b) => {
    let av, bv;

    switch (sortBy) {
      case 'quantity':
        av = a.quantity || 0;
        bv = b.quantity || 0;
        break;
      case 'customerName':
        av = (a.customerName || '').toLowerCase();
        bv = (b.customerName || '').toLowerCase();
        break;
      case 'date':
      default:
        av = new Date(a.date).getTime() || 0;
        bv = new Date(b.date).getTime() || 0;
        break;
    }

    if (av < bv) return -1 * factor;
    if (av > bv) return 1 * factor;
    return 0;
  });

  // Pagination
  const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 10;
  const safePage = Number.isFinite(page) && page > 0 ? page : 1;

  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const start = (safePage - 1) * safeLimit;
  const paged = results.slice(start, start + safeLimit);

  return {
    items: paged,
    page: safePage,
    limit: safeLimit,
    total,
    totalPages
  };
}

module.exports = {
  querySales
};
