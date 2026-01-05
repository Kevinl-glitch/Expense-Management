import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import "jspdf-autotable";

import "./Reports.css";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const Reports = ({ categories }) => {
  /* =====================
     DATA CALCULATIONS
     ===================== */

  const categoryTotals = categories.map((cat) => ({
    Category: cat.name,
    Transactions: cat.expenses.length,
    Total: cat.expenses.reduce((s, e) => s + e.amount, 0),
  }));

  const totalExpense = categoryTotals.reduce(
    (s, c) => s + c.Total,
    0
  );

  const assumedIncome = 300000;
  const netProfit = assumedIncome - totalExpense;

  /* =====================
     EXCEL EXPORT
     ===================== */

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(categoryTotals);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Expense Report"
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const data = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(data, "Expense_Report.xlsx");
  };

  /* =====================
     PDF EXPORT
     ===================== */

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Expense Report", 14, 15);

    doc.setFontSize(11);
    doc.text(`Total Expense: ₹${totalExpense}`, 14, 25);
    doc.text(`Net Profit: ₹${netProfit}`, 14, 32);

    doc.autoTable({
      startY: 40,
      head: [["Category", "Transactions", "Total"]],
      body: categoryTotals.map((c) => [
        c.Category,
        c.Transactions,
        `₹${c.Total}`,
      ]),
    });

    doc.save("Expense_Report.pdf");
  };

  /* =====================
     CHART DATA
     ===================== */

  const pieData = {
    labels: categoryTotals.map((c) => c.Category),
    datasets: [
      {
        data: categoryTotals.map((c) => c.Total),
        backgroundColor: [
          "#ff5252",
          "#7c4dff",
          "#40c4ff",
          "#ffd740",
          "#00e676",
        ],
      },
    ],
  };

  const barData = {
    labels: categoryTotals.map((c) => c.Category),
    datasets: [
      {
        label: "Expenses",
        data: categoryTotals.map((c) => c.Total),
        backgroundColor: "rgba(255,82,82,0.85)",
        borderRadius: 10,
      },
    ],
  };

  return (
    <div className="reports-page">
      {/* HEADER */}
      <header className="reports-header">
        <div>
          <h1 className="reports-title">Reports & Analytics</h1>
          <p className="reports-subtitle">
            Export your real expense data
          </p>
        </div>

        <div className="export-actions">
          <button
            className="export-btn excel"
            onClick={exportExcel}
          >
            Export Excel
          </button>

          <button
            className="export-btn pdf"
            onClick={exportPDF}
          >
            Export PDF
          </button>
        </div>
      </header>

      {/* KPI */}
      <section className="kpi-grid">
        <div className="kpi-card green">
          <h3>Total Income</h3>
          <p className="kpi-value">
            ₹{assumedIncome.toLocaleString()}
          </p>
        </div>

        <div className="kpi-card red">
          <h3>Total Expense</h3>
          <p className="kpi-value">
            ₹{totalExpense.toLocaleString()}
          </p>
        </div>

        <div className="kpi-card purple">
          <h3>Net Profit</h3>
          <p className="kpi-value">
            ₹{netProfit.toLocaleString()}
          </p>
        </div>
      </section>

      {/* CHARTS */}
      <section className="analytics-grid">
        <div className="analytics-card">
          <h2>Expense by Category</h2>
          <div className="chart-box">
            <Bar data={barData} />
          </div>
        </div>

        <div className="analytics-card">
          <h2>Distribution</h2>
          <div className="chart-box">
            <Pie data={pieData} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reports;
