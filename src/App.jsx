import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import "./App.css";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard";
import Addexpenses from "./expenses/Addexpenses";
import Profile from "./components/profile";
import Expenselist from "./expenses/Expenselist";
import Categories from "./data/categories";
import Editexpense from "./expenses/Editexpense";
import Reports from "./reports/reports";
import User from "./data/User";
import Header from "./components/Header";
import Footer from "./components/footer";

function App() {

  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Food",
      expenses: [
        { id: 1, title: "Lunch", amount: 120 },
        { id: 2, title: "Groceries", amount: 850 },
      ],
    },
    {
      id: 2,
      name: "Transport",
      expenses: [{ id: 1, title: "Bus", amount: 40 }],
    },
  ]);

  return (
    <>
      <Header />

      <Routes>
  <Route path="/home" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/profile" element={<Profile />} />

  <Route
    path="/dashboard"
    element={<Dashboard categories={categories} />}
  />

  <Route
    path="/categories"
    element={
      <Categories
        categories={categories}
        setCategories={setCategories}
      />
    }
  />

  <Route path="/expenses" element={<Expenselist />} />
  <Route path="/expensesadd" element={<Addexpenses />} />
  <Route path="/expenses/edit/:id" element={<Editexpense />} />

  {/* 🔑 THIS LINE WAS THE PROBLEM */}
  <Route
    path="/reports"
    element={<Reports categories={categories} />}
  />

  <Route path="/user" element={<User />} />
</Routes>

      <Footer />
    </>
  );
}

export default App;
