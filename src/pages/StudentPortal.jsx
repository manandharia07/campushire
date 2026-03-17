import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getStudentByRollNo,
  getAllDrives,
} from "../utils/storage";
import {
  checkEligibility,
  getDriveStage,
} from "../utils/eligibility";

export default function StudentPortal() {
  const navigate = useNavigate();

  const [rollNo, setRollNo] = useState("");
  const [student, setStudent] = useState(null);
  const [drives, setDrives] = useState([]);

  /**
   * Login handler
   */
  const handleLogin = () => {
    const found = getStudentByRollNo(rollNo);

    if (!found) {
      alert("Student not found");
      return;
    }

    setStudent(found);
    setDrives(getAllDrives());
  };

  /**
   * LOGIN SCREEN
   */
  if (!student) {
    return (
      <div className="p-10 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">
          Student Portal
        </h1>

        <input
          type="text"
          placeholder="Enter Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded"
        >
          Login
        </button>
      </div>
    );
  }

  /**
   * DASHBOARD
   */
  return (
    <div className="p-10">
      {/* Profile */}
      <div className="mb-6 p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-bold">{student.name}</h2>
        <p>
          {student.branch} | CGPA: {student.cgpa}
        </p>
      </div>

      <h2 className="text-xl font-semibold mb-4">
        Available Drives
      </h2>

      {drives.length === 0 && (
        <p className="text-gray-500">
          No drives available yet. Please check later.
        </p>
      )}

      <div className="space-y-4">
        {drives.map((drive) => {
          const { eligible, reasons } = checkEligibility(student, drive);
          const stage = getDriveStage(drive);

          return (
            <div
              key={drive.id}
              className={`p-4 border rounded ${
                eligible
                  ? "bg-white"
                  : "bg-gray-100 opacity-70"
              }`}
            >
              <h3 className="font-bold text-lg">
                {drive.companyName} - {drive.role}
              </h3>

              <p className="text-sm text-gray-600">
                CTC: {drive.ctc}
              </p>

              <p className="text-sm">
                Stage:{" "}
                <span className="font-medium capitalize">
                  {stage}
                </span>
              </p>

              {eligible ? (
                <button
                  onClick={() => navigate(`/apply/${drive.id}`)}
                  className="mt-3 bg-green-500 text-white px-4 py-1 rounded"
                >
                  Apply
                </button>
              ) : (
                <div className="text-red-500 mt-2 text-sm">
                  Not eligible:
                  <ul className="list-disc ml-5">
                    {reasons.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}