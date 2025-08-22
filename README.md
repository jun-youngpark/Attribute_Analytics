# AI Product Data Verification Platform

This project is a web-based platform designed to streamline the verification of AI product data. It provides a user-friendly interface for tasks such as attribute verification and category verification.

<img width="1900" height="1721" alt="deiteo-bunryu-seobiseu-763184996121 asia-northeast3 run app_" src="https://github.com/user-attachments/assets/761395e2-7131-4b3e-9a3a-357825446f9d" />

## ✨ Features

-   **Dashboard:** Provides an overview of the data verification status.
-   **Attribute Verification:** A dedicated page to verify product attributes.
-   **Category Verification:** A dedicated page to verify product categories.
-   **User Authentication:** Secure login functionality.
-   **Database Migration:** Uses Drizzle ORM for database schema management and migrations.

## 🛠️ Tech Stack

-   **Frontend:**
    -   React
    -   TypeScript
    -   Vite
    -   Tailwind CSS
    -   Shadcn/ui
    -   wouter (for routing)
    -   TanStack Query (for data fetching)
-   **Backend:**
    -   Node.js
    -   Express
    -   TypeScript
    -   tsx
-   **Database:**
    -   PostgreSQL
    -   Drizzle ORM
-   **Deployment:**
    -   Docker
    -   Google Cloud Run

## 🚀 Getting Started

### Prerequisites

-   Node.js (v20 or later)
-   npm
-   Docker
-   Access to a PostgreSQL database

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd deiteo-bunryu-seobiseu
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and add the necessary environment variables. You can use the `.env.example` file as a template.
    ```bash
    cp .env.example .env
    ```
    Update the `DATABASE_URL` in the `.env` file with your PostgreSQL connection string.

### Running the application

1.  **Apply database migrations:**
    ```bash
    npm run db:push
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 📜 Scripts

-   `npm run dev`: Starts the development server for both frontend and backend.
-   `npm run build`: Builds the frontend and backend for production.
-   `npm run start`: Starts the production server.
-   `npm run db:push`: Pushes the Drizzle schema to the database.
-   `npm run db:migrate`: Runs database migrations.

## ☁️ Deployment

This project is configured for deployment using Docker and Google Cloud Run. The `Dockerfile`, `cloudbuild.yaml`, and `cloud-run.yaml` files are included for this purpose. Refer to the `DEPLOY_WITH_DB_GUIDE.md` for detailed deployment instructions.
