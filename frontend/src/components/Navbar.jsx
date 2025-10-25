import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-primary text-white px-6 py-3 flex justify-between items-center shadow-md">
      <Link to="/" className="text-xl font-bold tracking-wide">💰 FinanceTracker</Link>
      <div className="space-x-6">
        <Link to="/" className="text-black hover:text-accent">Home</Link>
        <Link to="/dashboard" className="text-black hover:text-accent">Dashboard</Link>
        <Link to="/login" className="text-black hover:text-accent">Login</Link>
        <Link to="/signup" className="text-black hover:text-accent">Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;
