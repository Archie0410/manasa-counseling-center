import axios from "axios";

const api = axios.create({
  baseURL: "https://manasa-prod-api.onrender.com/api",
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

export const createAppointment = async (data) => {
  try {
    return (await api.post("/appointments", data)).data;
  } catch (err) {
    return {
      success: false,
      message:
        err.response?.data?.message ||
        "Something went wrong while submitting appointment.",
    };
  }
};

export const getAppointments = async (token) => {
  const { data } = await api.get("/appointments", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const getAppointment = async (id, token) => {
  const { data } = await api.get(`/appointments/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const updateAppointment = async (id, body, token) => {
  const { data } = await api.put(`/appointments/${id}`, body, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const deleteAppointment = async (id, token) => {
  const { data } = await api.delete(`/appointments/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const loginUser = async (credentials) => {
  const { data } = await api.post("/auth", credentials);
  return data;
};

export const changePassword = async (body, token) => {
  const { data } = await api.patch("/auth/change-password", body, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};
