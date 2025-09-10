# 📦 ExpressJS Inventory API

A simple inventory management API built using **ExpressJS**, **MongoDB Atlas**, and **Mongoose**.  
This project demonstrates Express routes, middleware, and MongoDB integration.

---

## 🚀 Features
- ExpressJS server with routes & middleware
- MongoDB Atlas connection via Mongoose
- Item model with `name`, `quantity`, and `price`
- REST APIs:
  - `GET /` → Health check (`Inventory API is Running`)
  - `GET /health` → Server status
  - `POST /items` → Add a new item
  - `GET /items` → List all items

---

## 📂 Project Structure

EXPRESSJS/
│── middlewares/
│ ├── loggers.js # Logs request method & URL
│ ├── notFound.js # Handles 404 errors
│
│── model/
│ └── item.js # Mongoose schema for items
│
│── routes/
│ └── itemRoutes.js # API routes for items
│
│── app.js # Express app setup
│── db.js # MongoDB connection
│── server.js # Entry point
│── .env # Environment variables (ignored in Git)
│── .gitignore # Ignore node_modules & .env
│── package.json # Dependencies

Install dependencies
npm install <dependencies>

Create .env file in the project root:
PORT=3000
MONGO_URI=your_mongodb_atlas_uri_here

Start the server
npm start

📡 API Endpoints
Health Check

GET /

Response: "Inventory API is Running"

GET /health

Response: {"status":"Server is healthy"}

Items

POST /items

Add a new item

Example body:

{
  "name": "Laptop",
  "quantity": 10,
  "price": 55000
}


GET /items

Fetch all items

🛠️ Tech Stack

Node.js

Express.js

MongoDB Atlas

Mongoose

Postman (for testing)

📷 Testing with Postman

Import API endpoints into Postman.

Test GET /, GET /health, POST /items, GET /items.

You should see success responses.

🔒 Security Notes

Do not commit .env to GitHub.

Add .env and node_modules to .gitignore.

👨‍💻 Author

Abhilash

