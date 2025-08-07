# HobbyHub – Backend API

Live API Base URL: [https://nimble-pixie-ed13e1.netlify.app/](https://nimble-pixie-ed13e1.netlify.app/)

This is the RESTful API for HobbyHub, handling all data-related operations like creating, retrieving, updating, and deleting hobby groups. Built with Node.js and Express and connected to MongoDB Atlas.

## 🚀 Features

- ⚙️ REST API with full CRUD for hobby groups
- 🌐 CORS-enabled backend for seamless frontend integration
- 🧾 MongoDB document schema with user-linked group ownership
- 📦 `.env` support for secure credential management
- 🔄 Deployed using Vercel (zero-config)

## 🧰 Technologies Used

- Node.js + Express.js
- MongoDB Atlas
- dotenv
- CORS
- Nodemon (for dev)

## 📁 Folder Structure

```
server/
  ├── routes/
  ├── db/
  ├── .env
  └── index.js
```

## 🛠 Setup Instructions

```bash
npm install
npm run dev
```

> 🧩 Ensure your `.env` contains:
```
MONGODB_URI=your_mongodb_atlas_connection_string
```

## 📘 API Endpoints

- `GET /api/groups` – Get all groups
- `GET /api/groups/:id` – Get group by ID
- `POST /api/groups` – Create a new group
- `PATCH /api/groups/:id` – Update a group
- `DELETE /api/groups/:id` – Delete a group

## 👤 Author

- Developed by Tanzeem Siddique
