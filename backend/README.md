# Backend – TruEstate Retail Sales API

## Setup

```bash
cd backend
npm install
npm run dev
```

The API will run on `http://localhost:4000` by default.

### Main Endpoint

- `GET /api/sales` – Returns paginated, filtered, and sorted sales records.

Query parameters:

- `search`: full-text search on customer name or phone
- `region`: comma-separated list of regions
- `gender`: comma-separated list of genders
- `ageMin`, `ageMax`: numeric age range
- `productCategory`: comma-separated product categories
- `tags`: comma-separated tags
- `paymentMethod`: comma-separated payment methods
- `dateFrom`, `dateTo`: ISO dates (YYYY-MM-DD)
- `sortBy`: `date` | `quantity` | `customerName`
- `sortOrder`: `asc` | `desc`
- `page`: page number (1-based)
- `limit`: items per page (default 10)
```json
{
  "items": [ ... ],
  "page": 1,
  "limit": 10,
  "total": 42,
  "totalPages": 5
}
```
