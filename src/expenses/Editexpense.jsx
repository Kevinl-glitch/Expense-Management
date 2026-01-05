import React, { useState } from "react";
import "./Editexpense.css";

const Editexpense = (props) => {
  const [title, setTitle] = useState(props.title || "");
  const [amount, setAmount] = useState(props.amount || "");
  const [category, setCategory] = useState(props.category || "");
  const [date, setDate] = useState(props.date || "");

  const submitHandler = (e) => {
    e.preventDefault();

    const updatedExpense = {
      title: title,
      amount: amount,
      category: category,
      date: date,
    };

    console.log("Updated Expense:", updatedExpense);
  };

  return (
    <div className="edit-expense">
      <h2>Edit Expense</h2>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Expense title"
          required
        />

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          required
        />

        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default Editexpense;
