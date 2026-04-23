import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/logo.png";
import { HEAD_OFFICE_SINGLE, REFERRALS_EMAIL } from "../site/contact";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Longfield House", to: "/longfield-house" },
  { label: "Care approach", to: "/care-approach" },
  { label: "Referrals", to: "/referrals" },
  { label: "Careers", to: "/careers" },
  { label: "News", to: "/news" },
  { label: "Get in touch", to: "/contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap ${
    isActive
      ? "text-purple-700"
      : "text-gray-600 hover:text-purple-700 hover:bg-purple-50"
  }`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="hidden lg:block bg-gradient-to-r from-purple-950 to-purple-900 text-white/70 text-xs">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-2 max-w-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block flex-shrink-0" />
              {HEAD_OFFICE_SINGLE}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block flex-shrink-0" />
              <a
                href={`mailto:${REFERRALS_EMAIL}`}
                className="hover:text-white transition-colors"
              >
                {REFERRALS_EMAIL}
              </a>
            </span>
          </div>
          <div className="flex gap-3 items-center">
            <span className="text-purple-300 hidden xl:inline">
              Mon–Fri: 09:00–21:00
            </span>
            <div className="flex gap-2 ml-3">
              {["fb", "li", "ig"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-6 h-6 rounded-full bg-white/10 hover:bg-purple-600 transition-colors flex items-center justify-center text-xs"
                >
                  {s === "fb" ? "f" : s === "li" ? "in" : "✦"}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "nav-glass shadow-lg shadow-purple-900/10" : "bg-white/95"}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <NavLink to="/" className="flex items-center gap-3 group">
              <img
                src={Logo}
                alt="Zamab Care Logo"
                className="w-full h-14 object-cover"
              />
            </NavLink>

            <div className="hidden lg:flex items-center gap-0.5 flex-nowrap justify-end flex-1 min-w-0 ml-4">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClass}>
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute inset-0 bg-purple-50 rounded-lg -z-10"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <NavLink
                to="/contact"
                className="btn-primary-custom text-sm py-3 px-6 flex items-center gap-2"
              >
                <Heart className="w-4 h-4" />
                Make a Referral
              </NavLink>
            </div> */}

            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-purple-50 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="w-5 h-5 text-purple-700" />
              ) : (
                <Menu className="w-5 h-5 text-purple-700" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-purple-100 bg-white"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2.5 px-4 rounded-lg text-sm font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                {/* <NavLink
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary-custom mt-3 text-center text-sm"
                >
                  Make a Referral
                </NavLink> */}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
