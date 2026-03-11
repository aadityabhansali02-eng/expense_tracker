# 💸 Expense Tracker

A full-stack expense tracking web application built with **React** (Vite) on the frontend and **Node.js/Express** on the backend. Track your income, manage expenses by category, and visualize your financial health through a clean dashboard.

---

## 🚀 Features

- 🔐 User authentication (Register / Login / Logout)
- 💰 Set and manage your monthly income
- ➕ Add and categorize expenses
- 📊 Dashboard with financial stats and summary cards
- 📋 View all transactions
- 🛡️ Protected routes for authenticated users only

---

## 🗂️ Project Structure

```
expense_tracker/
├── client/                     # React frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── addExpense.jsx
│   │   │   ├── dashboard.jsx
│   │   │   ├── dashboardmain.jsx
│   │   │   ├── login.jsx
│   │   │   ├── logout.jsx
│   │   │   ├── register.jsx
│   │   │   ├── setincome.jsx
│   │   │   ├── sidebar.jsx
│   │   │   ├── statcard.jsx
│   │   │   └── viewtransactions.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── protected.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                     # Node.js/Express backend
    ├── controller/
    │   ├── auth.js
    │   └── expense.js
    ├── middlewares/
    │   └── auth.js
    ├── models/
    │   ├── user.js
    │   └── expense.js
    ├── routes/
    │   ├── auth.js
    │   └── expenses.js
    ├── schemas/
    │   ├── auth.js
    │   └── expense.js
    ├── categories.js
    ├── connection.js
    ├── index.js
    └── package.json
```

---

## 🛠️ Tech Stack

| Layer      | Technology                     |
|------------|-------------------------------|
| Frontend   | React, Vite, JSX, CSS         |
| Backend    | Node.js, Express.js           |
| Database   | MongoDB (via Mongoose)        |
| Auth       | JWT (JSON Web Tokens)         |

---

## ⚙️ Getting Started

### Prerequisites

- Node.js >= 18.x
- MongoDB (local or Atlas)
- npm

---

### 1. Clone the repository

```bash
git clone https://github.com/aadityabhansali02-eng/expense_tracker.git
cd expense_tracker
```

---

### 2. Setup the Server

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the server:

```bash
node index.js
```

---

### 3. Setup the Client

```bash
cd client
npm install
npm run dev
```

The app will be running at `http://localhost:5173`

---

## 🔑 API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint    | Description         |
|--------|-------------|---------------------|
| POST   | `/register` | Register a new user |
| POST   | `/login`    | Login and get token |

### Expense Routes (`/api/expenses`) *(Protected)*

| Method | Endpoint      | Description              |
|--------|---------------|--------------------------|
| GET    | `/`           | Get all expenses         |
| POST   | `/`           | Add a new expense        |
| PUT    | `/income`     | Set/update income        |
| DELETE | `/:id`        | Delete an expense        |

---

## 📸 Screenshots

> *(Add screenshots of your dashboard, add expense form, and transactions view here)*

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Aaditya Bhansali**  
GitHub: [@aadityabhansali02-eng](https://github.com/aadityabhansali02-eng)
