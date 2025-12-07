const { querySales } = require('../services/salesService');
const { parseMultiSelect, parseNumber, parseDate } = require('../utils/queryParsers');

function getSales(req, res, next) {
  try {
    const {
      search,
      region,
      gender,
      ageMin,
      ageMax,
      productCategory,
      tags,
      paymentMethod,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      page,
      limit
    } = req.query;

    const params = {
      search: search ? String(search) : null,
      regions: parseMultiSelect(region),
      genders: parseMultiSelect(gender),
      ageMin: parseNumber(ageMin),
      ageMax: parseNumber(ageMax),
      productCategories: parseMultiSelect(productCategory),
      tags: parseMultiSelect(tags),
      paymentMethods: parseMultiSelect(paymentMethod),
      dateFrom: parseDate(dateFrom),
      dateTo: parseDate(dateTo),
      sortBy: sortBy || 'date',
      sortOrder: sortOrder === 'asc' ? 'asc' : 'desc',
      page: parseNumber(page) || 1,
      limit: parseNumber(limit) || 10
    };

    const result = querySales(params);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSales
};
