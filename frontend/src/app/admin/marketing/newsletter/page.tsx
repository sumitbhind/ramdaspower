"use client";
import { useState, useEffect, useCallback } from "react";
import { Users, Mail, Plus, Trash2, ToggleLeft, ToggleRight, Search, X, Send, Pencil, Check, Download } from "lucide-react";
import {
  getNewsletterSubscribers, toggleNewsletterSubscriber, deleteNewsletterSubscriber,
  getNewsletterCampaigns, getNewsletterCampaign, createNewsletterCampaign,
  updateNewsletterCampaign, sendNewsletterCampaign, deleteNewsletterCampaign,
  type NewsletterSubscriber, type NewsletterCampaign,
} from "@/lib/adminApi";
import Swal from "sweetalert2";

type Tab = "subscribers" | "campaigns";

const STATUS_COLORS: Record<string, string> = {
  draft:  "bg-yellow-100 text-yellow-700",
  sent:   "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
};

export default function NewsletterPage() {
  const [tab, setTab]               = useState<Tab>("subscribers");

  // Subscribers state
  const [subs, setSubs]             = useState<NewsletterSubscriber[]>([]);
  const [subTotal, setSubTotal]     = useState(0);
  const [subPage, setSubPage]       = useState(1);
  const [subPages, setSubPages]     = useState(1);
  const [subQ, setSubQ]             = useState("");
  const [subLoading, setSubLoading] = useState(true);

  // Campaigns state
  const [campaigns, setCampaigns]   = useState<NewsletterCampaign[]>([]);
  const [campLoading, setCampLoading] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [editCamp, setEditCamp]     = useState<NewsletterCampaign | null>(null);
  const [campForm, setCampForm]     = useState({ subject: "", htmlContent: "" });
  const [saving, setSaving]         = useState(false);
  const [sending, setSending]       = useState<string | null>(null);

  const loadSubs = useCallback(async (page: number, q?: string) => {
    setSubLoading(true);
    try {
      const res = await getNewsletterSubscribers(page, q);
      setSubs(res.data);
      setSubTotal(res.total);
      setSubPages(res.pages || 1);
    } catch { /* ignore */ }
    finally { setSubLoading(false); }
  }, []);

  const loadCampaigns = useCallback(async () => {
    setCampLoading(true);
    try { setCampaigns(await getNewsletterCampaigns()); }
    catch { /* ignore */ }
    finally { setCampLoading(false); }
  }, []);

  useEffect(() => { loadSubs(1); }, [loadSubs]);
  useEffect(() => { if (tab === "campaigns") loadCampaigns(); }, [tab, loadCampaigns]);

  const handleSubSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubPage(1);
    loadSubs(1, subQ || undefined);
  };

  const handleToggle = async (sub: NewsletterSubscriber) => {
    try {
      const updated = await toggleNewsletterSubscriber(sub._id);
      setSubs(prev => prev.map(s => s._id === sub._id ? updated : s));
    } catch { /* ignore */ }
  };

  const handleDeleteSub = async (sub: NewsletterSubscriber) => {
    const r = await Swal.fire({ title: "Delete subscriber?", text: sub.email, icon: "warning", showCancelButton: true, confirmButtonColor: "#ef4444", confirmButtonText: "Delete" });
    if (!r.isConfirmed) return;
    try {
      await deleteNewsletterSubscriber(sub._id);
      setSubs(prev => prev.filter(s => s._id !== sub._id));
      setSubTotal(t => t - 1);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Delete failed", text: err instanceof Error ? err.message : "Error" });
    }
  };

  const exportCsv = () => {
    const header = "Email,Name,Source,Active,Subscribed\n";
    const rows = subs.map(s => `${s.email},${s.name},${s.source},${s.isActive},${new Date(s.createdAt).toLocaleDateString("en-IN")}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "subscribers.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const openAddCampaign = () => {
    setEditCamp(null);
    setCampForm({ subject: "", htmlContent: "" });
    setShowEditor(true);
  };

  const openEditCampaign = async (c: NewsletterCampaign) => {
    try {
      const full = await getNewsletterCampaign(c._id);
      setEditCamp(full);
      setCampForm({ subject: full.subject, htmlContent: full.htmlContent });
      setShowEditor(true);
    } catch { /* ignore */ }
  };

  const handleSaveCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!campForm.subject) return;
    setSaving(true);
    try {
      if (editCamp) {
        const updated = await updateNewsletterCampaign(editCamp._id, campForm);
        setCampaigns(prev => prev.map(c => c._id === editCamp._id ? updated : c));
      } else {
        const created = await createNewsletterCampaign(campForm);
        setCampaigns(prev => [created, ...prev]);
      }
      setShowEditor(false);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Save failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSaving(false); }
  };

  const handleSend = async (c: NewsletterCampaign) => {
    const r = await Swal.fire({
      title: "Campaign Send Karo?",
      html: `<b>${c.subject}</b><br><br>Saare active subscribers ko email jayegi.<br>Yeh action undo nahi ho sakti.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#f26b31",
      confirmButtonText: "Haan, Send Karo",
    });
    if (!r.isConfirmed) return;
    setSending(c._id);
    try {
      const res = await sendNewsletterCampaign(c._id);
      Swal.fire({ icon: "success", title: "Sending!", text: res.message, timer: 3000, showConfirmButton: false });
      await loadCampaigns();
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Send failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSending(null); }
  };

  const handleDeleteCampaign = async (c: NewsletterCampaign) => {
    const r = await Swal.fire({ title: "Delete campaign?", text: c.subject, icon: "warning", showCancelButton: true, confirmButtonColor: "#ef4444", confirmButtonText: "Delete" });
    if (!r.isConfirmed) return;
    try {
      await deleteNewsletterCampaign(c._id);
      setCampaigns(prev => prev.filter(x => x._id !== c._id));
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Delete failed", text: err instanceof Error ? err.message : "Error" });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Newsletter</h1>
        <p className="text-sm text-gray-500 mt-0.5">Subscribers manage karo aur email campaigns bhejo</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        {(["subscribers", "campaigns"] as Tab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium border-b-2 transition-colors ${tab === t ? "border-[#f26b31] text-[#f26b31]" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
            {t === "subscribers" ? <><Users size={15} /> Subscribers ({subTotal})</> : <><Mail size={15} /> Campaigns</>}
          </button>
        ))}
      </div>

      {/* Subscribers Tab */}
      {tab === "subscribers" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <form onSubmit={handleSubSearch} className="flex gap-2">
              <input value={subQ} onChange={e => setSubQ(e.target.value)} placeholder="Email ya naam se search..." className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31] w-52" />
              <button type="submit" className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg"><Search size={15} /></button>
              {subQ && <button type="button" onClick={() => { setSubQ(""); loadSubs(1); }} className="bg-gray-100 px-3 py-2 rounded-lg"><X size={15} /></button>}
            </form>
            <button onClick={exportCsv} className="ml-auto flex items-center gap-2 border px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <Download size={15} /> Export CSV
            </button>
          </div>

          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Source</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Subscribed</th>
                  <th className="text-center px-4 py-3 font-semibold text-gray-600">Active</th>
                  <th className="px-4 py-3 font-semibold text-gray-600" />
                </tr>
              </thead>
              <tbody className="divide-y">
                {subLoading ? (
                  Array.from({ length: 5 }).map((_, i) => <tr key={i}><td colSpan={6} className="px-4 py-3"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td></tr>)
                ) : subs.length === 0 ? (
                  <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-400">Koi subscriber nahi.</td></tr>
                ) : subs.map(s => (
                  <tr key={s._id} className={`hover:bg-gray-50 ${!s.isActive ? "opacity-50" : ""}`}>
                    <td className="px-4 py-3 font-medium text-gray-800">{s.email}</td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-600">{s.name || "—"}</td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">{s.source}</span>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell text-gray-500 text-xs">{new Date(s.createdAt).toLocaleDateString("en-IN")}</td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => handleToggle(s)} className={s.isActive ? "text-green-600" : "text-gray-400"}>
                        {s.isActive ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleDeleteSub(s)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {subPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button disabled={subPage === 1} onClick={() => { setSubPage(p => p - 1); loadSubs(subPage - 1, subQ || undefined); }} className="px-3 py-1 border rounded-lg disabled:opacity-40 text-sm">Prev</button>
              <span className="text-sm text-gray-600">Page {subPage} / {subPages}</span>
              <button disabled={subPage === subPages} onClick={() => { setSubPage(p => p + 1); loadSubs(subPage + 1, subQ || undefined); }} className="px-3 py-1 border rounded-lg disabled:opacity-40 text-sm">Next</button>
            </div>
          )}
        </div>
      )}

      {/* Campaigns Tab */}
      {tab === "campaigns" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button onClick={openAddCampaign} className="flex items-center gap-2 bg-[#f26b31] text-white px-5 py-2.5 rounded-lg hover:bg-[#d4581f] font-medium">
              <Plus size={16} /> New Campaign
            </button>
          </div>

          {/* Campaign editor modal */}
          {showEditor && (
            <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center p-4 overflow-y-auto">
              <div className="bg-white rounded-2xl w-full max-w-2xl my-6 shadow-2xl">
                <div className="flex items-center justify-between px-6 py-4 border-b">
                  <h2 className="text-lg font-bold text-gray-800">{editCamp ? "Edit Campaign" : "New Campaign"}</h2>
                  <button onClick={() => setShowEditor(false)} className="text-gray-400 hover:text-gray-700"><X size={22} /></button>
                </div>
                <form onSubmit={handleSaveCampaign} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                    <input value={campForm.subject} onChange={e => setCampForm(f => ({ ...f, subject: e.target.value }))}
                      required placeholder="Email ka subject" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Content (HTML)</label>
                    <textarea value={campForm.htmlContent} onChange={e => setCampForm(f => ({ ...f, htmlContent: e.target.value }))}
                      rows={12} placeholder="<h1>Hello!</h1><p>Email ka content yahan likhein...</p>"
                      className="w-full border rounded-lg px-3 py-2 text-sm font-mono resize-y focus:outline-none focus:border-[#f26b31]" />
                    <p className="text-xs text-gray-400 mt-1">HTML allowed. Plain text bhi chalega.</p>
                  </div>
                  <div className="flex gap-3 pt-1">
                    <button type="submit" disabled={saving} className="flex-1 bg-[#f26b31] text-white py-2.5 rounded-lg font-medium disabled:opacity-50">
                      {saving ? "Saving..." : <><Check size={14} className="inline mr-1" />{editCamp ? "Update" : "Save Draft"}</>}
                    </button>
                    <button type="button" onClick={() => setShowEditor(false)} className="px-6 border rounded-lg text-gray-600">Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {campLoading ? (
            <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="bg-white border rounded-xl p-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></div>)}</div>
          ) : campaigns.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-gray-400 bg-white rounded-xl border">
              <Mail size={40} className="mb-3 opacity-40" />
              <p>Koi campaign nahi. "New Campaign" se banao.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {campaigns.map(c => (
                <div key={c._id} className="bg-white border rounded-xl p-4 flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium text-gray-800">{c.subject}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[c.status]}`}>{c.status}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Created: {new Date(c.createdAt).toLocaleDateString("en-IN")}
                      {c.sentAt && ` • Sent: ${new Date(c.sentAt).toLocaleDateString("en-IN")}`}
                      {c.status === "sent" && ` • ✓ ${c.sentCount} sent, ✗ ${c.failedCount} failed`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {c.status === "draft" && (
                      <>
                        <button onClick={() => openEditCampaign(c)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit"><Pencil size={15} /></button>
                        <button
                          onClick={() => handleSend(c)}
                          disabled={sending === c._id}
                          className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-50"
                        >
                          <Send size={12} />{sending === c._id ? "Sending..." : "Send"}
                        </button>
                      </>
                    )}
                    <button onClick={() => handleDeleteCampaign(c)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg" title="Delete"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
