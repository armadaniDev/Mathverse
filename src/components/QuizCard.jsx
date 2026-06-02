import { useState } from "react";
import { motion } from "framer-motion";

function QuizCard({ question, options, answer, onNext, isLast }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const isCorrect = selectedOption === answer;

  const handleAnswerClick = (option) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
  };

  return (
    <div className="quiz-card">
      <h2 className="quiz-question">{question}</h2>

      <div className="quiz-options">
        {options.map((option, index) => {
          let btnClass = "";

          if (selectedOption !== null) {
            if (option === answer) btnClass = "correct";
            else if (option === selectedOption) btnClass = "wrong";
            else btnClass = "disabled";
          }

          return (
            <button
              key={index}
              className={`quiz-opt-btn ${btnClass}`}
              onClick={() => handleAnswerClick(option)}
              disabled={selectedOption !== null}
            >
              {option}
            </button>
          );
        })}
      </div>

      {selectedOption !== null && (
        <motion.div
          className="quiz-footer-action"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button className="next-btn" onClick={() => onNext(isCorrect)}>
            {isLast ? "Lihat Hasil" : "Soal Berikutnya →"}
          </button>
        </motion.div>
      )}
    </div>
  );
}

export default QuizCard;
