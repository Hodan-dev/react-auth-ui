import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-xl font-semibold mb-4 text-center">Register</h2>

        <input className="w-full p-2 mb-3 border rounded" placeholder="Email" />
        <input
          className="w-full p-2 mb-4 border rounded"
          placeholder="Password"
          type="password"
        />

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}
