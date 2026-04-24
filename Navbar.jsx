import { Link } from "react-router-dom";
import { Users, UserPlus, Home as HomeIcon } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 py-4 shadow-sm">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tighter uppercase italic">
          TEAM BLUE
        </Link>
        <div className="flex space-x-8">
          <Link to="/" className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors uppercase tracking-wider">
            <HomeIcon size={16} /> Home
          </Link>
          <Link to="/members" className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors uppercase tracking-wider">
            <Users size={16} /> Team
          </Link>
          <Link to="/add" className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors uppercase tracking-wider">
            <UserPlus size={16} /> Add Member
          </Link>
        </div>
      </div>
    </nav>
  );
}
