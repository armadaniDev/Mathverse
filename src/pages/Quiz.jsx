import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QuizCard from "../components/QuizCard";
import "../styles/quiz.css";

function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Bank Data Soal Matematika
  const quizData = [
    {
      question:
        "Jika a = 3 dan b = 4 pada segitiga siku-siku, berapakah panjang sisi miring c?",
      options: ["5", "6", "7", "25"],
      answer: "5",
    },
    {
      question: "Manakah di bawah ini yang merupakan nilai dari sin(30°)?",
      options: ["0", "0.5", "0.707", "1"],
      answer: "0.5",
    },
    {
      question: "Carilah nilai x dari persamaan linear berikut: 3x - 7 = 11.",
      options: ["4", "5", "6", "8"],
      answer: "6",
    },
    {
      question: "Berapakah turunan pertama (f'(x)) dari fungsi f(x) = 4x³?",
      options: ["12x²", "4x²", "12x", "3x²"],
      answer: "12x²",
    },
    {
      question: "Median dari data kelompok berikut: 2, 4, 5, 6, 8, 9 adalah...",
      options: ["5", "5.5", "6", "6.5"],
      answer: "5.5",
    },
  ];

  const handleNextQuestion = (isCorrect) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestionIndex + 1 < quizData.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Jika soal sudah habis, hitung skor akhir beserta jawaban terakhir
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="quiz-page">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Uji Kemampuan Anda
      </motion.h1>

      <div className="quiz-container">
        <AnimatePresence mode="wait">
          {!quizFinished ? (
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {/* Indikator Progres */}
              <div className="quiz-progress">
                Soal {currentQuestionIndex + 1} dari {quizData.length}
              </div>

              <QuizCard
                question={quizData[currentQuestionIndex].question}
                options={quizData[currentQuestionIndex].options}
                answer={quizData[currentQuestionIndex].answer}
                onNext={handleNextQuestion}
                isLast={currentQuestionIndex === quizData.length - 1}
              />
            </motion.div>
          ) : (
            /* Tampilan Halaman Skor Akhir yang Sudah Diperbaiki */
            <motion.div
              className="quiz-score-card"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h2>Kuis Selesai! 🎉</h2>

              <div className="score-circle">
                {/* Pengaman jika quizData kosong agar tidak menghasilkan nilai NaN */}
                <span className="score-num">
                  {quizData.length > 0
                    ? Math.round((score / quizData.length) * 100)
                    : 0}
                </span>
                <span className="score-label">Skor Akhir</span>
              </div>

              <p className="score-summary-text">
                Anda menjawab benar{" "}
                <strong className="txt-correct">{score}</strong> dari{" "}
                <strong>{quizData.length}</strong> soal.
              </p>

              <motion.button
                className="reset-btn"
                onClick={handleResetQuiz}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Coba Lagi
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Quiz;
