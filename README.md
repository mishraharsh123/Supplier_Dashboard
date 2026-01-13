# Supplier Comparison Dashboard

## Overview

This project is a React-based UI that analyzes supplier quotes from a CSV Bill of Materials file. It focuses on correctness, clean separation of concerns, and extensibility, aligned with a production-quality UI mindset.

The application has **two screens**:

1. **CSV Upload** – validates and parses the file
2. **Supplier Analysis Table** – visualizes data with heatmaps and advanced table controls

---

## Tech Stack

* **React / Next.js (App Router)**
* **Tailwind CSS** for consistent, readable UI
* **Custom Hooks** for reusable logic
* **Lucide Icons** for lightweight visuals

---

## How It Works

### 1. CSV Upload & Parsing

* Users upload a `.csv` file with predefined headers
* File is read using `FileReader`
* Parsing is handled by a dedicated `parseCSV` utility
* Basic validation is performed (file type, empty data, malformed rows)

### 2. Data Rendering

* Parsed data is passed to the table page via state
* Columns are derived dynamically from CSV headers
* Data rendering is fully data-driven (no hardcoded columns)

---

## Core Features (Mapped to Assignment)

### Heat Map per Row

* Supplier rate columns are detected dynamically
* For each row:

  * **Minimum rate → Green**
  * **Maximum rate → Red**
  * Values in between are interpolated (green → yellow → red)
* Color calculation is isolated in a utility function

### Percentage Difference

* Each supplier rate shows % difference vs **Estimated Rate**
* Calculated using a pure utility function
* Handles invalid or missing values safely

### Column Freezing (Excel-like)

* User selects a column index
* All columns before it become sticky during horizontal scroll
* Implemented via CSS `position: sticky` with calculated offsets

### Column Sorting

* Click on any column header to sort
* Cycles through: **ascending → descending → reset**
* Sorting logic lives in a reusable `useTableSort` hook

### Column Show / Hide

* Users can toggle column visibility
* State managed via `useColumnVisibility` hook
* Visible columns are derived via memoization

---

## Code Structure & Ownership

* **Components** focus only on rendering
* **Hooks** encapsulate stateful logic (sorting, visibility)
* **Utils** handle calculations (CSV parsing, heatmap, percentages)
* Minimal prop drilling and clear boundaries

---

## Edge Cases Handled

* Empty or invalid CSV files
* Missing supplier rates
* Zero or missing estimated rate
* Non-numeric values in rate columns
* ESC / outside click handling for dropdowns

---

## UX Considerations

* Sticky headers for large datasets
* Clear visual contrast in heatmap colors
* Discoverable controls (freeze, sort, hide)
* Graceful empty and error states

---

## Assumptions

* CSV is comma-separated and reasonably well-formed
* Supplier columns follow a predictable naming pattern
* Dataset size is moderate (approach is still scalable)

---

## What I’d Improve Next

* Add TypeScript for stronger type safety
* Virtualized rows for very large datasets
* Persist column preferences (freeze / visibility)
* Keyboard navigation for table controls
* Unit tests for utilities and hooks

---

## Running the Project Locally

### Prerequisites

* Node.js (v18 or later recommended)
* npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone <your-repository-url>

# 2. Move into the project directory
cd supplier-comparison-dashboard

# 3. Install dependencies
npm install
# or
yarn install

# 4. Start the development server
npm run dev
# or
yarn dev
```

### Access the App

* Open your browser and navigate to:

  ```
  http://localhost:3000
  ```

The app will start with the **CSV Upload** screen. After uploading a valid CSV file, you’ll be redirected to the **Supplier Analysis Table**.

---

**Goal:** Build a UI I’d be comfortable owning in production — correct, readable, and extensible.
