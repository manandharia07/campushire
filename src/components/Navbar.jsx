import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-white shadow px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold text-indigo-600">
        CampusHire
      </h1>

      <div className="flex gap-4 text-sm">
        <Link to="/" className="hover:text-indigo-600">Register</Link>
        <Link to="/portal" className="hover:text-indigo-600">Student Portal</Link>
        <Link to="/create-drive" className="hover:text-indigo-600">Create Drive</Link>
      </div>
    </div>
  );
}