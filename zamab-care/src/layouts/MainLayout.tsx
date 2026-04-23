import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

function BackToTop() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-50"
    >
      <Link
        to="/"
        className="flex w-12 h-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-violet-700 text-xl text-white shadow-xl shadow-purple-500/40 transition-shadow hover:shadow-purple-500/60"
        aria-label="Back to home"
      >
        ↑
      </Link>
    </motion.div>
  );
}

export default function MainLayout() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
