import React from "react";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import "./Dashboard.css";

ChartJS.register(
  LineElement,
  PointElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const Dashboard = ({ categories }) => {
  /* =======================
     CALCULATIONS
     ======================= */

  const totalExpenses = categories.reduce(
    (sum, cat) =>
      sum + cat.expenses.reduce((s, e) => s + e.amount, 0),
    0
  );

  const totalCategories = categories.length;

  const totalTransactions = categories.reduce(
    (sum, cat) => sum + cat.expenses.length,
    0
  );

  const netSavings = 150000 - totalExpenses; // example base income

  /* =======================
     CHART DATA
     ======================= */

  const doughnutData = {
    labels: categories.map((c) => c.name),
    datasets: [
      {
        data: categories.map((c) =>
          c.expenses.reduce((s, e) => s + e.amount, 0)
        ),
        backgroundColor: [
          "#ff5252",
          "#7c4dff",
          "#40c4ff",
          "#ffd740",
          "#00e676",
        ],
        borderWidth: 3,
        borderColor: "#05050a",
        cutout: "70%",
      },
    ],
  };

  const lineData = {
    labels: categories.map((c) => c.name),
    datasets: [
      {
        label: "Expenses",
        data: categories.map((c) =>
          c.expenses.reduce((s, e) => s + e.amount, 0)
        ),
        borderColor: "#ff5252",
        backgroundColor: "rgba(255,82,82,0.15)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#ffffff" },
      },
    },
    scales: {
      x: {
        ticks: { color: "#a1a1aa" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        ticks: {
          color: "#a1a1aa",
          callback: (v) => `₹${v}`,
        },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1 className="dash-title">Financial Dashboard</h1>
          <p className="dash-subtitle">
            Live data from categories
          </p>
        </div>

        {/* ===== STATS ===== */}
        <div className="stats-grid">
          <div className="stat-card glow-red">
            <h3>Total Expenses</h3>
            <p className="stat-value">
              ₹{totalExpenses.toLocaleString()}
            </p>
          </div>

          <div className="stat-card glow-green">
            <h3>Total Categories</h3>
            <p className="stat-value">
              {totalCategories}
            </p>
          </div>

          <div className="stat-card glow-purple">
            <h3>Total Transactions</h3>
            <p className="stat-value">
              {totalTransactions}
            </p>
          </div>

          <div className="stat-card glow-yellow">
            <h3>Net Savings</h3>
            <p className="stat-value">
              ₹{netSavings.toLocaleString()}
            </p>
          </div>
        </div>

        {/* ===== CHARTS ===== */}
        <div className="charts-grid">
          <div className="chart-card">
            <h2>Expenses by Category</h2>
            <div className="chart-container">
              <Doughnut data={doughnutData} />
            </div>
          </div>

          <div className="chart-card">
            <h2>Category Expense Trend</h2>
            <div className="chart-container">
              <Line data={lineData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
