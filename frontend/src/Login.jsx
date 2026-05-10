import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "./api";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ UserName: "", Password: "", ProfileImage: "" });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("cargoToken")) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const uploadImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessageType("error");
      setMessage("Please choose a valid image file.");
      return;
    }

    if (file.size > 500 * 1024) {
      setMessageType("error");
      setMessage("Image is too large. Choose an image under 500KB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({ ...current, ProfileImage: reader.result }));
      setMessage("");
    };
    reader.readAsDataURL(file);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setMessage("");
    setMessageType("error");
    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const { data } = await api.post(endpoint, form);

      if (mode === "register") {
        setMode("login");
        setForm({ UserName: form.UserName, Password: "", ProfileImage: "" });
        setMessageType("success");
        setMessage(data.message || "Manager registered successfully. Please login.");
        return;
      }

      localStorage.setItem("cargoToken", data.token);
      localStorage.setItem("cargoManager", JSON.stringify(data.manager));
      navigate("/", { replace: true });
    } catch (error) {
      const serverMessage =
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message;

      setMessage(serverMessage || error.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-8">
      <section className="w-full max-w-md bg-white border border-slate-200 rounded-lg shadow p-6">
        <div className="mb-6">
          <p className="text-sm font-bold text-blue-600">Cargo LTD IMS</p>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {mode === "login" ? "Manager Login" : "Create Manager"}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6 bg-slate-100 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`py-2 rounded-md font-bold ${mode === "login" ? "bg-blue-600 text-white" : "text-slate-600"}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`py-2 rounded-md font-bold ${mode === "register" ? "bg-blue-600 text-white" : "text-slate-600"}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={submitForm} className="space-y-4">
          {mode === "register" && (
            <div className="rounded-lg border border-dashed border-blue-300 bg-blue-50 p-4">
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-lg border-2 border-white bg-white shadow-sm">
                  {form.ProfileImage ? (
                    <img
                      src={form.ProfileImage}
                      alt="Manager preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-extrabold text-blue-600">+</span>
                  )}
                </div>

                <label className="flex-1 cursor-pointer">
                  <span className="block text-sm font-extrabold text-slate-800">Manager Image</span>
                  <span className="mt-1 block text-xs font-medium text-slate-600">
                    Upload a small profile image. It will replace the logo after login.
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={uploadImage}
                    className="mt-3 block w-full text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:font-bold file:text-white"
                  />
                </label>
              </div>
            </div>
          )}

          <label className="block">
            <span className="text-sm font-bold text-slate-700">UserName</span>
            <input
              name="UserName"
              value={form.UserName}
              onChange={updateForm}
              className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              minLength={3}
              autoComplete="username"
            />
          </label>

          <label className="block">
            <span className="text-sm font-bold text-slate-700">Password</span>
            <input
              name="Password"
              type="password"
              value={form.Password}
              onChange={updateForm}
              className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              minLength={8}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </label>

          {message && (
            <p className={`rounded-md border px-3 py-2 text-sm font-medium ${
              messageType === "success"
                ? "bg-green-50 border-green-200 text-green-700"
                : "bg-red-50 border-red-200 text-red-700"
            }`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md bg-blue-600 text-white font-extrabold disabled:bg-slate-400"
          >
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
          </button>
        </form>
      </section>
    </main>
  );
}
