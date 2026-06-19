"use client";

import { useEffect, useState, useCallback } from "react";
import { getQuotes, updateQuoteStatus, deleteQuote, QuoteRequest } from "@/lib/adminApi";
import {
  ChevronLeft, ChevronRight, Mail, Phone, Building2,
  FileText, Trash2, Package, ChevronDown, IndianRupee,
} from "lucide-react";

const STATUS_COLOR: Record<string, string> = {
  new:    "bg-orange-100 text-orange-700",
  read:   "bg-blue-100   text-blue-700",
  quoted: "bg-purple-100 text-purple-700",
  closed: "bg-green-100  text-green-700",
};

const STATUSES = ["new", "read", "quoted", "closed"] as const;

export default function QuotesPage() {
  const [quotes,       setQuotes]       = useState<QuoteRequest[]>([]);
  const [page,         setPage]         = useState(1);
  const [total,        setTotal]        = useState(0);
  const [pages,        setPages]        = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading,      setLoading]      = useState(true);
  const [expanded,     setExpanded]     = useState<string | null>(null);
  const [updating,     setUpdating]     = useState<string | null>(null);
  const [deletingId,   setDeletingId]   = useState<string | null>(null);
  const [noteEdit,     setNoteEdit]     = useState<{ id: string; text: string } | null>(null);
  const [err,          setErr]          = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await getQuotes(page, statusFilter || undefined);
      setQuotes(r.data ?? []);
      setTotal(r.total ?? 0);
      setPages(r.pages ?? 1);
    } catch { setErr("Load failed"); }
    finally { setLoading(false); }
  }, [page, statusFilter]);

  useEffect(() => { load(); }, [load]);

  const handleStatus = async (id: string, status: string) => {
    setUpdating(id);
    try {
      const updated = await updateQuoteStatus(id, status);
      setQuotes((prev) => prev.map((q) => (q._id === id ? updated : q)));
    } catch { setErr("Status update failed"); }
    finally { setUpdating(null); }
  };

  const handleSaveNote = async (id: string) => {
    if (!noteEdit) return;
    setUpdating(id);
    try {
      const updated = await updateQuoteStatus(id, quotes.find((q) => q._id === id)?.status ?? "read", noteEdit.text);
      setQuotes((prev) => prev.map((q) => (q._id === id ? updated : q)));
      setNoteEdit(null);
    } catch { setErr("Note save failed"); }
    finally { setUpdating(null); }
  };

  const handleDelete = async (q: QuoteRequest) => {
    if (!confirm(`"${q.name}" ka quote request delete karna chahte ho?`)) return;
    setDeletingId(q._id);
    try {
      await deleteQuote(q._id);
      setQuotes((prev) => prev.filter((x) => x._id !== q._id));
      setTotal((t) => t - 1);
    } catch { setErr("Delete failed"); }
    finally { setDeletingId(null); }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Quote Requests</h2>
          <p className="text-xs text-gray-400 mt-0.5">{total} total requests</p>
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="appearance-none border border-gray-200 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:border-[#f26b31]"
          >
            <option value="">All Status</option>
            {STATUSES.map((s) => (
              <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
          <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {err && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2.5 rounded-lg">{err}</div>}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        {loading ? (
          <div className="py-16 text-center text-sm text-gray-400 animate-pulse">Loading…</div>
        ) : quotes.length === 0 ? (
          <div className="py-16 text-center">
            <FileText size={40} className="mx-auto text-gray-200 mb-3" />
            <p className="text-sm text-gray-400">Koi quote request nahi hai.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {quotes.map((q) => (
              <div key={q._id} className="p-4 sm:p-5">
                {/* Row summary */}
                <div
                  className="flex items-start gap-3 cursor-pointer"
                  onClick={() => setExpanded((p) => (p === q._id ? null : q._id))}
                >
                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center shrink-0 text-purple-600 font-bold text-sm">
                    {q.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-gray-800 text-sm">{q.name}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${STATUS_COLOR[q.status]}`}>
                        {q.status}
                      </span>
                      {q.products.length > 0 && (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Package size={10} /> {q.products.length} product{q.products.length > 1 ? "s" : ""}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-4 mt-0.5 text-xs text-gray-500">
                      {q.company && <span className="flex items-center gap-1"><Building2 size={11} />{q.company}</span>}
                      <span className="flex items-center gap-1"><Phone size={11} />{q.phone}</span>
                      <span className="flex items-center gap-1"><Mail size={11} />{q.email}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 shrink-0">
                    {new Date(q.createdAt).toLocaleDateString("en-IN")}
                  </p>
                </div>

                {/* Expanded detail */}
                {expanded === q._id && (
                  <div className="mt-4 ml-12 space-y-4">

                    {/* Products requested */}
                    {q.products.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Products Requested</p>
                        <div className="overflow-hidden rounded-lg border border-gray-100">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="text-left px-3 py-2 text-xs font-semibold text-gray-500">#</th>
                                <th className="text-left px-3 py-2 text-xs font-semibold text-gray-500">Product</th>
                                <th className="text-left px-3 py-2 text-xs font-semibold text-gray-500">Qty</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                              {q.products.map((p, i) => (
                                <tr key={i}>
                                  <td className="px-3 py-2 text-xs text-gray-400">{i + 1}</td>
                                  <td className="px-3 py-2 text-sm font-medium text-gray-700">{p.name || "—"}</td>
                                  <td className="px-3 py-2 text-sm text-gray-600">{p.quantity || "—"}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Budget + Message */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {q.budget && (
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-xs font-semibold text-gray-500 mb-1 flex items-center gap-1">
                            <IndianRupee size={11} /> Budget
                          </p>
                          <p className="text-sm text-gray-700">{q.budget}</p>
                        </div>
                      )}
                      {q.message && (
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-xs font-semibold text-gray-500 mb-1">Message</p>
                          <p className="text-sm text-gray-700 leading-relaxed">{q.message}</p>
                        </div>
                      )}
                    </div>

                    {/* Notes */}
                    <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-100">
                      <p className="text-xs font-semibold text-yellow-700 mb-1">Internal Notes</p>
                      {noteEdit?.id === q._id ? (
                        <div className="space-y-2">
                          <textarea
                            value={noteEdit.text}
                            onChange={(e) => setNoteEdit({ id: q._id, text: e.target.value })}
                            rows={2}
                            className="w-full border border-yellow-200 rounded-lg px-3 py-2 text-sm focus:outline-none bg-white resize-none"
                            autoFocus
                          />
                          <div className="flex gap-2">
                            <button onClick={() => handleSaveNote(q._id)} disabled={updating === q._id}
                              className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-3 py-1.5 rounded-lg disabled:opacity-60">
                              {updating === q._id ? "Saving…" : "Save Note"}
                            </button>
                            <button onClick={() => setNoteEdit(null)}
                              className="text-xs border border-yellow-200 text-yellow-700 px-3 py-1.5 rounded-lg hover:bg-yellow-100">
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm text-yellow-800 leading-relaxed">
                            {q.notes || <span className="italic text-yellow-400">Koi note nahi hai.</span>}
                          </p>
                          <button onClick={() => setNoteEdit({ id: q._id, text: q.notes })}
                            className="text-xs text-yellow-600 hover:underline shrink-0">Edit</button>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-gray-500 font-medium">Status:</span>
                      {STATUSES.map((s) => (
                        <button key={s} disabled={q.status === s || updating === q._id}
                          onClick={() => handleStatus(q._id, s)}
                          className={`text-xs px-3 py-1 rounded-full border font-medium transition-colors capitalize
                            ${q.status === s
                              ? `${STATUS_COLOR[s]} border-transparent cursor-default`
                              : "border-gray-200 text-gray-600 hover:border-[#f26b31] hover:text-[#f26b31]"}
                            disabled:opacity-50`}>
                          {s}
                        </button>
                      ))}
                      <a href={`mailto:${q.email}?subject=Re: Quote Request - Ramdas Power Innovations`}
                        className="ml-auto text-xs text-[#f26b31] hover:underline">
                        Reply via Email →
                      </a>
                      <button onClick={() => handleDelete(q)} disabled={deletingId === q._id}
                        className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors disabled:opacity-50">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-center gap-3 py-4 border-t">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-[#f26b31] hover:text-[#f26b31] disabled:opacity-40">
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm text-gray-600">Page {page} of {pages}</span>
            <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages}
              className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-[#f26b31] hover:text-[#f26b31] disabled:opacity-40">
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
