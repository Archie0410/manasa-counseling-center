import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAppointments } from "../services/api";

function statusClass(status) {
  switch (status) {
    case "approved":
      return "bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs";
    case "rejected":
      return "bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs";
    default:
      return "bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs";
  }
}

export default function Dashboard() {
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) return;
    (async () => {
      setLoading(true);
      try {
        const res = await getAppointments(accessToken);
        setAppointments(res?.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [accessToken]);

  if (loading) return <p className="p-8">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Appointments</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-3">Name</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Phone</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Created At</th>
              <th className="border p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {appointments.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-6 text-gray-500">
                  No appointments found
                </td>
              </tr>
            )}
            {appointments.map((a) => (
              <tr key={a._id} className="hover:bg-gray-50">
                <td className="border p-3">
                  {a.firstName} {a.lastName}
                </td>
                <td className="border p-3">{a.email}</td>
                <td className="border p-3">{a.phoneNumber}</td>
                <td className="border p-3">
                  <span className={statusClass(a.status)}>{a.status}</span>
                </td>
                <td className="border p-3">
                  {new Date(a.createdAt).toLocaleString()}
                </td>
                <td className="border p-3 text-center">
                  <button
                    className="bg-[#594A66] text-white px-4 py-1.5 rounded-lg text-xs hover:bg-[#7F6AEE] transition"
                    onClick={() =>
                      navigate(`/dashboard/appointments/${a._id}`)
                    }
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
