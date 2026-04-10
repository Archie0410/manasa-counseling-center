import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAppointment, updateAppointment, deleteAppointment } from "../services/api";

export default function AppointmentDetail() {
  const { id } = useParams();
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  const [original, setOriginal] = useState(null);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) return;
    (async () => {
      setLoading(true);
      try {
        const res = await getAppointment(id, accessToken);
        setOriginal(res?.data);
        setForm(res?.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, accessToken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      await updateAppointment(id, form, accessToken);
      alert("Appointment updated successfully");
    } catch {
      alert("Update failed");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this appointment?"))
      return;
    try {
      await deleteAppointment(id, accessToken);
      alert("Appointment deleted");
      navigate("/dashboard");
    } catch {
      alert("Delete failed");
    }
  };

  if (loading || !original) return <p className="p-8">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 shadow-xl rounded-2xl">
      <h2 className="text-2xl font-bold mb-6">Appointment Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">First Name</label>
          <input name="firstName" value={form.firstName || ""} onChange={handleChange} className="input" />
        </div>
        <div>
          <label className="label">Last Name</label>
          <input name="lastName" value={form.lastName || ""} onChange={handleChange} className="input" />
        </div>
        <div>
          <label className="label">Email</label>
          <input name="email" value={form.email || ""} onChange={handleChange} className="input" />
        </div>
        <div>
          <label className="label">Phone Number</label>
          <input name="phoneNumber" value={form.phoneNumber || ""} onChange={handleChange} className="input" />
        </div>
      </div>
      <div className="mt-4">
        <label className="label">Address</label>
        <input name="address" value={form.address || ""} onChange={handleChange} className="input" />
      </div>
      <div className="mt-4">
        <label className="label">Message</label>
        <textarea name="message" value={form.message || ""} onChange={handleChange} rows={4} className="input resize-none" />
      </div>
      <div className="mt-4">
        <label className="label">Status</label>
        <select name="status" value={form.status || "pending"} onChange={handleChange} className="input bg-white">
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      <div className="flex gap-4 mt-8">
        <button onClick={handleUpdate} className="bg-[#594A66] text-white px-6 py-2 rounded-xl hover:bg-[#7F6AEE] transition">
          Update
        </button>
        <button onClick={handleDelete} className="bg-red-500 text-white px-6 py-2 rounded-xl hover:bg-red-600 transition">
          Delete
        </button>
      </div>
    </div>
  );
}
