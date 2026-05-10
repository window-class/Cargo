import React, { useEffect, useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { Link } from "react-router";
import api from "./api";

export function Report(){
    const reportRef = useRef(null);
    const [rows, setRows] = useState([]);
    const [summary, setSummary] = useState({ totalImport: 0, totalExport: 0, totalStock: 0 });
    const [filters, setFilters] = useState({ month: "", startDate: "", endDate: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const queryString = useMemo(() => {
        const params = new URLSearchParams();

        if (filters.month) {
            params.set("month", filters.month);
        } else {
            if (filters.startDate) params.set("startDate", filters.startDate);
            if (filters.endDate) params.set("endDate", filters.endDate);
        }

        return params.toString();
    }, [filters]);

    const loadReport = async () => {
        setLoading(true);
        setError("");

        try {
            const { data } = await api.get(`/report${queryString ? `?${queryString}` : ""}`);
            setRows(data.report || []);
            setSummary(data.summary || { totalImport: 0, totalExport: 0, totalStock: 0 });
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load report");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReport();
    }, [queryString]);

    const updateFilter = (event) => {
        const { name, value } = event.target;

        setFilters((current) => ({
            ...current,
            [name]: value,
            ...(name === "month" && value ? { startDate: "", endDate: "" } : {}),
            ...((name === "startDate" || name === "endDate") && value ? { month: "" } : {}),
        }));
    };

    const clearFilters = () => {
        setFilters({ month: "", startDate: "", endDate: "" });
    };

    const printReport = useReactToPrint({
        contentRef: reportRef,
        documentTitle: () => `Cargo-Furniture-Report-${new Date().toISOString().slice(0, 10)}`,
        pageStyle: `
            @page { margin: 16mm; }
            body { font-family: Arial, sans-serif; color: #0f172a; }
            table { width: 100%; border-collapse: collapse; font-size: 11px; }
            th { background: #1e293b; color: white; }
            th, td { border: 1px solid #cbd5e1; padding: 8px; }
            .print-summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 18px 0; }
            .print-summary > div { border: 1px solid #cbd5e1; padding: 10px; border-radius: 6px; }
            .print-title { margin-bottom: 6px; }
        `,
    });

    return(
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
            <section className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
                    <div>
                        <p className="text-sm font-bold text-blue-600">Cargo LTD IMS</p>
                        <h1 className="text-3xl font-extrabold text-slate-900">Final Furniture Report</h1>
                    </div>

                    <div className="flex gap-2">
                        <Link
                            to="/"
                            className="px-4 py-2 rounded-md bg-white border border-slate-300 text-slate-700 font-bold"
                        >
                            Back Home
                        </Link>
                        <button
                            onClick={loadReport}
                            className="px-4 py-2 rounded-md bg-slate-800 text-white font-bold"
                        >
                            Refresh
                        </button>
                        <button
                            onClick={printReport}
                            className="px-4 py-2 rounded-md bg-blue-600 text-white font-bold"
                        >
                            Print
                        </button>
                    </div>
                </div>

                <div className="grid gap-3 md:grid-cols-4 mb-6">
                    <label className="block">
                        <span className="text-sm font-bold text-slate-700">Month</span>
                        <input
                            type="month"
                            name="month"
                            value={filters.month}
                            onChange={updateFilter}
                            className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2"
                        />
                    </label>
                    <label className="block">
                        <span className="text-sm font-bold text-slate-700">Start Date</span>
                        <input
                            type="date"
                            name="startDate"
                            value={filters.startDate}
                            onChange={updateFilter}
                            className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2"
                        />
                    </label>
                    <label className="block">
                        <span className="text-sm font-bold text-slate-700">End Date</span>
                        <input
                            type="date"
                            name="endDate"
                            value={filters.endDate}
                            onChange={updateFilter}
                            className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2"
                        />
                    </label>
                    <div className="flex items-end">
                        <button
                            onClick={clearFilters}
                            className="w-full px-4 py-2 rounded-md bg-white border border-slate-300 text-slate-700 font-bold"
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>

                {error && (
                    <p className="mb-4 rounded-md bg-red-50 border border-red-200 text-red-700 px-3 py-2 font-medium">
                        {error}
                    </p>
                )}

                <div ref={reportRef} className="bg-white border border-slate-200 rounded-lg p-4">
                    <div className="print-title">
                        <p className="text-sm font-bold text-blue-600">Cargo LTD IMS</p>
                        <h2 className="text-2xl font-extrabold text-slate-900">Final Furniture Report</h2>
                        <p className="text-sm text-slate-600">
                            {filters.month
                                ? `Month: ${filters.month}`
                                : `Period: ${filters.startDate || "All"} to ${filters.endDate || "All"}`}
                        </p>
                    </div>

                    <div className="print-summary grid gap-3 md:grid-cols-3 my-6">
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                            <p className="text-sm font-bold text-slate-500">Total Imports</p>
                            <p className="text-2xl font-extrabold text-slate-900">{summary.totalImport}</p>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                            <p className="text-sm font-bold text-slate-500">Total Exports</p>
                            <p className="text-2xl font-extrabold text-slate-900">{summary.totalExport}</p>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                            <p className="text-sm font-bold text-slate-500">Current Stock</p>
                            <p className="text-2xl font-extrabold text-slate-900">{summary.totalStock}</p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm text-left">
                            <thead className="bg-slate-800 text-white">
                                <tr>
                                    <th className="px-3 py-3">Furniture ID</th>
                                    <th className="px-3 py-3">Name</th>
                                    <th className="px-3 py-3">Owner</th>
                                    <th className="px-3 py-3">Import Dates</th>
                                    <th className="px-3 py-3">Export Dates</th>
                                    <th className="px-3 py-3 text-right">Imported</th>
                                    <th className="px-3 py-3 text-right">Exported</th>
                                    <th className="px-3 py-3 text-right">Stock</th>
                                    <th className="px-3 py-3">Decision</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="9" className="px-3 py-6 text-center font-bold text-slate-500">
                                            Loading report...
                                        </td>
                                    </tr>
                                ) : rows.length === 0 ? (
                                    <tr>
                                        <td colSpan="9" className="px-3 py-6 text-center font-bold text-slate-500">
                                            No report data found
                                        </td>
                                    </tr>
                                ) : (
                                    rows.map((item) => (
                                        <tr key={item._id} className="border-t border-slate-200">
                                            <td className="px-3 py-3 font-bold">{item.FurnitureId}</td>
                                            <td className="px-3 py-3">{item.FurnitureName}</td>
                                            <td className="px-3 py-3">{item.FurnitureOwnerName}</td>
                                            <td className="px-3 py-3">{item.ImportDates}</td>
                                            <td className="px-3 py-3">{item.ExportDates}</td>
                                            <td className="px-3 py-3 text-right">{item.ImportQuantity}</td>
                                            <td className="px-3 py-3 text-right">{item.ExportQuantity}</td>
                                            <td className="px-3 py-3 text-right font-bold">{item.CurrentStock}</td>
                                            <td className="px-3 py-3">
                                                <span className={`px-2 py-1 rounded-full text-xs font-extrabold ${
                                                    item.Decision === "Available"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}>
                                                    {item.Decision}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </main>
    )
}
