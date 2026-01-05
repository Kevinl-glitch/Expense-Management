import React from "react";
import Expense from "../data/Expense";
import "./Expenselist.css";

const Expenselist = ({ expenses }) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="expense-list">
        <h2>Expenses</h2>
        <p>No expenses added yet.</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <h2>Expenses</h2>

      {expenses.map((item) => (
        <div className="expense-row" key={item.id}>
          <Expense
            title={item.title}
            category={item.category}
            date={item.date}
            amount={item.amount}
          />
          <button className="edit-btn">Edit</button>
        </div>
      ))}
    </div>
  );
};

export default Expenselist;
