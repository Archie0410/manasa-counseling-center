import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { changePassword } from "../services/api";

export default function ChangePassword() {
  const { accessToken, logout } = useAuth();
  const [current, setCurrent] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!current || !newPass || !confirm) {
      setError("All fields are required");
      return;
    }
    if (newPass.length < 6) {
      setError("New password must be at least 6 characters");
      return;
    }
    if (newPass !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await changePassword({ currentPassword: current, newPassword: newPass }, accessToken);
      setSuccess(true);
      setTimeout(() => logout(), 2000);
    } catch (err) {
      setError(err?.response?.data?.message || "Password change failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-xl rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Change Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1 text-gray-700">Current Password</label>
          <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-gray-800 outline-none" />
        </div>
        <div>
          <label className="block font-medium mb-1 text-gray-700">New Password</label>
          <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-gray-800 outline-none" />
        </div>
        <div>
          <label className="block font-medium mb-1 text-gray-700">Confirm New Password</label>
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-gray-800 outline-none" />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {success && <p className="text-green-600 text-sm">Password updated successfully. Logging out.</p>}
        <button type="submit" disabled={loading} className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 transition disabled:opacity-50">
          {loading ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
