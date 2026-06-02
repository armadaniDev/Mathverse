import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHome,
  FaBook,
  FaBrain,
  FaChartLine,
  FaUser,
  FaCalculator,
  FaArrowLeft,
} from "react-icons/fa"; // Tambah FaCalculator

import "../styles/navbar.css";

function Navbar() {
  const location = useLocation();

  const menus = [
    {
      path: "/home",
      icon: <FaHome />,
      label: "Home",
    },
    {
      path: "/materi",
      icon: <FaBook />,
      label: "Materi",
    },
    {
      path: "/quiz",
      icon: <FaBrain />,
      label: "Quiz",
    },
    {
      path: "/graph",
      icon: <FaChartLine />,
      label: "Graph",
    },
    {
      path: "/calculator", // Path baru untuk kalkulator
      icon: <FaCalculator />, // Ikon kalkulator baru
      label: "Calc", // Singkatan agar muat rapi di navbar HP, atau ganti "Calculator"
    },
    {
      path: "/dashboard",
      icon: <FaUser />,
      label: "Dashboard",
    },
    {
      path: "/",
      icon: <FaArrowLeft />,
      label: "Back",
    },
  ];

  return (
    <motion.nav
      className="floating-navbar"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {menus.map((menu, index) => (
        <Link
          key={index}
          to={menu.path}
          className={
            location.pathname === menu.path ? "nav-item active" : "nav-item"
          }
        >
          <span className="nav-icon">{menu.icon}</span>
          <span className="nav-label">{menu.label}</span>
        </Link>
      ))}
    </motion.nav>
  );
}

export default Navbar;
