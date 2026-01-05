import React from "react";
import "./Expense.css";
const Expense = (props) => {
  return (
    <div className="expense-card">
      <div className="expense-left">
        <h4 className="expense-title">{props.title}</h4>
        <span className="expense-category">{props.category}</span>
      </div>

      <div className="expense-right">
        <span className="expense-date">{props.date}</span>
        <span className="expense-amount">₹{props.amount}</span>
      </div>
    </div>
  );
};

export default Expense;
