# Flight

A modern, responsive flight administration dashboard designed to help administrators monitor airline operations, booking performance, ticketing activities, agency networks, and financial records through a centralized interface.

## Features

### 1. Dashboard

- **Exception Monitoring** – Monitor paid bookings without issued tickets and bookings requiring follow-up.
- **Sales & Volume** – View total sales and booking statistics.
- **Payment Status** – Track paid and pending bookings.
- **Route Scope** – Monitor domestic and international bookings.
- **Parent Agency Management** – View total parent agencies and their account statuses.
- **Sub-agent Management** – Monitor registered sub-agents and their account statuses.
- **Status Breakdown** – View agency statistics categorized by active, inactive, pending, and suspended statuses.
- **Agency Filtering** – Filter sub-agent information by parent agency.

### 2. Finance Records & Reports

- **Credit Ledger** – View credit transactions, balances, references, and transaction statuses.
- **Credit Change Logs** – Track changes to credit balances and review their history.
- **Sales Records** – Review sales transactions and related booking information.
- **Search & Filtering** – Find records using available filters and search criteria.
- **Pagination** – Navigate through financial records efficiently.
- **Data Export** – Export supported financial records to CSV.

### 3. User Interface

- Dark-themed administrative interface.
- Responsive dashboard layout.
- Reusable and modular components.
- Consistent typography, spacing, and card styling.
- Interactive navigation and controls.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js | React framework and application routing |
| React | Component-based user interface |
| TypeScript | Static typing and maintainable code |
| Tailwind CSS | Responsive styling and layout |
| Lucide React | Interface icons |

### Folder Responsibilities

- **app/** – Defines application routes, layouts, and global styles.
- **components/** – Contains reusable dashboard, finance, layout, and UI components.
- **data/** – Stores dashboard metrics and financial demonstration data.
- **lib/** – Contains shared utility functions and application logic.
- **types/** – Defines TypeScript interfaces and types.
- **public/** – Stores static assets such as images and icons.
