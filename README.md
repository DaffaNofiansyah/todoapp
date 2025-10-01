# Full-Stack To-Do List Application

A simple and responsive To-Do List web application built with Next.js, Express.js, and PostgreSQL

!

## Features

- **Create Tasks**
- **Read Tasks**
- **Update Tasks**
- **Delete Tasks**
- **Mark as Complete**
- **Responsive Design**

## Features

- **Next.js**
- **Express.js**
- **PostgreSQL**
- **RESTful API**

## Prerequisites

## Features

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/download/)

## Getting Started

### 1. Clone th Repository

```bash
git clone https://github.com/DaffaNofiansyah/todoapp.git
cd todoapp
```

### 2. Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Set up your PostgreSQL database:
    - Create a database (e.g., 'todoapp'),
    - Run the following SQL command to create the `tasks` table:
      ```sql
      CREATE TABLE tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        is_completed BOOLEAN DEFAULT FALSE
      );
      ```
4.  Create a `.env` file in the `backend` directory and add your database credentials:
    ```env
    DB_USER=your_postgres_user
    DB_HOST=localhost
    DB_DATABASE=your_postgres_database
    DB_PASSWORD=your postgres_password
    DB_PORT=5432
    DB_PORT=5000
    ```
5.  Start the backend server:
    ```bash
    node server.js
    ```
    The API will be running at `http://localhost:5000`

### 3. Frontend Setup

1.  Open a **new terminal** and navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Start the frontend development server:
    ```bash
    npm run dev
    ```
4.  Open your browser and navigate to `http://localhost:3000`

## API Endpoints

| Method  | Endpoint      | Description                           |
| ------- | ------------- | ------------------------------------- |
| `GET`   | '/tasks'      | Retrieves a list of all tasks.        |
| `GET`   | '/tasks/:id'  | Retrieves a single task by its ID.    |
| `POST`  | '/tasks'      | Creates a new task.                   |
| `PUT`   | '/tasks/:id'  | Updates an existing task by its ID.   |
| `DELETE`| '/tasks/:id'  | Deletes a task by its ID.             |