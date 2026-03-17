// src/components/StageTimeline.jsx

import { getDriveStage } from "../utils/eligibility";

export default function StageTimeline({ drive }) {
  const stage = getDriveStage(drive);

  const stages = [
    "upcoming",
    "applying",
    "aptitude",
    "shortlisting",
    "completed",
  ];

  return (
    <div className="flex justify-between items-center mb-6">
      {stages.map((s, i) => (
        <div key={i} className="flex-1 text-center">
          <div
            className={`h-2 ${
              s === stage
                ? "bg-indigo-600"
                : "bg-gray-300"
            }`}
          ></div>
          <p className="text-xs mt-1 capitalize">{s}</p>
        </div>
      ))}
    </div>
  );
}