# TruEstate Retail Sales Management System – Architecture

## Backend Architecture

- **Tech Stack**: Node.js, Express.js, csv-parse
- **Entry Point**: `backend/src/index.js`
- **Layers**:
  - `routes/` – Define HTTP routes (`/api/sales`).
  - `controllers/` – Parse request, call services, shape response.
  - `services/` – Business logic: search, filters, sorting, pagination.
  - `utils/` – Helper functions for query parsing.
  - `data/` – CSV dataset loader (`sales_sample.csv`).

### Data Flow

`Client` → `Express Route (/api/sales)` → `Controller` → `Service (querySales)` → filtered + paginated dataset → `JSON Response`.

All filtering, searching, and sorting is implemented once inside the service layer to avoid duplicate logic.

## Frontend Architecture

- **Tech Stack**: React, Vite, Fetch API
- **Entry Point**: `frontend/src/main.jsx`
- **Main Page**: `App.jsx` – orchestrates search, filters, sorting, and pagination state.

### Frontend Folders

- `components/`
  - `SearchBar.jsx`
  - `FiltersPanel.jsx`
  - `SortBar.jsx`
  - `TransactionsTable.jsx`
  - `Pagination.jsx`
  - `Layout.jsx`
- `services/`
  - `api.js` – thin wrapper around `fetch` for the sales API.
- `utils/`
  - `buildQueryString.js` – prepares URL query params from state.
- `styles/`
  - `global.css` – basic layout styling.

### UI Structure (per Figma)

- Top: **Search Bar**
- Left: **Filter Panel**
- Right: **Transaction Table** with header actions
- Above table: **Sorting Dropdown**
- Bottom: **Pagination controls**

## Module Responsibilities

- **Backend `querySales` service**:
  - Accepts normalized parameters (search, multi-select arrays, ranges, sort, pagination).
  - Applies search across customer name and phone.
  - Applies filters on region, gender, age, product category, tags, payment method, and date range.
  - Sorts on date (default), quantity, or customer name.
  - Returns paginated result with total counts.

- **Frontend App State**:
  - Holds current search text, filter selections, sort selection, and page number.
  - On any change, rebuilds the query string and requests `/api/sales`.
  - Renders resulting records and pagination summary.

This design cleanly separates concerns and mirrors production-grade full-stack applications.
