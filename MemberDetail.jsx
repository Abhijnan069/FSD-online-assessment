import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "motion/react";
import { ArrowLeft, User, Briefcase, Award, GraduationCap, Target, Heart } from "lucide-react";

export default function MemberDetail() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await axios.get(`/api/members/${id}`);
        setMember(res.data);
      } catch (err) {
        console.error("Error fetching member:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) return <div className="text-center py-24 animate-pulse uppercase tracking-widest font-mono text-[#D1D5DB]">Processing Record...</div>;
  if (!member) return <div className="text-center py-24">Entry not found.</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-100">
        <div className="w-full aspect-square bg-gray-50 flex items-center justify-center p-6">
          {member.image ? (
            <img src={member.image} alt={member.name} className="w-full h-full object-cover rounded-lg shadow-md" />
          ) : (
            <User size={120} className="text-gray-300" />
          )}
        </div>

        <div className="p-8 space-y-6">
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-gray-800">{member.name}</h1>
            <p className="text-blue-600 font-medium">{member.degree} - {member.year}</p>
          </div>

          <div className="space-y-4 text-sm text-gray-600 border-t pt-6">
            <div className="flex justify-between">
              <span className="font-bold text-gray-800">Roll Number:</span>
              <span>{member.rollNumber}</span>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-gray-800">Project:</p>
              <p className="bg-gray-50 p-3 rounded">{member.aboutProject || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-gray-800">Certificate:</span>
              <span>{member.certificate || "N/A"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-gray-800">Internship:</span>
              <span>{member.internship || "N/A"}</span>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-gray-800">About Your Aim:</p>
              <p className="bg-gray-50 p-3 rounded">{member.aim || "N/A"}</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-gray-800">Hobbies:</p>
              <div className="flex flex-wrap gap-2">
                {member.hobbies?.map((hobby, i) => (
                  <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                    {hobby}
                  </span>
                )) || "N/A"}
              </div>
            </div>
          </div>

          <div className="pt-6">
            <Link
              to="/members"
              className="block w-full border-2 border-blue-500 text-blue-500 font-bold py-2 rounded text-center hover:bg-blue-500 hover:text-white transition-all uppercase text-sm"
            >
              Back to Team
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
