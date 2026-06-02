import { motion } from "framer-motion";
import "../styles/hero.css";

function Hero() {
  return (
    <section className="hero">
      {/* Badge Materi di Atas Judul */}
      <motion.a
        href="#materi"
        className="hero-badge"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="badge-dot"></span>
        Materi: Aljabar, Kalkulus, Geometri, Statistika
      </motion.a>

      {/* Judul Utama */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        Belajar Matematika Modern
      </motion.h1>

      {/* Deskripsi */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        Platform edukasi matematika 
      </motion.p>
    </section>
  );
}

export default Hero;

