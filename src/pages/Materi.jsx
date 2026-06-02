import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/materi.css";

function Materi() {
  // Menyimpan indeks materi yang sedang aktif/terbuka (null jika semua tertutup)
  const [activeIdx, setActiveIdx] = useState(null);

  const daftarMateri = [
    {
      title: "Teorema Pythagoras",
      rumus: "a² + b² = c²",
      desc: "Digunakan untuk menghitung salah satu sisi pada segitiga siku-siku jika dua sisi lainnya sudah diketahui. c merupakan sisi miring (hipotenusa).",
      tips: "Tips: Sisi miring (c) selalu merupakan sisi terpanjang di depan sudut 90 derajat.",
    },
    {
      title: "Trigonometri Dasar",
      rumus: "sin(x) | cos(x) | tan(x)",
      desc: "Hubungan perbandingan antara panjang sisi-sisi pada segitiga siku-siku dengan sudut-sudutnya.",
      tips: "Rumus Jembatan Keledai: Sin-De-Mi (Depan/Miring), Cos-Sa-Mi (Samping/Miring), Tan-De-Sa (Depan/Samping).",
    },
  ];

  const toggleMateri = (index) => {
    setActiveIdx(activeIdx === index ? null : index);
  };

  return (
    <div className="materi-page">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Eksplorasi Formula Matematika
      </motion.h1>

      <div className="materi-list">
        {daftarMateri.map((item, index) => {
          const isOpen = activeIdx === index;
          return (
            <motion.div
              key={index}
              className={`materi-box ${isOpen ? "active" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              layout /* Animasi perubahan tinggi box otomatis */
            >
              {/* Bagian Kepala Box (Bisa Diklik) */}
              <div
                className="materi-header"
                onClick={() => toggleMateri(index)}
              >
                <h2>{item.title}</h2>
                <motion.span
                  className="arrow-icon"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ▼
                </motion.span>
              </div>

              {/* Bagian Konten yang Muncul Halus Saat Terbuka */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="materi-body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="formula-badge">{item.rumus}</div>
                    <p className="materi-desc">{item.desc}</p>
                    <p className="materi-tips">{item.tips}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default Materi;
