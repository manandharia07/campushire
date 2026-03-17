import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentRegister from "./pages/StudentRegister";
import StudentPortal from "./pages/StudentPortal";
import CreateDrive from "./pages/CreateDrive";
import ApplyDrive from "./pages/ApplyDrive";
import DriveDetails from "./pages/DriveDetails";
import Navbar from "./components/Navbar";
// import Navbar from "./components/Navbar";
import AptitudeTest from "./components/AptitudeTest";
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<StudentRegister />} />
        <Route path="/register" element={<StudentRegister />} />
        <Route path="/portal" element={<StudentPortal />} />
        <Route path="/create-drive" element={<CreateDrive />} />
        <Route path="/apply/:driveId" element={<ApplyDrive />} />
        <Route path="/drive/:id" element={<DriveDetails />} />
        <Route path="/test/:applicationId" element={<AptitudeTest />} />
      </Routes>
    </BrowserRouter>
  );
}