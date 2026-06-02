import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/calculator.css"; // Pastikan file css ini dibuat

function Calculator() {
  const [input, setInput] = useState("");

  const handleButtonClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  function calculate() {
    try {
      // Menggunakan Function() sebagai alternatif eval() yang jauh lebih aman untuk ekspresi matematika sederhana
      // Mengganti simbol visual perkalian '×' dan pembagian '÷' ke operator kode '*' dan '/'
      const sanitizedInput = input.replace(/×/g, "*").replace(/÷/g, "/");
      if (!sanitizedInput) return;

      const result = new Function(`return ${sanitizedInput}`)();
      setInput(Number(result).toString());
    } catch {
      setInput("Error");
    }
  }

  // Struktur tombol untuk looping agar kode lebih bersih
  const buttons = [
    { label: "AC", action: clearInput, type: "function" },
    { label: "⌫", action: handleBackspace, type: "function" },
    { label: "÷", action: () => handleButtonClick("÷"), type: "operator" },
    { label: "×", action: () => handleButtonClick("×"), type: "operator" },
    { label: "7", action: () => handleButtonClick("7") },
    { label: "8", action: () => handleButtonClick("8") },
    { label: "9", action: () => handleButtonClick("9") },
    { label: "-", action: () => handleButtonClick("-"), type: "operator" },
    { label: "4", action: () => handleButtonClick("4") },
    { label: "5", action: () => handleButtonClick("5") },
    { label: "6", action: () => handleButtonClick("6") },
    { label: "+", action: () => handleButtonClick("+"), type: "operator" },
    { label: "1", action: () => handleButtonClick("1") },
    { label: "2", action: () => handleButtonClick("2") },
    { label: "3", action: () => handleButtonClick("3") },
    { label: "=", action: calculate, type: "equals" },
    { label: "0", action: () => handleButtonClick("0"), type: "zero" },
    { label: ".", action: () => handleButtonClick(".") },
  ];

  return (
    <div className="calc-page-wrapper">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Kalkulator Matriks & Aljabar
      </motion.h1>

      <motion.div
        className="calculator-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Layar Display Kalkulator */}
        <input
          type="text"
          className="calc-display"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="0"
          readOnly /* Mencegah keyboard HP muncul acak, input murni via tombol */
        />

        {/* Grid Tombol */}
        <div className="calc-grid">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={btn.action}
              className={`calc-btn ${btn.type ? btn.type : ""}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default Calculator;
