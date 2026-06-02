import { motion } from "framer-motion";

// Variasi animasi untuk kartu (Child)
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function SubjectCard({ title, desc, icon }) {
  return (
    <motion.div
      className="subject-card"
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </motion.div>
  );
}

export default SubjectCard;
