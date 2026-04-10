import { useState } from "react";
import { motion } from "framer-motion";
import { createAppointment } from "../../services/api";
import heroOne from "../../assets/heroOne.png";

export default function AppointmentForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await createAppointment(form);
      if (res.success === false) {
        setStatus({ type: "error", message: res.message });
      } else {
        setStatus({ type: "success", message: "Appointment booked successfully!" });
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
          address: "",
          message: "",
        });
      }
    } catch {
      setStatus({ type: "error", message: "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative py-20 bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${heroOne})` }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-start text-white">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <hr className="w-16 border border-white" />
            <h3 className="text-xl font-light">Our Appointment</h3>
          </div>
          <h2 className="text-4xl md:text-[52px] font-extralight mb-6 leading-tight">
            Book an Appointment
          </h2>
          <p className="text-white/80 text-lg max-w-md">
            Schedule your session with ease. Fill out the form and our team will
            get back to you shortly.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white text-gray-700 rounded-3xl p-10 shadow-2xl space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First Name"
              className="input"
              required
            />
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="input"
              required
            />
          </div>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="input"
            required
          />
          <input
            type="tel"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            placeholder="Phone Number"
            className="input"
            required
          />
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="input"
            required
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Message (optional)"
            rows={4}
            className="input resize-none"
          />

          {status && (
            <div
              className={`rounded-xl px-4 py-3 text-sm ${
                status.type === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-[#594A66] text-white text-sm tracking-wide py-4 rounded-full hover:bg-[#7F6AEE] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Booking..." : "Book Appointment"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
