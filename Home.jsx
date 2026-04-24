import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-[#1e293b] text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold mb-4 tracking-wider">TEAM BLUE</h1>
        <p className="text-sm uppercase tracking-[0.2em] mb-12 opacity-80">Welcome to the BLUE Team Management</p>

        <div className="bg-[#1e40af] p-12 rounded-lg border border-white/10 shadow-2xl">
          <h2 className="text-xl font-bold mb-8 uppercase">Manage Team</h2>
          <div className="flex gap-4 justify-center">
            <Link
              to="/add"
              className="px-8 py-3 bg-white text-[#1e293b] font-bold rounded shadow-lg hover:bg-gray-100 transition-all border border-transparent"
            >
              Add Member
            </Link>
            <Link
              to="/members"
              className="px-8 py-3 bg-white text-[#1e293b] font-bold rounded shadow-lg hover:bg-gray-100 transition-all border border-transparent"
            >
              View Members
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
