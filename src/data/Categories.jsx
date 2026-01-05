import React, { useState } from "react";
import "./Categories.css";

const Categories = ({ categories, setCategories }) => {
  const [newCategory, setNewCategory] = useState("");

  /* =====================
     ADD CATEGORY
     ===================== */
  const addCategory = () => {
    if (!newCategory.trim()) return;

    setCategories([
      ...categories,
      {
        id: Date.now(),
        name: newCategory,
        expenses: [],
      },
    ]);

    setNewCategory("");
  };

  /* =====================
     DELETE CATEGORY
     ===================== */
  const deleteCategory = (id) => {
    if (window.confirm("Delete this category?")) {
      setCategories(categories.filter((c) => c.id !== id));
    }
  };

  /* =====================
     ADD EXPENSE
     ===================== */
  const addExpense = (catId, title, amount) => {
    if (!title.trim() || !amount) return;

    setCategories(
      categories.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              expenses: [
                ...cat.expenses,
                {
                  id: Date.now(),
                  title,
                  amount: Number(amount),
                },
              ],
            }
          : cat
      )
    );
  };

  /* =====================
     DELETE EXPENSE
     ===================== */
  const deleteExpense = (catId, expenseId) => {
    setCategories(
      categories.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              expenses: cat.expenses.filter(
                (e) => e.id !== expenseId
              ),
            }
          : cat
      )
    );
  };

  /* =====================
     TOTAL CALCULATION
     ===================== */
  const grandTotal = categories.reduce(
    (sum, cat) =>
      sum + cat.expenses.reduce((s, e) => s + e.amount, 0),
    0
  );

  return (
    <div className="categories-wrapper">
      {/* HEADER */}
      <div className="categories-header">
        <div>
          <h1 className="categories-title">Categories & Expenses</h1>
          <p className="categories-subtitle">
            Manage your expenses by category
          </p>
        </div>

        <div className="total-banner">
          <span className="total-label">Total Expenses</span>
          <span className="total-amount">
            ₹{grandTotal.toLocaleString()}
          </span>
        </div>
      </div>

      {/* ADD CATEGORY */}
      <div className="add-category">
        <input
          type="text"
          placeholder="Enter new category name..."
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addCategory();
          }}
        />
        <button onClick={addCategory}>
          <span>+</span> Add Category
        </button>
      </div>

      {/* EMPTY STATE */}
      {categories.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>No categories yet</h3>
          <p>Create your first category to start tracking expenses</p>
        </div>
      ) : (
        <div className="categories-grid">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              onAddExpense={addExpense}
              onDeleteExpense={deleteExpense}
              onDeleteCategory={deleteCategory}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* =====================================================
   CATEGORY CARD
   ===================================================== */

const CategoryCard = ({
  category,
  onAddExpense,
  onDeleteExpense,
  onDeleteCategory,
}) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [isExpanded, setIsExpanded] = useState(true);

  const total = category.expenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  const submitExpense = () => {
    if (!title.trim() || !amount) return;
    onAddExpense(category.id, title, amount);
    setTitle("");
    setAmount("");
  };

  /* KEYBOARD NAVIGATION */
  const handleKeyDown = (e) => {
    const card = e.currentTarget;
    const focusables = card.querySelectorAll(
      "input, button, .expense-row"
    );
    const list = Array.from(focusables);
    const index = list.indexOf(document.activeElement);

    if (e.key === "ArrowDown" && index < list.length - 1) {
      e.preventDefault();
      list[index + 1].focus();
    }

    if (e.key === "ArrowUp" && index > 0) {
      e.preventDefault();
      list[index - 1].focus();
    }
  };

  return (
    <div className="category-card" onKeyDown={handleKeyDown}>
      {/* CARD HEADER */}
      <div className="category-header">
        <div className="category-info">
          <h3 tabIndex={0}>{category.name}</h3>
          <span className="expense-count">
            {category.expenses.length}{" "}
            {category.expenses.length === 1
              ? "expense"
              : "expenses"}
          </span>
        </div>

        <div className="category-header-right">
          <span className="category-total" tabIndex={0}>
            ₹{total.toLocaleString()}
          </span>

          <button
            className="expand-toggle"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "−" : "+"}
          </button>

          <button
            className="delete-category"
            onClick={() => onDeleteCategory(category.id)}
          >
            ✕
          </button>
        </div>
      </div>

      {isExpanded && (
        <>
          {/* ADD EXPENSE */}
          <div className="expense-form">
            <input
              type="text"
              placeholder="Expense name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitExpense();
              }}
            />

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitExpense();
              }}
            />

            <button
              className="add-expense-btn"
              onClick={submitExpense}
            >
              +
            </button>
          </div>

          {/* EXPENSE LIST */}
          <div className="expense-list">
            {category.expenses.length === 0 ? (
              <div className="no-expenses">
                No expenses yet
              </div>
            ) : (
              category.expenses.map((e) => (
                <div
                  className="expense-row"
                  key={e.id}
                  tabIndex={0}
                >
                  <span className="expense-title">
                    {e.title}
                  </span>

                  <div className="expense-right">
                    <strong className="expense-amount">
                      ₹{e.amount.toLocaleString()}
                    </strong>

                    <button
                      className="delete-expense"
                      onClick={() =>
                        onDeleteExpense(category.id, e.id)
                      }
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Categories;
