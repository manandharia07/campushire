// src/components/AptitudeTest.jsx

import { useState, useEffect } from "react";
import {
  getApplication,
  getDrive,
  updateApplication,
} from "../utils/storage";
import { useParams } from "react-router-dom";

export default function AptitudeTest() {
  const { applicationId } = useParams();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [time, setTime] = useState(900); // 15 min
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const app = getApplication(applicationId);
    const drive = getDrive(app.driveId);

    setQuestions(drive.aptitudeQuestions || []);
  }, []);

  useEffect(() => {
    if (time <= 0) handleSubmit();

    const timer = setInterval(() => {
      setTime((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  const handleSelect = (index) => {
    const newAnswers = [...answers];
    newAnswers[current] = index;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    let score = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.correctIndex) score++;
    });

    updateApplication(applicationId, {
      aptitudeScore: score,
      aptitudeTotal: 10,
      aptitudeCompleted: true,
    });

    setSubmitted(true);
  };

  if (!questions.length) {
    return <div className="p-10">Loading test...</div>;
  }

  if (submitted) {
    return (
      <div className="p-10">
        <h1 className="text-xl font-bold">
          Test Completed
        </h1>
        <p>
          Score: {answers.filter((a, i) =>
            questions[i].correctIndex === a
          ).length}
          /10
        </p>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="p-10 max-w-xl mx-auto">
      <p className="mb-2">Time left: {time}s</p>

      <h2 className="font-bold">
        Q{current + 1}: {q.question}
      </h2>

      <div className="mt-4 space-y-2">
        {q.options.map((opt, i) => (
          <label key={i} className="block">
            <input
              type="radio"
              name="opt"
              onChange={() => handleSelect(i)}
            />{" "}
            {opt}
          </label>
        ))}
      </div>

      <button
        onClick={() =>
          current === questions.length - 1
            ? handleSubmit()
            : setCurrent(current + 1)
        }
        className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded"
      >
        {current === questions.length - 1
          ? "Submit"
          : "Next"}
      </button>
    </div>
  );
}