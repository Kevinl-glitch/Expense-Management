import React, { useState } from "react";
import "./Addexpense.css";

const Addexpenses = () => {
 

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const expenseData = {
      title: title,
      amount: amount,
      category: category,
      date: date,
    };

    console.log(expenseData);

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
  };

  return (
    <div className="add-expense">
      <h2>Add Expense</h2>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
};

export default Addexpenses;
