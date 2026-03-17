// src/utils/storage.js

// ================= STUDENTS =================

const STUDENT_KEY = "campushire_students";

export function saveStudent(student) {
  const students = getAllStudents();
  students.push(student);
  localStorage.setItem(STUDENT_KEY, JSON.stringify(students));
}

export function getAllStudents() {
  return JSON.parse(localStorage.getItem(STUDENT_KEY)) || [];
}

export function getStudent(id) {
  return getAllStudents().find((s) => s.id === id);
}

export function getStudentByRollNo(rollNo) {
  return getAllStudents().find((s) => s.rollNo === rollNo);
}

export function updateStudent(id, updates) {
  const students = getAllStudents().map((s) =>
    s.id === id ? { ...s, ...updates } : s
  );
  localStorage.setItem(STUDENT_KEY, JSON.stringify(students));
}

// ================= DRIVES =================

const DRIVE_KEY = "campushire_drives";

export function saveDrive(drive) {
  const drives = getAllDrives();
  drives.push(drive);
  localStorage.setItem(DRIVE_KEY, JSON.stringify(drives));
}

export function getAllDrives() {
  return JSON.parse(localStorage.getItem(DRIVE_KEY)) || [];
}

export function getDrive(id) {
  return getAllDrives().find((d) => String(d.id) === String(id));
}

export function updateDrive(id, updates) {
  const drives = getAllDrives().map((d) =>
    String(d.id) === String(id) ? { ...d, ...updates } : d
  );
  localStorage.setItem(DRIVE_KEY, JSON.stringify(drives));
}

// ================= APPLICATIONS =================

const APP_KEY = "campushire_applications";

export function saveApplication(app) {
  const apps = getAllApplications();
  apps.push(app);
  localStorage.setItem(APP_KEY, JSON.stringify(apps));
}

export function getAllApplications() {
  return JSON.parse(localStorage.getItem(APP_KEY)) || [];
}

export function getApplicationsByDrive(driveId) {
  return getAllApplications().filter(
    (a) => String(a.driveId) === String(driveId)
  );
}

export function getApplicationsByStudent(studentId) {
  return getAllApplications().filter(
    (a) => String(a.studentId) === String(studentId)
  );
}

export function getApplication(id) {
  return getAllApplications().find((a) => a.id === id);
}

export function updateApplication(id, updates) {
  const apps = getAllApplications().map((a) =>
    a.id === id ? { ...a, ...updates } : a
  );
  localStorage.setItem(APP_KEY, JSON.stringify(apps));
}