// src/utils/eligibility.js

/**
 * =========================================
 * CHECK ELIGIBILITY
 * =========================================
 */

export function checkEligibility(student, drive) {
  const reasons = [];

  // 1. Branch check
  if (!drive.eligibleBranches.includes(student.branch)) {
    reasons.push(`Branch ${student.branch} not eligible`);
  }

  // 2. CGPA check
  if (student.cgpa < drive.minCGPA) {
    reasons.push(
      `CGPA ${student.cgpa} below minimum ${drive.minCGPA}`
    );
  }

  // 3. Backlog check
  if (!drive.allowBacklogs && student.hasBacklog) {
    reasons.push("Backlogs not allowed");
  }

  // 4. Batch year check
  if (student.batchYear !== drive.batchYear) {
    reasons.push(
      `Batch ${student.batchYear} not eligible (required ${drive.batchYear})`
    );
  }

  return {
    eligible: reasons.length === 0,
    reasons,
  };
}

/**
 * =========================================
 * DRIVE STAGE LOGIC
 * =========================================
 */

export function getDriveStage(drive) {
  const today = new Date();

  const applicationOpen = new Date(drive.applicationOpen);
  const applicationClose = new Date(drive.applicationClose);
  const aptitudeStart = new Date(drive.aptitudeStart);
  const aptitudeEnd = new Date(drive.aptitudeEnd);
  const interviewDate = new Date(drive.interviewDate);

  // Upcoming
  if (today < applicationOpen) {
    return "upcoming";
  }

  // Application window
  if (today >= applicationOpen && today <= applicationClose) {
    return "applying";
  }

  // Aptitude phase
  if (today >= aptitudeStart && today <= aptitudeEnd) {
    return "aptitude";
  }

  // Shortlisting phase (after aptitude, before interview)
  if (today > aptitudeEnd && today < interviewDate) {
    return "shortlisting";
  }

  // Completed
  if (today >= interviewDate) {
    return "completed";
  }

  return "upcoming"; // fallback
}