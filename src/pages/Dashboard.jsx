import { motion } from "framer-motion";
import "../styles/dashboard.css"; // Pastikan path file CSS sesuai

function Dashboard() {
  const xp = 250;
  const level = Math.floor(xp / 100);

  // Menghitung persentase progres ke level berikutnya (misal tiap level butuh 100 XP)
  const currentLevelXp = xp % 100;
  const xpProgressPercent = (currentLevelXp / 100) * 100;

  return (
    <div className="dashboard-page-wrapper">
      <motion.h1
        className="dashboard-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Ringkasan Aktivitas Belajar
      </motion.h1>

      <div className="dashboard">
        {/* Card 1: Total XP */}
        <motion.div
          className="dashboard-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="card-badge-icon">⭐</div>
          <h2>Total XP</h2>
          <h1>
            {xp} <span className="unit-text">XP</span>
          </h1>
          <p className="card-sub">
            Kumpulkan lebih banyak XP dengan menyelesaikan kuis.
          </p>
        </motion.div>

        {/* Card 2: Level & Progress */}
        <motion.div
          className="dashboard-card visual-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="card-badge-icon">🎯</div>
          <h2>Level Akun</h2>
          <h1>
            <span className="level-prefix">Lv.</span>
            {level}
          </h1>

          {/* Komponen Visual Progress Bar */}
          <div className="progress-container">
            <div className="progress-text">
              <span>Progres Level</span>
              <span>{currentLevelXp} / 100 XP</span>
            </div>
            <div className="progress-bar-bg">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${xpProgressPercent}%` }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              ></motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;
