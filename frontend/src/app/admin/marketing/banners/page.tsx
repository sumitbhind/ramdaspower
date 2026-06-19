"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, X, Megaphone, ExternalLink } from "lucide-react";
import { getBanners, createBanner, updateBanner, deleteBanner, uploadImage, type Banner } from "@/lib/adminApi";
import Swal from "sweetalert2";

type Position = Banner["position"];

const POSITIONS: Position[] = ["hero", "promotional", "sidebar", "footer"];
const POS_COLORS: Record<Position, string> = {
  hero:        "bg-blue-100 text-blue-700",
  promotional: "bg-green-100 text-green-700",
  sidebar:     "bg-purple-100 text-purple-700",
  footer:      "bg-gray-100 text-gray-700",
};

interface FormState {
  title: string; subtitle: string; image: string; imagePublicId: string;
  link: string; buttonText: string; position: Position; bgColor: string;
  order: string; isActive: boolean; startDate: string; endDate: string;
}

const EMPTY: FormState = {
  title: "", subtitle: "", image: "", imagePublicId: "",
  link: "", buttonText: "", position: "hero", bgColor: "#f26b31",
  order: "0", isActive: true, startDate: "", endDate: "",
};

export default function BannersPage() {
  const [banners, setBanners]   = useState<Banner[]>([]);
  const [loading, setLoading]   = useState(true);
  const [posFilter, setPosFilter] = useState<Position | "">("");
  const [showModal, setShowModal] = useState(false);
  const [editBanner, setEditBanner] = useState<Banner | null>(null);
  const [form, setForm]         = useState<FormState>(EMPTY);
  const [saving, setSaving]     = useState(false);
  const [imgUploading, setImgUploading] = useState(false);
  const imgRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { setBanners(await getBanners(true, posFilter || undefined)); }
    catch { /* ignore */ }
    finally { setLoading(false); }
  }, [posFilter]);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setEditBanner(null); setForm(EMPTY); setShowModal(true); };

  const openEdit = (b: Banner) => {
    setEditBanner(b);
    setForm({
      title: b.title, subtitle: b.subtitle, image: b.image, imagePublicId: b.imagePublicId,
      link: b.link, buttonText: b.buttonText, position: b.position, bgColor: b.bgColor,
      order: String(b.order), isActive: b.isActive,
      startDate: b.startDate ? b.startDate.slice(0, 10) : "",
      endDate:   b.endDate   ? b.endDate.slice(0, 10)   : "",
    });
    setShowModal(true);
  };

  const handleImgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImgUploading(true);
    try {
      const { url, publicId } = await uploadImage(file, "banners");
      setForm(f => ({ ...f, image: url, imagePublicId: publicId }));
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Upload failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setImgUploading(false); if (imgRef.current) imgRef.current.value = ""; }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) return;
    setSaving(true);
    try {
      const payload = { ...form, order: Number(form.order), startDate: form.startDate || null, endDate: form.endDate || null };
      if (editBanner) {
        const updated = await updateBanner(editBanner._id, payload);
        setBanners(prev => prev.map(b => b._id === editBanner._id ? updated : b));
      } else {
        const created = await createBanner(payload);
        setBanners(prev => [...prev, created].sort((a, b) => a.order - b.order));
      }
      setShowModal(false);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Save failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSaving(false); }
  };

  const toggleActive = async (b: Banner) => {
    try {
      const updated = await updateBanner(b._id, { isActive: !b.isActive });
      setBanners(prev => prev.map(x => x._id === b._id ? updated : x));
    } catch { /* ignore */ }
  };

  const handleDelete = async (b: Banner) => {
    const r = await Swal.fire({ title: "Delete banner?", text: `"${b.title}"`, icon: "warning", showCancelButton: true, confirmButtonColor: "#ef4444", confirmButtonText: "Delete" });
    if (!r.isConfirmed) return;
    try {
      await deleteBanner(b._id);
      setBanners(prev => prev.filter(x => x._id !== b._id));
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Delete failed", text: err instanceof Error ? err.message : "Error" });
    }
  };

  const setF = (key: keyof FormState, value: string | boolean) => setForm(f => ({ ...f, [key]: value }));

  const filtered = posFilter ? banners.filter(b => b.position === posFilter) : banners;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Banner Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Hero, promotional aur sidebar banners manage karo</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#f26b31] text-white px-5 py-2.5 rounded-lg hover:bg-[#d4581f] font-medium">
          <Plus size={16} /> Add Banner
        </button>
      </div>

      {/* Position Filter */}
      <div className="flex gap-2 flex-wrap">
        {(["", ...POSITIONS] as (Position | "")[]).map(pos => (
          <button key={pos} onClick={() => setPosFilter(pos)}
            className={`text-sm px-4 py-1.5 rounded-full border font-medium transition-colors ${posFilter === pos ? "bg-[#f26b31] text-white border-[#f26b31]" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`}>
            {pos === "" ? "All" : pos.charAt(0).toUpperCase() + pos.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="bg-gray-100 rounded-xl h-36 animate-pulse" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-gray-400 bg-white rounded-xl border">
          <Megaphone size={40} className="mb-3 opacity-40" />
          <p>Koi banner nahi. "Add Banner" se banao.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(b => (
            <div key={b._id} className={`bg-white border rounded-xl overflow-hidden flex ${!b.isActive ? "opacity-60" : ""}`}>
              {b.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.image} alt={b.title} className="w-40 h-auto object-cover flex-shrink-0" />
              ) : (
                <div className="w-40 flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: b.bgColor }}>
                  <Megaphone size={28} className="text-white opacity-60" />
                </div>
              )}
              <div className="flex-1 p-4 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-gray-800 truncate">{b.title}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${POS_COLORS[b.position]}`}>{b.position}</span>
                      <span className="text-xs text-gray-400">Order: {b.order}</span>
                    </div>
                    {b.subtitle && <p className="text-sm text-gray-500 mt-0.5 truncate">{b.subtitle}</p>}
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button onClick={() => openEdit(b)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={14} /></button>
                    <button onClick={() => handleDelete(b)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400 flex-wrap">
                  {b.buttonText && <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-600">{b.buttonText}</span>}
                  {b.link && (
                    <a href={b.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                      {b.link} <ExternalLink size={10} />
                    </a>
                  )}
                  {b.startDate && <span>From: {new Date(b.startDate).toLocaleDateString("en-IN")}</span>}
                  {b.endDate   && <span>To: {new Date(b.endDate).toLocaleDateString("en-IN")}</span>}
                </div>
                <div className="mt-3">
                  <button onClick={() => toggleActive(b)} className={`flex items-center gap-1 text-xs font-medium ${b.isActive ? "text-green-600" : "text-gray-400"}`}>
                    {b.isActive ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                    {b.isActive ? "Active" : "Inactive"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-xl my-6 shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-lg font-bold text-gray-800">{editBanner ? "Edit Banner" : "New Banner"}</h2>
              <button onClick={() => setShowModal(false)}><X size={22} className="text-gray-400" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input value={form.title} onChange={e => setF("title", e.target.value)} required placeholder="Banner ka title" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input value={form.subtitle} onChange={e => setF("subtitle", e.target.value)} placeholder="Short tagline" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                  <select value={form.position} onChange={e => setF("position", e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]">
                    {POSITIONS.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
                  <input type="number" value={form.order} onChange={e => setF("order", e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
                </div>
              </div>
              {/* Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image</label>
                <div className="flex items-center gap-3">
                  {form.image && <img src={form.image} alt="banner" className="w-20 h-12 object-cover rounded" />}
                  <button type="button" onClick={() => imgRef.current?.click()} disabled={imgUploading}
                    className="border-2 border-dashed border-gray-300 hover:border-[#f26b31] rounded-lg px-4 py-2 text-sm text-gray-500 hover:text-[#f26b31] disabled:opacity-50">
                    {imgUploading ? "Uploading..." : form.image ? "Change Image" : "Upload Image"}
                  </button>
                  {form.image && <button type="button" onClick={() => setForm(f => ({ ...f, image: "", imagePublicId: "" }))} className="text-xs text-red-500 hover:underline">Remove</button>}
                  <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={handleImgUpload} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
                  <input value={form.buttonText} onChange={e => setF("buttonText", e.target.value)} placeholder="Shop Now" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Button Link</label>
                  <input value={form.link} onChange={e => setF("link", e.target.value)} placeholder="/products" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">BG Color</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={form.bgColor} onChange={e => setF("bgColor", e.target.value)} className="w-10 h-10 border rounded cursor-pointer" />
                    <input value={form.bgColor} onChange={e => setF("bgColor", e.target.value)} className="flex-1 border rounded-lg px-3 py-2 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input type="date" value={form.startDate} onChange={e => setF("startDate", e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="rounded" />
                Active (website pe dikhega)
              </label>
              <div className="flex gap-3 pt-1">
                <button type="submit" disabled={saving} className="flex-1 bg-[#f26b31] text-white py-2.5 rounded-lg font-medium disabled:opacity-50">{saving ? "Saving..." : editBanner ? "Update Banner" : "Create Banner"}</button>
                <button type="button" onClick={() => setShowModal(false)} className="px-6 border rounded-lg text-gray-600">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
