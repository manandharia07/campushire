// src/components/CandidateRow.jsx

export default function CandidateRow({ candidate, application, onToggle }) {
  return (
    <tr className="border-t text-center">
      <td>{candidate.rank}</td>
      <td>{candidate.name}</td>

      <td>
        <div className="w-24 mx-auto bg-gray-200 rounded">
          <div
            className={`h-2 rounded ${
              candidate.score > 75
                ? "bg-green-500"
                : candidate.score >= 60
                ? "bg-amber-500"
                : "bg-red-500"
            }`}
            style={{ width: `${candidate.score}%` }}
          ></div>
        </div>
        <span className="text-sm">{candidate.score}</span>
      </td>

      <td
        className={
          candidate.decision === "pass"
            ? "text-green-600"
            : "text-red-600"
        }
      >
        {candidate.decision}
      </td>

      <td className="text-sm">{candidate.reason}</td>

      <td>
        {application && (
          <button
            onClick={() =>
              onToggle(application.id, application.interviewFlag)
            }
            className={`px-3 py-1 rounded ${
              application.interviewFlag
                ? "bg-green-500 text-white"
                : "bg-gray-300"
            }`}
          >
            {application.interviewFlag ? "Yes" : "No"}
          </button>
        )}
      </td>
    </tr>
  );
}