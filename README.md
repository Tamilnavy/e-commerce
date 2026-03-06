# Cosmetics Mini E-Commerce Backend

A secure and scalable backend API for a cosmetics e-commerce application built with **Node.js, Express.js, MongoDB, and JWT authentication**.
This project implements **role-based access control**, **product management**, **cart functionality**, and **secure authentication using access and refresh tokens**.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* User Registration
* User Login
* JWT Authentication
* Access Token & Refresh Token implementation
* Secure password hashing using bcrypt
* Role-based access control (Admin / User)

### 👤 User Features

* Register and login
* View available products
* Search products by name
* Filter products by category
* Add products to cart
* View cart items

### 👑 Admin Features

* Add new products
* Update existing products
* Delete products
* View all registered users
* Manage product inventory

---

## 🛠 Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Authentication & Security

* JSON Web Token (JWT)
* Refresh Token implementation
* bcrypt password hashing
* Middleware-based route protection

### API Testing

* Postman

---

## 📂 Project Structure

```
backend
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   ├── productController.js
│   └── cartController.js
│
├── middleware
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models
│   ├── User.js
│   └── Product.js
│
├── routes
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── userRoutes.js
│   └── cartRoutes.js
│
├── .env
├── server.js
└── package.json
```

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/cosmetics-ecommerce-backend.git
```

### 2️⃣ Navigate to the project folder

```
cd cosmetics-ecommerce-backend
```

### 3️⃣ Install dependencies

```
npm install
```

### 4️⃣ Create `.env` file

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
```

### 5️⃣ Start the server

```
npm run dev
```

Server runs at:

```
http://localhost:5000
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint           | Description               |
| ------ | ------------------ | ------------------------- |
| POST   | /api/auth/register | Register new user         |
| POST   | /api/auth/login    | Login user                |
| POST   | /api/auth/refresh  | Generate new access token |

---

### Products

| Method | Endpoint          | Description            |
| ------ | ----------------- | ---------------------- |
| GET    | /api/products     | Get all products       |
| GET    | /api/products/:id | Get single product     |
| POST   | /api/products     | Create product (Admin) |
| PUT    | /api/products/:id | Update product (Admin) |
| DELETE | /api/products/:id | Delete product (Admin) |

---

### Users

| Method | Endpoint   | Description           |
| ------ | ---------- | --------------------- |
| GET    | /api/users | Get all users (Admin) |

---

### Cart

| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| POST   | /api/cart/add | Add product to cart |
| GET    | /api/cart     | Get user cart       |

---

## 🔐 Authentication Flow

1. User logs in
2. Server generates:

   * **Access Token (15 minutes)**
   * **Refresh Token (7 days)**
3. Access token is used for API requests
4. When access token expires, refresh token generates a new one

---

## 🧪 Testing the API

You can test all APIs using **Postman**.

Example protected request:

```
Authorization: Bearer <access_token>
```

---

## 📈 Future Improvements

* Order management system
* Payment gateway integration
* Product reviews & ratings
* Wishlist functionality
* Admin analytics dashboard

---

## 👨‍💻 Author

**Tamil**

Backend Developer | MERN Stack Enthusiast

---

## ⭐ Support

If you found this project helpful, please consider giving it a **star ⭐ on GitHub**.
