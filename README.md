# 🚀 Hybrid MEAN Stack Application (MySQL + MongoDB)
A Full Stack E-commerce application built with a Hybrid Database Architecture. This project demonstrates the integration of Relational Data (MySQL) for strict authentication and Document Data (MongoDB) for flexible product catalogs.

## 🌟 Key Features
**Hybrid Architecture**: Seamlessly joins MySQL (Users) and MongoDB (Products/Orders).

**Secure Authentication**: JWT-based auth with Bcrypt hashing stored in MySQL.

**Real-time Integration**: Fetches live weather data from Open-Meteo API.

**Smart UI**: Angular 16 Standalone components with a responsive, modern Dashboard.

**Business Logic**: Automated order status updates based on time thresholds.

## 🛠 Tech Stack
**Frontend**: Angular 16, Bootstrap 5, RxJS

**Backend**: Node.js, Express.js

**Databases**: MySQL (Sequelize ORM), MongoDB (Mongoose ODM)

**Testing**: Jest (Backend), Jasmine (Frontend)

## 🚀 Getting Started
### Prerequisites
- Node.js (v16+)
- MySQL Server (Running on port 3306)
- MongoDB (Running on port 27017)

### 1. Backend Setup
Navigate to the backend folder to install dependencies and start the server.

```bash
cd backend
npm install

# Setup Environment
# Ensure your MySQL user is 'root' with empty password (or update .env)
npm start
```
Output: Server running on port 4000

### 2. Frontend Setup
Open a new terminal and navigate to the frontend folder.

```bash
cd frontend
npm install
ng serve
```
App will launch at http://localhost:4200

## 🧪 Running Tests
The application includes unit tests for critical business logic (Orders & Auth).

```bash
# Run Backend Tests (Jest)
cd backend
npm test

# Run Frontend Tests (Karma/Jasmine)
cd frontend
ng test
```

## 📂 Architecture Decision
### Why Hybrid?

**MySQL** was chosen for User data to ensure strict schema enforcement and ACID compliance for credentials.

**MongoDB** was chosen for Products and Orders to allow for a flexible schema that can scale with varying product attributes.
