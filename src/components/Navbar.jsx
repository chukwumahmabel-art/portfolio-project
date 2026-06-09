import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between bg-white shadow-md">
      
      {/* LEFT SIDE */}
      <div className="flex gap-6">
        <Link to="/" className="hover:text-purple-600">Home</Link>
        <Link to="/about" className="hover:text-purple-600">About</Link>
        <Link to="/contact" className="hover:text-purple-600">Contact</Link>
      </div>

      {/* CENTER NAME */}
      <div className="text-2xl font-bold tracking-widest text-purple-700">
        MABEL CHUKWUMAH
      </div>

      {/* RIGHT SIDE */}
      <div className="flex gap-6">
        <Link to="/skills" className="hover:text-purple-600">Skills</Link>
        <Link to="/projects" className="hover:text-purple-600">Projects</Link>
      </div>

    </nav>
  );
}

export default Navbar;