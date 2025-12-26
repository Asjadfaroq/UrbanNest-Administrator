# UrbanNest Administrator

UrbanNest Administrator is a comprehensive dashboard for managing the UrbanNest real estate platform. It provides tools for administrators to oversee buyers, sellers, property listings, and platform analytics.

## Project Structure

```text
.
├── start-applications.sh      # Unified start script
├── urbannest-api/             # Backend API (Node.js & Express)
│   ├── server.js              # Server entry point
│   └── package.json           # Backend dependencies
└── urbannest-web/             # Frontend Web Application (React & Vite)
    ├── public/                # Static assets
    ├── src/
    │   ├── assets/            # Images and styles
    │   ├── components/        # Reusable UI components (Header, SideNav, etc.)
    │   ├── config/            # Theme configuration
    │   ├── containers/        # Main page containers (Dashboard, Analytics, Users)
    │   ├── Pages/             # Standalone pages (Login)
    │   ├── Router/            # Navigation routing
    │   ├── App.jsx            # Main app component
    │   └── main.jsx           # React entry point
    ├── vite.config.js         # Vite configuration
    └── package.json           # Frontend dependencies
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation & Running

1.  **Quick Start**:
    You can start both the web and API services simultaneously using the provided script:
    ```bash
    ./start-applications.sh
    ```

2.  **Manual Setup**:
    
    *Web Client*:
    ```bash
    cd urbannest-web
    npm install
    npm run dev
    ```

    *API Server*:
    ```bash
    cd urbannest-api
    npm install
    npm run dev
    ```

## Features

- **Dashboard**: Real-time overview of platform metrics.
- **User Management**: Manage Buyers and Sellers.
- **Property Management**: View and add property listings.
- **Analytics**: Visual data representation using Chart.js.

## License

This project is licensed under the terms of the MIT License.
