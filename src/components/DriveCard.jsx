// src/components/DriveCard.jsx

import { useNavigate } from "react-router-dom";
import { getDriveStage } from "../utils/eligibility";

export default function DriveCard({ drive, applicationsCount = 0 }) {
  const navigate = useNavigate();

  const stage = getDriveStage(drive);

  const getStageColor = () => {
    switch (stage) {
      case "upcoming":
        return "bg-gray-400";
      case "applying":
        return "bg-blue-500";
      case "aptitude":
        return "bg-amber-500";
      case "shortlisting":
        return "bg-purple-500";
      case "completed":
        return "bg-green-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="p-4 border rounded shadow-sm bg-white">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">
          {drive.companyName}
        </h3>

        <span
          className={`text-white text-xs px-2 py-1 rounded ${getStageColor()}`}
        >
          {stage}
        </span>
      </div>

      <p className="text-gray-600">{drive.role}</p>
      <p className="text-sm">CTC: {drive.ctc}</p>

      <p className="text-sm mt-2">
        Applicants: {applicationsCount}
      </p>

      <p className="text-sm">
        Interview: {drive.interviewDate}
      </p>

      <button
        onClick={() => navigate(`/drive/${drive.id}`)}
        className="mt-3 bg-indigo-600 text-white px-4 py-1 rounded"
      >
        View Details
      </button>
    </div>
  );
}