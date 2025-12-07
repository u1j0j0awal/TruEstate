import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout.jsx';
import { SearchBar } from './components/SearchBar.jsx';
import { FiltersPanel } from './components/FiltersPanel.jsx';
import { SortBar } from './components/SortBar.jsx';
import { TransactionsTable } from './components/TransactionsTable.jsx';
import { Pagination } from './components/Pagination.jsx';
import { fetchSales } from './services/api.js';
import { buildQueryString } from './utils/buildQueryString.js';

export default function App() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [gender, setGender] = useState('');
  const [ageMin, setAgeMin] = useState('');
  const [ageMax, setAgeMax] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [tags, setTags] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);

        const query = buildQueryString({
          search,
          region,
          gender,
          ageMin,
          ageMax,
          productCategory,
          paymentMethod,
          tags,
          dateFrom,
          dateTo,
          sortBy,
          sortOrder,
          page,
          limit: 10
        });

        const res = await fetchSales(query);
        setData(res);
      } catch (err) {
        console.error(err);
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [
    search,
    region,
    gender,
    ageMin,
    ageMax,
    productCategory,
    paymentMethod,
    tags,
    dateFrom,
    dateTo,
    sortBy,
    sortOrder,
    page
  ]);

  function handleClearFilters() {
    setRegion('');
    setGender('');
    setAgeMin('');
    setAgeMax('');
    setProductCategory('');
    setPaymentMethod('');
    setTags('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  }

  function handleSearchChange(val) {
    setSearch(val);
    setPage(1);
  }

  function handlePageChange(newPage) {
    setPage(newPage);
  }

  const header = <SearchBar value={search} onChange={handleSearchChange} />;

  const sidebar = (
    <FiltersPanel
      region={region}
      setRegion={val => { setRegion(val); setPage(1); }}
      gender={gender}
      setGender={val => { setGender(val); setPage(1); }}
      ageMin={ageMin}
      ageMax={ageMax}
      setAgeMin={val => { setAgeMin(val); setPage(1); }}
      setAgeMax={val => { setAgeMax(val); setPage(1); }}
      productCategory={productCategory}
      setProductCategory={val => { setProductCategory(val); setPage(1); }}
      paymentMethod={paymentMethod}
      setPaymentMethod={val => { setPaymentMethod(val); setPage(1); }}
      tags={tags}
      setTags={val => { setTags(val); setPage(1); }}
      dateFrom={dateFrom}
      dateTo={dateTo}
      setDateFrom={val => { setDateFrom(val); setPage(1); }}
      setDateTo={val => { setDateTo(val); setPage(1); }}
      onClear={handleClearFilters}
    />
  );

  const main = (
    <>
      <SortBar
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortByChange={val => { setSortBy(val); setPage(1); }}
        onSortOrderChange={val => { setSortOrder(val); setPage(1); }}
      />

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}

      {!loading && !error && <TransactionsTable items={data.items} />}

      <Pagination
        page={data.page || page}
        totalPages={data.totalPages || 1}
        onPageChange={handlePageChange}
      />
    </>
  );

  const footer = (
    <div>
      Showing {data.items?.length || 0} of {data.total || 0} records
    </div>
  );

  return <Layout sidebar={sidebar} header={header} main={main} footer={footer} />;
}
