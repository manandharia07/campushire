// src/pages/ApplyDrive.jsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getDrive,
  getStudentByRollNo,
  saveApplication,
} from "../utils/storage";
import { checkEligibility } from "../utils/eligibility";
import { runHiringAgent } from "../utils/claudeApi";

export default function ApplyDrive() {
  const { driveId } = useParams();

  const [drive, setDrive] = useState(null);
  const [student, setStudent] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  /**
   * Load data
   */
  useEffect(() => {
    const d = getDrive(driveId);
    setDrive(d);

    const rollNo = prompt("Enter your roll number");
    const s = getStudentByRollNo(rollNo);
    setStudent(s);
  }, [driveId]);

  /**
   * Apply logic
   */
  const handleApply = async () => {
    if (!student || !drive) return;

    const { eligible, reasons } = checkEligibility(student, drive);

    if (!eligible) {
      alert("Not eligible: " + reasons.join(", "));
      return;
    }

    setLoading(true);

    try {
      // Run AI (mock)
      const res = await runHiringAgent(drive);

      // Find this student result
      const candidate = res.rankedCandidates.find(
        (c) => c.id === student.id
      );

      // Save application
      const application = {
        id: "app_" + Date.now(),
        driveId: drive.id,
        studentId: student.id,
        aiScore: candidate?.score || 0,
        aiStrengths: candidate?.strengths || [],
        aiGaps: candidate?.gaps || [],
        aiReason: candidate?.reason || "",
        screeningDecision: candidate?.decision || "reject",
        aptitudeScore: 0,
        aptitudeTotal: 10,
        aptitudeCompleted: false,
        interviewFlag: false,
        appliedAt: Date.now(),
      };

      saveApplication(application);

      setResult(application);
    } catch (err) {
      console.error(err);
      alert("AI failed");
    }

    setLoading(false);
  };

  if (!drive || !student) {
    return <div className="p-6 max-w-4xl mx-auto bg-white shadow rounded"><div className="text-center py-10">
  <div className="animate-spin h-6 w-6 border-2 border-indigo-600 border-t-transparent rounded-full mx-auto"></div>
</div></div>;
  }

  /**
   * RESULT VIEW
   */
  if (result) {
    return (
      <div className="p-10 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">
          Application Result
        </h1>

        <p className="mb-2">
          <strong>Score:</strong> {result.aiScore}
        </p>

        <p className="mb-2">
          <strong>Status:</strong>{" "}
          <span
            className={
              result.screeningDecision === "pass"
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {result.screeningDecision.toUpperCase()}
          </span>
        </p>

        <div className="mb-2">
          <strong>Strengths:</strong>
          <ul className="list-disc ml-5">
            {result.aiStrengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="mb-2">
          <strong>Gaps:</strong>
          <ul className="list-disc ml-5">
            {result.aiGaps.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </div>

        {result.screeningDecision === "pass" && (
          <p className="mt-4 text-green-600">
            You qualify for the aptitude test 🎉
          </p>
        )}

        {result.screeningDecision === "reject" && (
          <p className="mt-4 text-red-600">
            Sorry, you did not qualify.
          </p>
        )}
      </div>
    );
  }

  /**
   * APPLY VIEW
   */
  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        {drive.companyName} - {drive.role}
      </h1>

      <p className="mb-2">
        <strong>CTC:</strong> {drive.ctc}
      </p>

      <p className="mb-4">{drive.jobDescription}</p>

      <button
        onClick={handleApply}
        disabled={loading}
        className="bg-indigo-600 text-white px-6 py-2 rounded"
      >
        {loading ? "Processing..." : "Apply Now"}
      </button>
    </div>
  );
}