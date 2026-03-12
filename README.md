# Patient Directory

A full-featured Next.js patient management dashboard built for the PrudentBit Frontend Assignment. It displays 1,000 patient records with search, filter, sort, and dual-view (table + card) capabilities.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS**
- **Lucide React** (icons)

## Features

- **Table View** — row-based layout with sortable columns matching Figma
- **Card View** — 4-column grid with color-coded cards matching Figma
- **Search** — debounced full-text search across name, ID, email, address, condition (400ms)
- **Filter** — filter by one or multiple medical issue types with active filter chips
- **Sort** — sort by ID, Name, Age, Medical Issue in ascending or descending order
- **Pagination** — server-side pagination with 10 patients per page
- **Loading states** — skeleton loaders for both table and card views
- **Error handling** — graceful error messages with retry
- **API Route** — local `/api/patients` endpoint with pagination, search, filter, sort params

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## API Endpoint

`GET /api/patients`

| Query Param | Type | Default | Description |
|---|---|---|---|
| `page` | number | 1 | Page number |
| `limit` | number | 10 | Items per page (max 100) |
| `search` | string | — | Full-text search |
| `medical_issue` | string (repeatable) | — | Filter by condition |
| `sort_by` | string | `patient_id` | Field to sort by |
| `sort_order` | `asc` \| `desc` | `asc` | Sort direction |

**Example:**
```
GET /api/patients?page=2&limit=10&search=fever&sort_by=age&sort_order=desc
```

**Response:**
```json
{
  "data": [ ...patients ],
  "total": 42,
  "page": 2,
  "limit": 10,
  "totalPages": 5
}
```

## Project Structure

```
patient-directory/
├── app/
│   ├── api/patients/route.ts   # API endpoint
│   ├── components/
│   │   ├── PatientDirectory.tsx # Main page component
│   │   ├── TableView.tsx        # Row-based view
│   │   ├── CardView.tsx         # Card grid view
│   │   ├── Avatar.tsx           # Patient avatar with fallback
│   │   ├── MedicalBadge.tsx     # Color-coded condition badge
│   │   ├── Pagination.tsx       # Page navigation
│   │   └── FilterPanel.tsx      # Filter dropdown
│   ├── hooks/
│   │   └── usePatientData.ts    # Data fetching hook with debounce
│   ├── types/index.ts           # TypeScript types
│   ├── utils/badgeStyles.ts     # Medical issue color mapping
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── data/
    └── MOCK_DATA.json           # 1,000 patient records
```

## Architectural Decisions

- **Local API with in-memory cache**: The JSON file is read once and cached in memory so subsequent requests are fast.
- **Debounced search**: 400ms debounce prevents an API call on every keystroke.
- **Abort controller**: Each fetch is cancelled if a new one fires, avoiding stale results.
- **Skeleton loaders**: Both views show shape-matching skeletons while data loads.
- **Avatar fallback**: Colorful initials-based avatars when the photo URL fails or is null.
- **Strict TypeScript**: All data shapes are typed; no `any` usage.

## Deployment

Deploy with zero config on Vercel:

```bash
npx vercel
```
