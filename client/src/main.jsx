import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Login from "./components/login.jsx"
import Register from "./components/register.jsx"
import Dashboard from "./components/dashboard.jsx"
import AddExpense from "./components/addExpense.jsx"
import ViewTransactions from "./components/viewtransactions.jsx"
import ProtectedRoute from "./protected.jsx"
import SetIncome from "./components/setincome.jsx"
import Logout from "./components/logout.jsx"
const router = createBrowserRouter([

  {
    path: "/",
    element: <App />,

  }, {
    path: "/login",
    element: <Login />

  },

  {
    path: "/register",
    element: <Register />

  },
  {
    element: <ProtectedRoute />
    ,
    children: [
      {
        path: "/setincome",
        element: <SetIncome skipper="true" />

      },
      {
        path: "/setincomes",
        element: <SetIncome skipper="" />


      },
      {
        path: "/dashboard",
        element: <Dashboard />

      }, {
        path: "/dashboard/addExpense",
        element: <AddExpense />

      }, {
        path: "/dashboard/viewtransactions",
        element: <ViewTransactions />

      }, {
        path: "/logout",
        element: <Logout />


      }]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)



