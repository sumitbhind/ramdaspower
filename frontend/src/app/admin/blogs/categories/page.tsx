"use client";
import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, Check, X } from "lucide-react";
import { getBlogCategories, createBlogCategory, updateBlogCategory, deleteBlogCategory, type BlogCategory } from "@/lib/adminApi";
import Swal from "sweetalert2";

interface RowState { name: string; slug: string; description: string; order: string }

function toSlug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function BlogCategoriesPage() {
  const [cats, setCats]         = useState<BlogCategory[]>([]);
  const [loading, setLoading]   = useState(true);
  const [editId, setEditId]     = useState<string | null>(null);
  const [editRow, setEditRow]   = useState<RowState>({ name: "", slug: "", description: "", order: "0" });
  const [adding, setAdding]     = useState(false);
  const [newRow, setNewRow]     = useState<RowState>({ name: "", slug: "", description: "", order: "0" });
  const [saving, setSaving]     = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try { setCats(await getBlogCategories(true)); }
    catch { /* ignore */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const startEdit = (c: BlogCategory) => {
    setEditId(c._id);
    setEditRow({ name: c.name, slug: c.slug, description: c.description, order: String(c.order) });
  };

  const cancelEdit = () => setEditId(null);

  const saveEdit = async (id: string) => {
    setSaving(true);
    try {
      const updated = await updateBlogCategory(id, {
        name: editRow.name, slug: editRow.slug,
        description: editRow.description, order: Number(editRow.order),
      });
      setCats(prev => prev.map(c => c._id === id ? updated : c));
      setEditId(null);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Save failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSaving(false); }
  };

  const toggle = async (c: BlogCategory) => {
    try {
      const updated = await updateBlogCategory(c._id, { isActive: !c.isActive });
      setCats(prev => prev.map(x => x._id === c._id ? updated : x));
    } catch { /* ignore */ }
  };

  const handleDelete = async (c: BlogCategory) => {
    const r = await Swal.fire({
      title: "Delete category?",
      text: `"${c.name}" delete ho jayegi. Is category ke posts orphan ho jayenge.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Haan, delete karo",
    });
    if (!r.isConfirmed) return;
    try {
      await deleteBlogCategory(c._id);
      setCats(prev => prev.filter(x => x._id !== c._id));
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Delete failed", text: err instanceof Error ? err.message : "Error" });
    }
  };

  const handleAdd = async () => {
    if (!newRow.name || !newRow.slug) return;
    setSaving(true);
    try {
      const item = await createBlogCategory({
        name: newRow.name, slug: newRow.slug,
        description: newRow.description, order: Number(newRow.order),
      });
      setCats(prev => [...prev, item]);
      setNewRow({ name: "", slug: "", description: "", order: "0" });
      setAdding(false);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Create failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSaving(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Blog Categories</h1>
          <p className="text-sm text-gray-500 mt-0.5">Articles aur News ke liye categories manage karo</p>
        </div>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 bg-[#f26b31] text-white px-5 py-2.5 rounded-lg hover:bg-[#d4581f] font-medium"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Slug</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Description</th>
              <th className="text-center px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Order</th>
              <th className="text-center px-4 py-3 font-semibold text-gray-600">Status</th>
              <th className="px-4 py-3 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {/* Add new row */}
            {adding && (
              <tr className="bg-orange-50">
                <td className="px-4 py-2">
                  <input
                    autoFocus
                    value={newRow.name}
                    onChange={e => setNewRow(r => ({ ...r, name: e.target.value, slug: toSlug(e.target.value) }))}
                    placeholder="Category naam"
                    className="w-full border rounded px-2 py-1 text-sm"
                  />
                </td>
                <td className="px-4 py-2 hidden md:table-cell">
                  <input
                    value={newRow.slug}
                    onChange={e => setNewRow(r => ({ ...r, slug: toSlug(e.target.value) }))}
                    placeholder="slug"
                    className="w-full border rounded px-2 py-1 text-sm"
                  />
                </td>
                <td className="px-4 py-2 hidden lg:table-cell">
                  <input
                    value={newRow.description}
                    onChange={e => setNewRow(r => ({ ...r, description: e.target.value }))}
                    placeholder="Short description"
                    className="w-full border rounded px-2 py-1 text-sm"
                  />
                </td>
                <td className="px-4 py-2 hidden sm:table-cell">
                  <input
                    type="number"
                    value={newRow.order}
                    onChange={e => setNewRow(r => ({ ...r, order: e.target.value }))}
                    className="w-16 border rounded px-2 py-1 text-sm text-center"
                  />
                </td>
                <td />
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button onClick={handleAdd} disabled={saving} className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded text-xs font-medium disabled:opacity-50">
                      <Check size={12} /> Save
                    </button>
                    <button onClick={() => setAdding(false)} className="flex items-center gap-1 border px-3 py-1.5 rounded text-xs text-gray-600">
                      <X size={12} /> Cancel
                    </button>
                  </div>
                </td>
              </tr>
            )}

            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <tr key={i}><td colSpan={6} className="px-4 py-3"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td></tr>
              ))
            ) : cats.length === 0 && !adding ? (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-400">Koi category nahi. Add karo.</td></tr>
            ) : cats.map(c => (
              <tr key={c._id} className="hover:bg-gray-50">
                {editId === c._id ? (
                  <>
                    <td className="px-4 py-2">
                      <input value={editRow.name} onChange={e => setEditRow(r => ({ ...r, name: e.target.value, slug: toSlug(e.target.value) }))}
                        className="w-full border rounded px-2 py-1 text-sm" autoFocus />
                    </td>
                    <td className="px-4 py-2 hidden md:table-cell">
                      <input value={editRow.slug} onChange={e => setEditRow(r => ({ ...r, slug: toSlug(e.target.value) }))}
                        className="w-full border rounded px-2 py-1 text-sm" />
                    </td>
                    <td className="px-4 py-2 hidden lg:table-cell">
                      <input value={editRow.description} onChange={e => setEditRow(r => ({ ...r, description: e.target.value }))}
                        className="w-full border rounded px-2 py-1 text-sm" />
                    </td>
                    <td className="px-4 py-2 hidden sm:table-cell">
                      <input type="number" value={editRow.order} onChange={e => setEditRow(r => ({ ...r, order: e.target.value }))}
                        className="w-16 border rounded px-2 py-1 text-sm text-center" />
                    </td>
                    <td />
                    <td className="px-4 py-2">
                      <div className="flex gap-2">
                        <button onClick={() => saveEdit(c._id)} disabled={saving} className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded text-xs font-medium disabled:opacity-50">
                          <Check size={12} /> Save
                        </button>
                        <button onClick={cancelEdit} className="flex items-center gap-1 border px-3 py-1.5 rounded text-xs text-gray-600">
                          <X size={12} /> Cancel
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 font-medium text-gray-800">{c.name}</td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-500 font-mono text-xs">{c.slug}</td>
                    <td className="px-4 py-3 hidden lg:table-cell text-gray-500 max-w-xs truncate">{c.description || "—"}</td>
                    <td className="px-4 py-3 hidden sm:table-cell text-center text-gray-500">{c.order}</td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => toggle(c)} className={c.isActive ? "text-green-600" : "text-gray-400"} title={c.isActive ? "Active" : "Inactive"}>
                        {c.isActive ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => startEdit(c)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit"><Pencil size={14} /></button>
                        <button onClick={() => handleDelete(c)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg" title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
