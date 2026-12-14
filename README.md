# 🛒 ShopHub – Full-Stack E-Commerce Web Application

ShopHub is a full-stack **E-commerce web application** built using the **MERN stack**.  
It supports secure authentication, product browsing, cart & wishlist management, order processing, and admin operations.  
The project follows **real-world backend architecture** and is fully deployed.

---

## 🌐 Live Deployment

### 🔗 Frontend (Vercel)
https://shophub-e-commerce-yzcu.vercel.app

### 🔗 Backend API (Render)
(https://shophub-e-commerce-lfqo.onrender.com/)

---

## 🧱 Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Tailwind CSS
- Lucide React Icons

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Token)
- bcrypt.js

### Deployment & Tools
- Frontend: Vercel
- Backend: Render
- API Testing: Postman
- Version Control: Git & GitHub

---

## ✨ Features

### 🔐 Authentication & Security
- User registration & login
- JWT-based authentication
- Secure password hashing using bcrypt
- Protected routes using middleware
- Role-based access (Admin / User)

---

### 🛍 Product Management
- View all products
- Get product details
- Search products by name & description
- Filter products by category
- Sort products by price, rating, and newest
- Product reviews & ratings

---

### 🛒 Cart & Wishlist
- Add products to cart
- Update cart quantities
- Remove items from cart
- View cart items
- Add/remove products to wishlist

---

### 📦 Order Management
- Place orders
- View logged-in user orders
- Order history
- Order payment update
- Order status tracking (Processing, Delivered)

---

### 👑 Admin Features
- Create, update & delete products
- View all orders
- Update order status
- Admin-only protected routes

---

## 🔄 API Workflow

1. User registers or logs in
2. Backend generates a JWT token
3. Token is sent to frontend
4. Frontend stores the token
5. Token is sent with protected requests:
6. Backend verifies token using middleware
7. Authorized data is returned

---

## 🌱 Environment Variables

### Backend (`Backend/.env`)

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=production


### Frontend (Vercel Environment Variable)

VITE_API_URL=https://shophub-e-commerce-lfqo.onrender.com/api


---

## 🧪 API Testing

All backend APIs were tested using **Postman**, including:
- Authentication routes
- Product APIs
- Cart & wishlist APIs
- Order APIs
- Admin-only protected routes

---

## 📂 Project Structure






















---

## 🛠 Local Setup

### Backend

cd Backend
npm install
npm start

### Frontend

cd Frontend
npm install
npm run dev


---

## 🚀 Deployment Summary
- Backend deployed on Render
- Frontend deployed on Vercel
- Environment variables configured securely
- APIs connected successfully in production

---

## 🔮 Future Enhancements
- Product recommendation system
- Payment gateway integration
- Admin dashboard UI
- Order tracking UI
- Dockerized deployment
- CI/CD pipeline

---

## 👨‍💻 Author

Ayush Chauhan  
B.Tech Student | Full-Stack Developer

---

## ⭐ Acknowledgements
- MongoDB & Mongoose
- Express.js
- React & Vite
- Vercel & Render
