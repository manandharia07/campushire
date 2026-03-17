// src/utils/claudeApi.js

import { getAllStudents } from "./storage";
import { checkEligibility } from "./eligibility";

/**
 * =========================================
 * MOCK AGENTIC AI ENGINE
 * =========================================
 * This simulates the full agent pipeline:
 * 1. Screening
 * 2. Ranking
 * 3. Aptitude test generation
 * 4. Summary generation
 */

/**
 * Generate mock score based on resume content
 */
function generateMockScore(resumeText) {
  let score = 50;

  const text = resumeText.toLowerCase();

  if (text.includes("react")) score += 15;
  if (text.includes("node")) score += 10;
  if (text.includes("sql")) score += 10;
  if (text.includes("python")) score += 10;
  if (text.length > 500) score += 5;

  return Math.min(score, 95);
}

/**
 * Generate strengths
 */
function generateStrengths(resumeText) {
  const strengths = [];

  if (resumeText.includes("React")) strengths.push("Strong React skills");
  if (resumeText.includes("Node")) strengths.push("Backend experience");
  if (resumeText.includes("SQL")) strengths.push("Database knowledge");

  return strengths.slice(0, 3);
}

/**
 * Generate gaps
 */
function generateGaps(resumeText) {
  const gaps = [];

  if (!resumeText.includes("System Design"))
    gaps.push("Lacks system design exposure");

  if (!resumeText.includes("Testing"))
    gaps.push("Limited testing experience");

  return gaps.slice(0, 2);
}

/**
 * Generate aptitude questions
 */
function generateQuestions() {
  return Array.from({ length: 10 }).map((_, i) => ({
    question: `Sample Question ${i + 1}`,
    options: ["Option A", "Option B", "Option C", "Option D"],
    correctIndex: Math.floor(Math.random() * 4),
  }));
}

/**
 * =========================================
 * MAIN FUNCTION (Agent Entry Point)
 * =========================================
 */
export async function runHiringAgent(drive, onProgress) {
  const students = getAllStudents();

  // Step 1: Filter eligible students
  const eligibleStudents = students.filter((s) =>
    checkEligibility(s, drive).eligible
  );

  const results = [];
  let processed = 0;

  // Step 2: Simulate screening (agent step)
  for (const student of eligibleStudents) {
    const score = generateMockScore(student.resumeText);

    const strengths = generateStrengths(student.resumeText);
    const gaps = generateGaps(student.resumeText);

    const decision =
      score >= drive.screeningThreshold ? "pass" : "reject";

    const result = {
      id: student.id,
      name: student.name,
      score,
      strengths,
      gaps,
      decision,
      reason:
        decision === "pass"
          ? "Profile matches job requirements"
          : "Does not meet screening threshold",
    };

    results.push(result);

    processed++;
    if (onProgress) {
      onProgress(processed, eligibleStudents.length);
    }

    // Simulate delay (important for UI feel)
    await new Promise((res) => setTimeout(res, 300));
  }

  // Step 3: Ranking (agent step)
  const rankedCandidates = results
    .sort((a, b) => b.score - a.score)
    .map((c, i) => ({ ...c, rank: i + 1 }));

  // Step 4: Generate aptitude test
  const aptitudeQuestions = generateQuestions();

  // Step 5: Generate summary
  const passed = rankedCandidates.filter((c) => c.decision === "pass");

  const avgScore =
    rankedCandidates.reduce((sum, c) => sum + c.score, 0) /
    (rankedCandidates.length || 1);

  const shortlistSummary = `Out of ${
    eligibleStudents.length
  } applicants, ${passed.length} candidates were shortlisted. 
The average score was ${Math.round(
    avgScore
  )}%. Candidates show varied technical strengths and readiness.`;

  return {
    rankedCandidates,
    aptitudeQuestions,
    shortlistSummary,
  };
}