// src/pages/StudentRegister.jsx

import { useState } from "react";
import { extractTextFromPDF } from "../utils/parseResume";
import { saveStudent } from "../utils/storage";

export default function StudentRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rollNo: "",
    branch: "CSE",
    cgpa: "",
    hasBacklog: false,
    batchYear: "2025",
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [error, setError] = useState("");

  /**
   * Handle input change
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /**
   * Handle file upload
   */
  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (selected && selected.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }

    setFile(selected);
    setError("");
  };

  /**
   * Handle submit
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please upload your resume");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Extract text from PDF
      const resumeText = await extractTextFromPDF(file);

      if (!resumeText) {
        throw new Error(
          "Could not read this PDF. Please upload a text-based PDF."
        );
      }

      // Create student object
      const student = {
        id: "stu_" + Date.now(),
        name: form.name,
        email: form.email,
        rollNo: form.rollNo,
        branch: form.branch,
        cgpa: parseFloat(form.cgpa),
        hasBacklog: form.hasBacklog,
        batchYear: form.batchYear,
        resumeText,
        resumeFileName: file.name,
        registeredAt: Date.now(),
      };

      // Save to storage
      saveStudent(student);

      // Show success
      setSuccessData(student);
    } catch (err) {
      setError(err.message || "Something went wrong");
    }

    setLoading(false);
  };

  /**
   * SUCCESS SCREEN
   */
  if (successData) {
    return (
      <div className="p-10 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          Registration Successful 🎉
        </h1>

        <div className="bg-gray-100 p-4 rounded-lg space-y-2">
          <p><strong>Name:</strong> {successData.name}</p>
          <p><strong>Roll No:</strong> {successData.rollNo}</p>
          <p><strong>Branch:</strong> {successData.branch}</p>
          <p><strong>CGPA:</strong> {successData.cgpa}</p>
        </div>

        <p className="mt-4 text-gray-600">
          You can now go to the student portal and apply for drives.
        </p>
      </div>
    );
  }

  /**
   * FORM UI
   */
  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Student Registration
      </h1>

      {error && (
        <div className="bg-red-100 text-red-600 p-3 mb-4 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="rollNo"
          placeholder="Roll Number"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <select
          name="branch"
          className="w-full p-2 border rounded"
          onChange={handleChange}
        >
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
          <option value="Civil">Civil</option>
          <option value="EE">EE</option>
        </select>

        <input
          type="number"
          step="0.1"
          name="cgpa"
          placeholder="CGPA"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="hasBacklog"
            onChange={handleChange}
          />
          Active Backlogs?
        </label>

        <select
          name="batchYear"
          className="w-full p-2 border rounded"
          onChange={handleChange}
        >
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </select>

        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="w-full"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded"
        >
          {loading ? "Processing..." : "Register"}
        </button>

      </form>
    </div>
  );
}