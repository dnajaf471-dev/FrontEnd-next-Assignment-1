"use client"; // Important for using state/hooks

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import "./globals.css"; 

// Correct imports for your .jsx components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Coreservices from "./components/Coreservices";
import MedicalServices from "./components/MedicalServices";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";

export default function Page() {
  const [showLogin, setShowLogin] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };

  // Decide which component to render based on path
  const renderPage = () => {
    switch (pathname) {
      case "/services":
        return <Coreservices />;
      case "/medical":
        return <MedicalServices />;
      case "/about":
        return <About />;
      case "/contact":
        return <Contact />;
      case "/dashboard":
        return (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        );
      default:
        return (
          <Hero
            onBookClick={() => {
              setShowLogin(true);
              setIsRegistering(false);
            }}
          />
        );
    }
  };

  return (
    <div className="font-sans bg-gradient-to-b from-blue-50 via-white to-blue-100 min-h-screen text-gray-800">
      {/* Navbar always at top */}
      <Navbar />

      {/* Main content based on route */}
      {renderPage()}

      {/* Footer, except for dashboard */}
      {pathname !== "/dashboard" && <Footer />}

      {/* Login/Register Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-8 rounded-2xl w-[420px] max-w-[90%] max-h-[90vh] shadow-2xl relative overflow-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md transition-transform hover:scale-110 z-50"
                onClick={() => setShowLogin(false)}
              >
                ✖
              </button>

              <h2 className="text-2xl font-semibold text-center mb-6 text-gray-700">
                {isRegistering ? "Create an Account 🩺" : "Welcome Back 👋"}
              </h2>

              {isRegistering ? (
                <Register onSwitch={() => setIsRegistering(false)} />
              ) : (
                <Login onSwitch={() => setIsRegistering(true)} onSuccess={handleLoginSuccess} />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
