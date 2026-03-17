import { useState } from "react";
import { saveDrive } from "../utils/storage";
import { useNavigate } from "react-router-dom";

export default function CreateDrive() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: "",
    role: "",
    ctc: "",
    jobDescription: "",
    eligibleBranches: [],
    minCGPA: 6,
    allowBacklogs: false,
    batchYear: "2025",
    screeningThreshold: 60,
    applicationOpen: "",
    applicationClose: "",
    aptitudeStart: "",
    aptitudeEnd: "",
    interviewDate: "",
    hrName: "",
    hrEmail: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleBranchChange = (branch) => {
    setForm((prev) => {
      const exists = prev.eligibleBranches.includes(branch);

      return {
        ...prev,
        eligibleBranches: exists
          ? prev.eligibleBranches.filter((b) => b !== branch)
          : [...prev.eligibleBranches, branch],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const drive = {
      id: "drive_" + Date.now(),
      ...form,
      status: "active",
      aptitudeQuestions: [],
      createdAt: Date.now(),
    };

    saveDrive(drive);

    // redirect correctly
    navigate(`/drive/${drive.id}`);
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Create New Drive
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input name="companyName" placeholder="Company Name" className="w-full p-2 border rounded" onChange={handleChange} required />
        <input name="role" placeholder="Role" className="w-full p-2 border rounded" onChange={handleChange} required />
        <input name="ctc" placeholder="CTC" className="w-full p-2 border rounded" onChange={handleChange} required />

        <textarea name="jobDescription" placeholder="Job Description" className="w-full p-2 border rounded" onChange={handleChange} required />

        <div>
          <p>Eligible Branches</p>
          {["CSE", "IT", "ECE", "ME", "Civil", "EE"].map((b) => (
            <label key={b} className="mr-2">
              <input type="checkbox" onChange={() => handleBranchChange(b)} /> {b}
            </label>
          ))}
        </div>

        <input type="number" step="0.1" name="minCGPA" className="w-full p-2 border rounded" onChange={handleChange} />

        <label>
          <input type="checkbox" name="allowBacklogs" onChange={handleChange} /> Allow Backlogs
        </label>

        <select name="batchYear" className="w-full p-2 border rounded" onChange={handleChange}>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </select>

        <input type="number" name="screeningThreshold" className="w-full p-2 border rounded" onChange={handleChange} />

        <input type="date" name="applicationOpen" className="w-full p-2 border rounded" onChange={handleChange} />
        <input type="date" name="applicationClose" className="w-full p-2 border rounded" onChange={handleChange} />
        <input type="date" name="aptitudeStart" className="w-full p-2 border rounded" onChange={handleChange} />
        <input type="date" name="aptitudeEnd" className="w-full p-2 border rounded" onChange={handleChange} />
        <input type="date" name="interviewDate" className="w-full p-2 border rounded" onChange={handleChange} />

        <input name="hrName" placeholder="HR Name" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="hrEmail" placeholder="HR Email" className="w-full p-2 border rounded" onChange={handleChange} />

        <button className="w-full bg-indigo-600 text-white py-2 rounded">
          Create Drive
        </button>
      </form>
    </div>
  );
}