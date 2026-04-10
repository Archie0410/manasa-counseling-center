import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-[200] text-[#594A66] mb-4">404</h1>
      <h2 className="text-2xl font-[300] text-gray-700 mb-6">
        Page Not Found
      </h2>
      <p className="text-gray-500 mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="bg-[#594A66] text-white px-8 py-3 rounded-full hover:bg-[#45494F] transition"
      >
        Go Home
      </Link>
    </div>
  );
}
