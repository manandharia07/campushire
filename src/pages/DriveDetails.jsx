import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getDrive,
  getApplicationsByDrive,
  updateApplication,
} from "../utils/storage";
import { runHiringAgent } from "../utils/claudeApi";

export default function DriveDetails() {
  const { id } = useParams();

  const [drive, setDrive] = useState(null);
  const [applications, setApplications] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");

  useEffect(() => {
    if (!id) return;

    const d = getDrive(id);
    const apps = getApplicationsByDrive(id);

    setDrive(d);
    setApplications(apps);
  }, [id]);

  const handleRunAI = async () => {
    if (!drive) return;

    setLoading(true);
    setResults([]);

    try {
      const res = await runHiringAgent(drive, (done, total) => {
        setProgress(`Screening ${done}/${total}`);
      });

      setResults(res.rankedCandidates);

      // Update applications
      res.rankedCandidates.forEach((c) => {
        const app = applications.find(
          (a) => String(a.studentId) === String(c.id)
        );

        if (app) {
          updateApplication(app.id, {
            aiScore: c.score,
            screeningDecision: c.decision,
            aiReason: c.reason,
          });
        }
      });

      // Refresh applications
      setApplications(getApplicationsByDrive(id));

    } catch (err) {
      console.error(err);
      alert("AI failed");
    }

    setLoading(false);
  };

  const toggleInterview = (appId, current) => {
    updateApplication(appId, {
      interviewFlag: !current,
    });

    setApplications(getApplicationsByDrive(id));
  };

  // ===== SAFETY UI =====
  if (!drive) {
    return (
      <div className="p-10">
        <h2 className="text-red-500 text-xl">Drive not found</h2>
        <p className="text-gray-500">ID: {id}</p>
      </div>
    );
  }

  return (
    <div className="p-10">
      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-2">
        {drive.companyName} - {drive.role}
      </h1>
      <p className="text-gray-600 mb-6">CTC: {drive.ctc}</p>

      {/* RUN AI */}
      <button
        onClick={handleRunAI}
        disabled={loading}
        className="bg-indigo-600 text-white px-6 py-2 rounded mb-4"
      >
        {loading ? "Processing..." : "Run AI Analysis"}
      </button>

      {progress && (
        <p className="text-sm text-gray-600 mb-4">{progress}</p>
      )}

      {/* EMPTY STATE */}
      {applications.length === 0 && (
        <p className="text-gray-500">
          No applications yet. Students need to apply first.
        </p>
      )}

      {/* TABLE */}
      {results.length > 0 && (
        <table className="w-full border mt-4">
          <thead className="bg-gray-100">
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Score</th>
              <th>Status</th>
              <th>Interview</th>
            </tr>
          </thead>

          <tbody>
            {results.map((c) => {
              const app = applications.find(
                (a) => String(a.studentId) === String(c.id)
              );

              return (
                <tr key={c.id} className="text-center border-t">
                  <td>{c.rank}</td>
                  <td>{c.name}</td>
                  <td>{c.score}</td>

                  <td
                    className={
                      c.decision === "pass"
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {c.decision}
                  </td>

                  <td>
                    {app && (
                      <button
                        onClick={() =>
                          toggleInterview(app.id, app.interviewFlag)
                        }
                        className={`px-3 py-1 rounded ${
                          app.interviewFlag
                            ? "bg-green-500 text-white"
                            : "bg-gray-300"
                        }`}
                      >
                        {app.interviewFlag ? "Yes" : "No"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}