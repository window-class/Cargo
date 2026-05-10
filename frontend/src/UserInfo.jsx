import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "./api";

function formatDate(value) {
  if (!value) return "-";

  return new Date(value).toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function UserInfo() {
  const [manager, setManager] = useState(() => JSON.parse(localStorage.getItem("cargoManager") || "{}"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await api.get("/auth/me");
        setManager(data.manager);
        localStorage.setItem("cargoManager", JSON.stringify(data.manager));
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load user information");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <section className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-blue-600">Manager Profile</p>
            <h1 className="text-3xl font-extrabold text-slate-950">View User Info</h1>
          </div>
          <Link to="/" className="rounded-md bg-slate-900 px-4 py-2 font-bold text-white hover:bg-blue-700">
            Back Home
          </Link>
        </div>

        {error && (
          <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
            <div className="mx-auto grid h-40 w-40 place-items-center overflow-hidden rounded-lg border-4 border-blue-100 bg-slate-100">
              {manager.ProfileImage ? (
                <img src={manager.ProfileImage} alt={manager.UserName} className="h-full w-full object-cover" />
              ) : (
                <span className="text-5xl font-extrabold text-blue-600">
                  {(manager.UserName || "M").charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-slate-950">{manager.UserName || "Manager"}</h2>
            <p className="mt-1 text-sm font-bold text-slate-500">Cargo LTD IMS Manager</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-extrabold text-slate-950">Account Information</h2>

            {loading ? (
              <p className="font-bold text-slate-500">Loading user information...</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">User ID</p>
                  <p className="mt-1 break-all font-bold text-slate-900">{manager.id || "-"}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">UserName</p>
                  <p className="mt-1 font-bold text-slate-900">{manager.UserName || "-"}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">Created At</p>
                  <p className="mt-1 font-bold text-slate-900">{formatDate(manager.createdAt)}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">Updated At</p>
                  <p className="mt-1 font-bold text-slate-900">{formatDate(manager.updatedAt)}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:col-span-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">Profile Image</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {manager.ProfileImage ? "Uploaded and active in the header" : "No image uploaded"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
