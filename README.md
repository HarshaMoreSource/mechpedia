# Mechpedia - Military Vehicle Archive

Mechpedia is a full-stack web development project that provides a simple military vehicle archive. The project allows users to view, search, filter, add, update, and delete military vehicle records. It was built as a learning project to practice frontend development, backend API development, PostgreSQL database integration, authentication, environment variables, and GitHub project management.

The goal of this project is to demonstrate how a complete web application works from frontend to backend. The frontend displays vehicle information to the user, the backend handles API requests, and PostgreSQL stores the actual vehicle data. The project also includes a basic login system using JSON Web Tokens so that only authenticated users can perform protected actions like adding, updating, or deleting vehicles.

---

## Project Overview

Mechpedia is a military vehicle archive website focused on storing and displaying information about different types of military vehicles such as tanks, aircraft, aircraft carriers, and drones.

The application includes multiple frontend pages such as Home, Vehicles, About, and Contact. The Vehicles page connects to an Express backend API, which retrieves vehicle records from a PostgreSQL database. Users can search and filter vehicles based on name, country, type, category, era, and year.

This project was built to understand important full-stack concepts through one practical project instead of only learning theory. It covers the full development flow from creating static pages to building REST APIs, connecting to a database, protecting routes with authentication, and uploading the project to GitHub.

---

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript
* DOM Manipulation
* Fetch API
* Live Server

### Backend

* Node.js
* Express.js
* REST API routing
* Middleware
* CORS
* JSON request handling

### Database

* PostgreSQL
* pgAdmin 4
* SQL queries
* Node PostgreSQL package: `pg`

### Authentication

* bcrypt
* jsonwebtoken
* JWT-based protected routes
* Authorization Bearer tokens

### Development Tools

* Visual Studio Code
* Thunder Client
* Git
* GitHub
* PowerShell

---

## Features

### Frontend Features

* Multi-page website structure
* Home page with project introduction
* Vehicles page with dynamic vehicle cards
* About page
* Contact page
* Search functionality
* Filter functionality
* Sort functionality
* Vehicle count display
* Vehicle details section
* Add vehicle form connected to backend API
* Responsive layout using CSS

### Backend Features

* Express server setup
* REST API routes for vehicles
* Route organization using separate route files
* PostgreSQL database connection
* Full CRUD operations
* JSON request and response handling
* Error handling
* Authentication routes for register and login
* Protected POST, PUT, and DELETE vehicle routes

### Database Features

* PostgreSQL database named `mechpedia`
* `vehicles` table for storing military vehicle records
* `users` table for storing registered users
* Auto-generated IDs using `SERIAL PRIMARY KEY`
* SQL queries for selecting, inserting, updating, and deleting records

### Authentication Features

* User registration
* Password hashing using bcrypt
* User login
* JWT token generation
* Protected routes using authentication middleware
* Bearer token authorization in Thunder Client

---

## Backend API Routes

### Vehicle Routes

Base URL:

```text
http://localhost:3000/api/vehicles
```

### Get All Vehicles

```http
GET /api/vehicles
```

Returns all vehicles from the PostgreSQL database.

### Get Vehicle by ID

```http
GET /api/vehicles/:id
```

Returns one vehicle based on its ID.

Example:

```text
http://localhost:3000/api/vehicles/1
```

### Add New Vehicle

```http
POST /api/vehicles
```

This route is protected and requires a valid JWT token.

Example JSON body:

```json
{
  "name": "Merkava IV",
  "country": "Israel",
  "type": "Main Battle Tank",
  "category": "tank",
  "era": "modern",
  "year": 2004,
  "description": "The Merkava IV is a modern Israeli main battle tank."
}
```

### Update Vehicle

```http
PUT /api/vehicles/:id
```

This route is protected and requires a valid JWT token.

Example JSON body:

```json
{
  "name": "M1 Abrams Updated",
  "country": "United States",
  "type": "Main Battle Tank",
  "category": "tank",
  "era": "modern",
  "year": 1980,
  "description": "Updated PostgreSQL record for M1 Abrams."
}
```

### Delete Vehicle

```http
DELETE /api/vehicles/:id
```

This route is protected and requires a valid JWT token.

---

## Authentication API Routes

Base URL:

```text
http://localhost:3000/api/auth
```

### Register User

```http
POST /api/auth/register
```

Example JSON body:

```json
{
  "username": "harsha",
  "password": "test123"
}
```

This route creates a new user and stores the password as a hashed value in PostgreSQL.

### Login User

```http
POST /api/auth/login
```

Example JSON body:

```json
{
  "username": "harsha",
  "password": "test123"
}
```

Expected response:

```json
{
  "message": "Login successful",
  "token": "jwt_token_here"
}
```

The token can be copied and used in Thunder Client under the Auth tab as a Bearer Token.

---

## Database

This project uses PostgreSQL as the database.

### Database Name

```text
mechpedia
```

### Vehicles Table

```sql
CREATE TABLE vehicles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    type VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    era VARCHAR(100) NOT NULL,
    year INTEGER NOT NULL,
    description TEXT NOT NULL
);
```

### Users Table

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL
);
```

The `vehicles` table stores military vehicle data, and the `users` table stores login information. Passwords are stored as hashed values instead of plain text.

---

## Environment Variables

The project uses a `.env` file to store private configuration values.

Example `.env` file:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=mechpedia
DB_PASSWORD=your_postgresql_password
DB_PORT=5432
JWT_SECRET=my_secret_key
```

The `.env` file is not uploaded to GitHub because it is listed in `.gitignore`.

This protects sensitive information such as database passwords and JWT secret keys.

---

## How to Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/HarshaMoreSource/mechpedia.git
```

### 2. Open the Project Folder

```bash
cd mechpedia
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Create `.env` File

Inside the `server` folder, create a `.env` file and add:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=mechpedia
DB_PASSWORD=your_postgresql_password
DB_PORT=5432
JWT_SECRET=my_secret_key
```

### 5. Set Up PostgreSQL Database

Create a PostgreSQL database named:

```text
mechpedia
```

Then create the `vehicles` and `users` tables using the SQL code shown in the Database section.

### 6. Start the Backend Server

From inside the `server` folder, run:

```bash
npm start
```

The backend should run at:

```text
http://localhost:3000
```

### 7. Start the Frontend

Open `index.html` or `vehicles.html` using Live Server in Visual Studio Code.

The frontend usually runs at:

```text
http://127.0.0.1:5500
```

---

## What I Learned

Through this project, I learned how the main parts of a full-stack web application connect together.

I learned how to build frontend pages using HTML, CSS, and JavaScript. I practiced DOM manipulation, event handling, form handling, search, filter, sorting, and using the Fetch API to request data from a backend server.

I learned how to create a backend using Node.js and Express. I practiced creating API routes, organizing routes into separate files, using middleware, handling JSON data, and sending proper API responses.

I learned how to connect an Express backend to a PostgreSQL database. I practiced creating tables, inserting records, reading records, updating records, deleting records, and checking results in pgAdmin.

I also learned the basics of authentication. I created register and login routes, used bcrypt to hash passwords, used JSON Web Tokens for login sessions, and protected POST, PUT, and DELETE routes so that only logged-in users can change vehicle data.

Finally, I learned how to prepare a project for GitHub by creating a `.gitignore` file, protecting private `.env` values, committing the project with Git, connecting it to a GitHub repository, and pushing the project online.

---

## Current Status

The project currently supports:

* Static frontend pages
* Dynamic vehicle display
* Backend API using Express
* PostgreSQL database storage
* Full CRUD operations
* Basic authentication
* Protected vehicle modification routes
* Environment variable setup
* GitHub repository setup

---

## Future Improvements

Possible future improvements include:

* Add a React frontend
* Add edit and delete buttons directly on the frontend
* Add user login form on the frontend
* Add image upload support for vehicles
* Add better validation and error messages
* Deploy frontend, backend, and database online
* Improve the visual design and mobile responsiveness
* Add role-based access for admin users
