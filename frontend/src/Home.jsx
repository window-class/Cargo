import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

function CargoLogo() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" role="img" aria-label="Cargo LTD logo">
      <defs>
        <linearGradient id="cargoLogoGradient" x1="10" y1="8" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="0.55" stopColor="#0891b2" />
          <stop offset="1" stopColor="#16a34a" />
        </linearGradient>
      </defs>
      <rect x="5" y="7" width="54" height="50" rx="14" fill="url(#cargoLogoGradient)" />
      <path d="M17 40V25.5L32 17l15 8.5V40L32 48.5 17 40Z" fill="#fff" opacity="0.94" />
      <path d="M32 17v31.5M17 25.5 32 34l15-8.5" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 44h24" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" opacity="0.18" />
      <circle cx="20" cy="47" r="4" fill="#0f172a" />
      <circle cx="44" cy="47" r="4" fill="#0f172a" />
      <path d="M21 18c6-8 18-8 24 0" fill="none" stroke="#bfdbfe" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function HeaderIdentity({ manager }) {
  if (manager.ProfileImage) {
    return (
      <img
        src={manager.ProfileImage}
        alt={`${manager.UserName || "Manager"} profile`}
        className="h-12 w-12 rounded-lg border-2 border-blue-100 object-cover shadow-sm"
      />
    );
  }

  return <CargoLogo />;
}

function FurnitureShowcase() {
  return (
    <div className="relative w-full max-w-3xl mx-auto aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <style>
        {`
          .float-a { animation: floatA 5s ease-in-out infinite; }
          .float-b { animation: floatB 6s ease-in-out infinite; }
          .float-c { animation: floatC 5.5s ease-in-out infinite; }
          .truck-roll { animation: truckRoll 8s linear infinite; }
          .scan-line { animation: scanLine 3.2s ease-in-out infinite; }
          .pulse-dot { animation: pulseDot 1.8s ease-in-out infinite; }

          @keyframes floatA {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes floatB {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(8px) rotate(-1deg); }
          }
          @keyframes floatC {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(10px); }
          }
          @keyframes truckRoll {
            0% { transform: translateX(-180px); }
            45%, 60% { transform: translateX(150px); }
            100% { transform: translateX(520px); }
          }
          @keyframes scanLine {
            0%, 100% { transform: translateY(0); opacity: .25; }
            50% { transform: translateY(120px); opacity: .8; }
          }
          @keyframes pulseDot {
            0%, 100% { opacity: .35; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.15); }
          }
        `}
      </style>

      <svg viewBox="0 0 720 540" className="h-full w-full" role="img" aria-label="Animated furniture trading warehouse">
        <rect width="720" height="540" fill="#f8fafc" />
        <path d="M72 396H648" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
        <path d="M94 160H626V396H94z" fill="#eef2ff" stroke="#cbd5e1" strokeWidth="4" />
        <path d="M126 194H594" stroke="#c7d2fe" strokeWidth="3" strokeDasharray="10 12" />
        <path d="M126 238H594" stroke="#c7d2fe" strokeWidth="3" strokeDasharray="10 12" />
        <path d="M126 282H594" stroke="#c7d2fe" strokeWidth="3" strokeDasharray="10 12" />

        <g className="scan-line">
          <rect x="112" y="178" width="496" height="8" rx="4" fill="#38bdf8" opacity=".45" />
        </g>

        <g className="float-a">
          <rect x="140" y="214" width="132" height="20" rx="8" fill="#2563eb" />
          <rect x="158" y="234" width="12" height="76" rx="5" fill="#1e3a8a" />
          <rect x="242" y="234" width="12" height="76" rx="5" fill="#1e3a8a" />
          <rect x="168" y="252" width="74" height="10" rx="5" fill="#60a5fa" />
          <text x="206" y="196" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">Tables</text>
        </g>

        <g className="float-b">
          <rect x="320" y="198" width="78" height="96" rx="12" fill="#f97316" />
          <rect x="332" y="214" width="54" height="42" rx="8" fill="#fed7aa" />
          <rect x="308" y="288" width="104" height="20" rx="9" fill="#c2410c" />
          <rect x="324" y="308" width="10" height="48" rx="4" fill="#7c2d12" />
          <rect x="386" y="308" width="10" height="48" rx="4" fill="#7c2d12" />
          <text x="360" y="176" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">Chairs</text>
        </g>

        <g className="float-c">
          <rect x="450" y="238" width="126" height="64" rx="12" fill="#14b8a6" />
          <rect x="462" y="214" width="52" height="30" rx="8" fill="#99f6e4" />
          <rect x="450" y="302" width="14" height="42" rx="5" fill="#0f766e" />
          <rect x="562" y="302" width="14" height="42" rx="5" fill="#0f766e" />
          <rect x="456" y="250" width="114" height="10" rx="5" fill="#5eead4" />
          <text x="514" y="196" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">Beds</text>
        </g>

        <g className="float-a" style={{ animationDelay: "1s" }}>
          <rect x="214" y="340" width="112" height="86" rx="10" fill="#8b5cf6" />
          <rect x="230" y="354" width="80" height="16" rx="6" fill="#ddd6fe" />
          <rect x="230" y="380" width="80" height="16" rx="6" fill="#ddd6fe" />
          <rect x="230" y="406" width="80" height="10" rx="5" fill="#ddd6fe" />
          <circle cx="270" cy="362" r="3" fill="#4c1d95" />
          <circle cx="270" cy="388" r="3" fill="#4c1d95" />
          <text x="270" y="326" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">Dressers</text>
        </g>

        <g className="truck-roll">
          <rect x="80" y="420" width="170" height="58" rx="12" fill="#0f172a" />
          <rect x="198" y="394" width="70" height="84" rx="10" fill="#2563eb" />
          <rect x="210" y="406" width="34" height="22" rx="4" fill="#bfdbfe" />
          <rect x="96" y="392" width="68" height="38" rx="8" fill="#facc15" />
          <circle cx="122" cy="480" r="18" fill="#334155" />
          <circle cx="226" cy="480" r="18" fill="#334155" />
          <circle cx="122" cy="480" r="7" fill="#e2e8f0" />
          <circle cx="226" cy="480" r="7" fill="#e2e8f0" />
        </g>

        <g>
          <circle className="pulse-dot" cx="620" cy="132" r="8" fill="#22c55e" />
          <circle className="pulse-dot" cx="104" cy="118" r="7" fill="#f97316" style={{ animationDelay: ".5s" }} />
          <circle className="pulse-dot" cx="574" cy="454" r="9" fill="#2563eb" style={{ animationDelay: "1s" }} />
          <path d="M104 118C208 70 516 76 620 132" fill="none" stroke="#94a3b8" strokeWidth="3" strokeDasharray="8 10" />
          <path d="M574 454C472 492 218 496 122 480" fill="none" stroke="#94a3b8" strokeWidth="3" strokeDasharray="8 10" />
        </g>
      </svg>
    </div>
  );
}

const quickLinks = [
  { title: "Furniture Stock", body: "Register tables, chairs, beds, dressers and warehouse items.", to: "/GetFurniture" },
  { title: "Import Trading", body: "Track received furniture quantities from suppliers and partners.", to: "/GetImport" },
  { title: "Export Dispatch", body: "Control outgoing cargo, customer movement and stock balance.", to: "/GetExport" },
  { title: "Final Reports", body: "Print clear import, export and remaining stock summaries.", to: "/report" },
];

export default function Home() {
  const navigate = useNavigate();
  const manager = JSON.parse(localStorage.getItem("cargoManager") || "{}");
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const clock = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(clock);
  }, []);

  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const date = now.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const logout = () => {
    localStorage.removeItem("cargoToken");
    localStorage.removeItem("cargoManager");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2">
            <Link
              to="/user-info"
              className="rounded-lg outline-none ring-blue-500 transition hover:scale-105 focus-visible:ring-2"
              title="View user information"
            >
            <HeaderIdentity manager={manager} />
            </Link>
            <Link to="/">
            <span>
              <span className="block text-base font-extrabold leading-tight">Cargo LTD</span>
              <span className="block text-xs font-bold text-slate-500">
                {manager.UserName ? `${manager.UserName} - Trading IMS` : "Furniture Trading IMS"}
              </span>
            </span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-right shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-wide text-blue-600">{weekday}</p>
              <p className="text-sm font-bold text-slate-700">{date}</p>
              <p className="font-mono text-base font-extrabold text-slate-950">{time}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
              <Link to="/AddFurniture" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">Furniture</Link>
              <Link to="/AddImport" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">Imports</Link>
              <Link to="/AddExport" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">Exports</Link>
              <Link to="/report" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">Report</Link>
              <button onClick={logout} className="rounded-md bg-slate-900 px-3 py-2 text-white hover:bg-blue-700">
                Logout
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:py-12">
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-extrabold uppercase tracking-wide text-blue-600">
                Hello {manager.UserName || "manager"}
              </p>
              <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Manage furniture trading, imports, exports and stock reports in one place.
              </h1>
              <p className="mt-4 max-w-2xl text-base font-medium leading-7 text-slate-600 sm:text-lg">
                Cargo LTD handles furniture moving through Kigali and across borders. This system keeps tables,
                chairs, beds, dressers and warehouse cargo organized from arrival to dispatch.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/AddFurniture" className="rounded-md bg-blue-600 px-5 py-3 font-extrabold text-white hover:bg-blue-700">
                Add Furniture
              </Link>
              <Link to="/report" className="rounded-md border border-slate-300 bg-white px-5 py-3 font-extrabold text-slate-800 hover:bg-slate-100">
                View Report
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-2xl font-extrabold text-blue-600">4+</p>
                <p className="text-sm font-bold text-slate-500">Furniture types</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-2xl font-extrabold text-emerald-600">24/7</p>
                <p className="text-sm font-bold text-slate-500">Stock access</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-2xl font-extrabold text-orange-600">PDF</p>
                <p className="text-sm font-bold text-slate-500">Printable report</p>
              </div>
            </div>
          </div>

          <FurnitureShowcase />
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <h2 className="text-lg font-extrabold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{item.body}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <p className="text-sm font-extrabold uppercase tracking-wide text-blue-600">Trading workflow</p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-950">From warehouse entry to final report</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <span className="text-sm font-extrabold text-blue-600">01</span>
              <h3 className="mt-2 font-extrabold">Register Items</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                Create furniture records with ID, name and owner before movement starts.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <span className="text-sm font-extrabold text-emerald-600">02</span>
              <h3 className="mt-2 font-extrabold">Record Movement</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                Add import and export quantities with dates for accurate trading history.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <span className="text-sm font-extrabold text-orange-600">03</span>
              <h3 className="mt-2 font-extrabold">Print Results</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                Generate final stock reports for monthly, weekly or custom periods.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-900 px-4 py-5 text-center text-white">
        <p className="text-sm font-bold">&copy; 2026 Cargo LTD IMS. Managed by {manager.UserName || "manager"}.</p>
      </footer>
    </div>
  );
}
