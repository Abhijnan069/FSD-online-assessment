import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Upload, CheckCircle, AlertCircle } from "lucide-react";

export default function AddMember() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    year: "",
    degree: "",
    aboutProject: "",
    hobbies: "",
    certificate: "",
    internship: "",
    aim: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });
      if (image) {
        data.append("image", image);
      }

      await axios.post("/api/members", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setSuccess(true);
      setTimeout(() => navigate("/members"), 1500);
    } catch (err) {
      console.error(err);
      setError("Failed to add member. Please check if the server is running and all fields are valid.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md border border-blue-100">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">Add Team Member</h2>

        {success && (
          <div className="mb-6 p-4 bg-green-100 text-green-700 rounded text-center">
            Member added successfully! Redirecting...
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Name</label>
            <input
              required
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Roll Number</label>
            <input
              required
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Year</label>
            <select
              required
              name="year"
              value={formData.year}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            >
              <option value="">Select Year</option>
              <option value="I Year">I Year</option>
              <option value="II Year">II Year</option>
              <option value="III Year">III Year</option>
              <option value="IV Year">IV Year</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Degree</label>
            <input
              required
              name="degree"
              value={formData.degree}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">About Project</label>
            <textarea
              name="aboutProject"
              value={formData.aboutProject}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Hobbies (comma separated)</label>
            <input
              name="hobbies"
              value={formData.hobbies}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Certificate</label>
            <input
              name="certificate"
              value={formData.certificate}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Internship</label>
            <input
              name="internship"
              value={formData.internship}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">About Your Aim</label>
            <textarea
              name="aim"
              value={formData.aim}
              onChange={handleInputChange}
              className="w-full p-2 border border-blue-200 rounded outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-2 pt-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="text-sm"
            />
            {preview && <img src={preview} alt="Preview" className="w-24 h-24 object-cover rounded border border-blue-200" />}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded hover:bg-blue-700 transition-colors mt-8"
          >
            {loading ? "SUBMITTING..." : "SUBMIT"}
          </button>
        </form>
      </div>
    </div>
  );
}
