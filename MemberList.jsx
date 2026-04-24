import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "motion/react";
import { User, ArrowRight, Loader2 } from "lucide-react";

export default function MemberList() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get("/api/members");
        if (Array.isArray(res.data)) {
          setMembers(res.data);
        } else {
          console.error("API returned non-array data:", res.data);
          setMembers([]);
        }
      } catch (err) {
        console.error("Error fetching members:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="animate-spin text-[#111827]" size={40} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold text-center text-blue-600 uppercase tracking-wide mb-16">Meet Our Amazing Team</h2>

      {members.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400">No members found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col items-center p-6 border border-gray-100"
            >
              <div className="w-full aspect-square mb-6 overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={80} className="text-gray-300" />
                )}
              </div>
              <div className="text-center w-full space-y-2 mb-6">
                <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                <p className="text-sm font-medium text-gray-500">Roll Number: {member.rollNumber}</p>
              </div>
              <Link
                to={`/members/${member.id}`}
                className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded text-center hover:bg-blue-600 transition-colors uppercase text-sm"
              >
                View Details
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
