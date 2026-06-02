import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { motion } from "framer-motion";
import "../styles/graph.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

function Graph() {
  // State untuk menyimpan tipe fungsi matematika yang dipilih
  const [functionType, setFunctionType] = useState("kuadrat");

  // Representasi label koordinat sumbu X
  const labels = ["-2", "-1", "0", "1", "2"];

  // Perhitungan otomatis data sumbu Y berdasarkan rumus fungsi yang dipilih
  const getGraphData = () => {
    switch (functionType) {
      case "linear": // y = 2x + 1
        return labels.map((x) => 2 * parseFloat(x) + 1);
      case "kubik": // y = x³
        return labels.map((x) => Math.pow(parseFloat(x), 3));
      case "kuadrat": // y = x²
      default:
        return labels.map((x) => Math.pow(parseFloat(x), 2));
    }
  };

  const data = {
    labels: labels,
    datasets: [
      {
        label: `Grafik Fungsi ${functionType === "kuadrat" ? "y = x²" : functionType === "kubik" ? "y = x³" : "y = 2x + 1"}`,
        data: getGraphData(),
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56, 189, 248, 0.2)",
        tension: 0.3,
        pointBackgroundColor: "#38bdf8",
        pointBorderColor: "#fff",
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#94a3b8",
          font: { size: 14, weight: "bold" },
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "#94a3b8" },
      },
      y: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "#94a3b8" },
      },
    },
  };

  return (
    <div className="graph-page-wrapper">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Simulator Grafik Interaktif
      </motion.h1>

      <motion.div
        className="graph-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* PANEL INPUT PEMILIH FUNGSI (BARU) */}
        <div className="input-panel">
          <label htmlFor="function-select">Pilih Rumus Fungsi:</label>
          <select
            id="function-select"
            value={functionType}
            onChange={(e) => setFunctionType(e.target.value)}
            className="graph-select"
          >
            <option value="kuadrat">Fungsi Kuadrat (y = x²)</option>
            <option value="kubik">Fungsi Kubik (y = x³)</option>
            <option value="linear">Fungsi Linear (y = 2x + 1)</option>
          </select>
        </div>

        {/* AREA GRAFIK */}
        <div className="chart-container">
          <Line data={data} options={options} />
        </div>
      </motion.div>
    </div>
  );
}

export default Graph;
