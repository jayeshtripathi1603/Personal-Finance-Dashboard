import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center text-center min-h-[80vh] bg-gradient-to-b from-indigo-100 to-white">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
        Level Up Your Finances 💸
      </h1>
      <p className="text-lg text-gray-600 max-w-md">
        Track, analyze, and visualize your spending with an intelligent dashboard.
      </p>
      <button
        onClick={() => navigate("/login")}
        className="mt-8 bg-primary text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
      >
        Get Started
      </button>
    </div>
  );
}

export default Home;
