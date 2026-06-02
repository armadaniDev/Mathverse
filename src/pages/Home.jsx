import { motion } from "framer-motion";
import Hero from "../components/Hero";
import SubjectCard from "../components/SubjectCard";
import "../styles/card.css"; // Pastikan CSS di-import di sini jika belum

function Home() {
  const subjects = [
    {
      title: "Aljabar",
      desc: "Kuasai konsep persamaan linear, matriks, dan variabel kalkulasi secara visual.",
      icon: "∑", // Properti baru untuk ikon teks minimalis
    },
    {
      title: "Trigonometri",
      desc: "Pahami fungsi sinus, cosinus, tangen, dan aplikasinya pada ruang tiga dimensi.",
      icon: "⊿",
    },
    {
      title: "Kalkulus",
      desc: "Pelajari limit, turunan, dan integral modern lewat simulasi grafik interaktif.",
      icon: "∫",
    },
    {
      title: "Aritmatika",
      desc: "Belajar Matematika dasar.",
      icon: "+",
    },
  ];

  // Variasi animasi untuk container (Parent)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }, // Jeda muncul antar kartu 0.2 detik
    },
  };

  return (
    <div className="home-layout">
      <Hero />

      {/* Container Materi dengan Animasi Scroll */}
      <motion.div
        id="materi"
        className="subject-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {subjects.map((subject, index) => (
          <SubjectCard
            key={index}
            title={subject.title}
            desc={subject.desc}
            icon={subject.icon}
          />
        ))}
      </motion.div>
    </div>
  );
}

export default Home;
