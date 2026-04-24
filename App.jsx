import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddMember from "./pages/AddMember";
import MemberList from "./pages/MemberList";
import MemberDetail from "./pages/MemberDetail";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f0f9ff]">
        <Navbar />
        <main className="w-full">
          <Routes>
             <Route path="/" element={<Home />} />
             <Route path="/add" element={<AddMember />} />
             <Route path="/members" element={<MemberList />} />
             <Route path="/members/:id" element={<MemberDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
