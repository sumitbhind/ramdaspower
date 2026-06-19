"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { Plus, Pencil, Trash2, Search, X, Eye, EyeOff, Clock, Tag, ChevronDown } from "lucide-react";
import {
  getBlogPosts, getBlogPost, createBlogPost, updateBlogPost, deleteBlogPost,
  getBlogCategories, uploadImage,
  type BlogPost, type BlogCategory, type BlogPostPayload,
} from "@/lib/adminApi";
import Swal from "sweetalert2";

function toSlug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type PostType = "article" | "news";

interface FormState {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  imagePublicId: string;
  tags: string;
  status: "draft" | "published" | "archived";
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
}

const EMPTY: FormState = {
  title: "", slug: "", excerpt: "", content: "", category: "", image: "",
  imagePublicId: "", tags: "", status: "draft", seoTitle: "", seoDescription: "", seoKeywords: "",
};

const STATUS_COLORS: Record<string, string> = {
  draft:     "bg-yellow-100 text-yellow-700",
  published: "bg-green-100 text-green-700",
  archived:  "bg-gray-100 text-gray-600",
};

interface Props { postType: PostType }

export default function BlogPostsView({ postType }: Props) {
  const [posts, setPosts]         = useState<BlogPost[]>([]);
  const [cats, setCats]           = useState<BlogCategory[]>([]);
  const [loading, setLoading]     = useState(true);
  const [total, setTotal]         = useState(0);
  const [page, setPage]           = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [q, setQ]                 = useState("");

  const [showEditor, setShowEditor] = useState(false);
  const [editPost, setEditPost]   = useState<BlogPost | null>(null);
  const [form, setForm]           = useState<FormState>(EMPTY);
  const [saving, setSaving]       = useState(false);
  const [imgUploading, setImgUploading] = useState(false);
  const [seoOpen, setSeoOpen]     = useState(false);
  const imgRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async (p: number) => {
    setLoading(true);
    try {
      const res = await getBlogPosts({
        postType,
        page: p,
        status: statusFilter || undefined,
        category: catFilter || undefined,
        q: q || undefined,
      });
      setPosts(res.data);
      setTotal(res.total);
      setTotalPages(res.pages || 1);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  }, [postType, statusFilter, catFilter, q]);

  useEffect(() => { load(page); }, [page, load]);
  useEffect(() => { getBlogCategories(true).then(setCats).catch(() => {}); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    load(1);
  };

  const openAdd = () => {
    setEditPost(null);
    setForm(EMPTY);
    setSeoOpen(false);
    setShowEditor(true);
  };

  const openEdit = async (post: BlogPost) => {
    const full = await getBlogPost(post._id);
    setEditPost(full);
    setForm({
      title: full.title,
      slug: full.slug,
      excerpt: full.excerpt,
      content: full.content,
      category: full.category?._id || "",
      image: full.image,
      imagePublicId: full.imagePublicId,
      tags: full.tags.join(", "),
      status: full.status,
      seoTitle: full.seoTitle,
      seoDescription: full.seoDescription,
      seoKeywords: full.seoKeywords,
    });
    setSeoOpen(false);
    setShowEditor(true);
  };

  const handleImgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImgUploading(true);
    try {
      const { url, publicId } = await uploadImage(file, "blog");
      setForm(f => ({ ...f, image: url, imagePublicId: publicId }));
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Upload failed", text: err instanceof Error ? err.message : "Error" });
    } finally {
      setImgUploading(false);
      if (imgRef.current) imgRef.current.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.slug) return;
    setSaving(true);
    try {
      const payload: BlogPostPayload = {
        title:          form.title,
        slug:           form.slug,
        excerpt:        form.excerpt,
        content:        form.content,
        postType,
        image:          form.image,
        imagePublicId:  form.imagePublicId,
        tags:           form.tags.split(",").map(t => t.trim()).filter(Boolean),
        status:         form.status,
        seoTitle:       form.seoTitle,
        seoDescription: form.seoDescription,
        seoKeywords:    form.seoKeywords,
        category:       form.category || undefined,
      };
      if (editPost) {
        const updated = await updateBlogPost(editPost._id, payload);
        setPosts(prev => prev.map(p => p._id === editPost._id ? updated : p));
      } else {
        await createBlogPost(payload);
        setPage(1);
        await load(1);
      }
      setShowEditor(false);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Save failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSaving(false); }
  };

  const handleDelete = async (post: BlogPost) => {
    const r = await Swal.fire({
      title: "Delete post?",
      text: `"${post.title}" permanently delete ho jayega.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Haan, delete karo",
    });
    if (!r.isConfirmed) return;
    try {
      await deleteBlogPost(post._id);
      setPosts(prev => prev.filter(p => p._id !== post._id));
      setTotal(t => t - 1);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Delete failed", text: err instanceof Error ? err.message : "Error" });
    }
  };

  const quickPublish = async (post: BlogPost) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    try {
      const updated = await updateBlogPost(post._id, { status: newStatus });
      setPosts(prev => prev.map(p => p._id === post._id ? updated : p));
    } catch { /* ignore */ }
  };

  const label = postType === "article" ? "Article" : "News";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{postType === "article" ? "Articles" : "News Updates"}</h1>
          <p className="text-sm text-gray-500 mt-0.5">{total} posts total</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#f26b31] text-white px-5 py-2.5 rounded-lg hover:bg-[#d4581f] font-medium">
          <Plus size={16} /> New {label}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {/* Status tabs */}
        <div className="flex rounded-lg border overflow-hidden text-sm">
          {["", "draft", "published", "archived"].map(s => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-3 py-1.5 font-medium transition-colors ${statusFilter === s ? "bg-[#f26b31] text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
            >
              {s === "" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <select
          value={catFilter}
          onChange={e => { setCatFilter(e.target.value); setPage(1); }}
          className="border rounded-lg px-3 py-1.5 text-sm text-gray-600 focus:outline-none focus:border-[#f26b31]"
        >
          <option value="">All Categories</option>
          {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2 ml-auto">
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search posts..."
            className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#f26b31] w-44"
          />
          <button type="submit" className="bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg"><Search size={14} /></button>
          {q && <button type="button" onClick={() => { setQ(""); setPage(1); load(1); }} className="bg-gray-100 px-3 py-1.5 rounded-lg"><X size={14} /></button>}
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">Title</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Category</th>
              <th className="text-center px-4 py-3 font-semibold text-gray-600">Status</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Published</th>
              <th className="text-center px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Read</th>
              <th className="px-4 py-3 font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}><td colSpan={6} className="px-4 py-3"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td></tr>
              ))
            ) : posts.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-400">
                Koi post nahi. "New {label}" se add karo.
              </td></tr>
            ) : posts.map(post => (
              <tr key={post._id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-start gap-3">
                    {post.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={post.image} alt={post.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0 hidden sm:block" />
                    )}
                    <div>
                      <p className="font-medium text-gray-800 line-clamp-1">{post.title}</p>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">{post.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-gray-500">
                  {post.category ? (post.category as { _id: string; name: string }).name : <span className="text-gray-300">—</span>}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLORS[post.status]}`}>
                    {post.status}
                  </span>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell text-gray-500 text-xs">
                  {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-IN") : "—"}
                </td>
                <td className="px-4 py-3 hidden sm:table-cell text-center text-gray-500">
                  <span className="flex items-center justify-center gap-1 text-xs">
                    <Clock size={11} /> {post.readTime}m
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 justify-end">
                    <button
                      onClick={() => quickPublish(post)}
                      className={`p-1.5 rounded-lg ${post.status === "published" ? "text-green-600 hover:bg-green-50" : "text-gray-400 hover:bg-gray-100"}`}
                      title={post.status === "published" ? "Unpublish" : "Publish"}
                    >
                      {post.status === "published" ? <Eye size={15} /> : <EyeOff size={15} />}
                    </button>
                    <button onClick={() => openEdit(post)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => handleDelete(post)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg" title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-50 text-sm">Prev</button>
          <span className="text-sm text-gray-600">Page {page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-50 text-sm">Next</button>
        </div>
      )}

      {/* Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-3xl my-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-lg font-bold text-gray-800">{editPost ? `Edit ${label}` : `New ${label}`}</h2>
              <button onClick={() => setShowEditor(false)} className="text-gray-400 hover:text-gray-700"><X size={22} /></button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">
              {/* Title + Slug */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input
                    value={form.title}
                    onChange={e => setForm(f => ({ ...f, title: e.target.value, slug: editPost ? f.slug : toSlug(e.target.value) }))}
                    required
                    placeholder={`${label} ka title`}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                  <input
                    value={form.slug}
                    onChange={e => setForm(f => ({ ...f, slug: toSlug(e.target.value) }))}
                    required
                    placeholder="url-slug"
                    className="w-full border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-[#f26b31]"
                  />
                </div>
              </div>

              {/* Category + Status row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]"
                  >
                    <option value="">— No Category —</option>
                    {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm(f => ({ ...f, status: e.target.value as FormState["status"] }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
                <textarea
                  value={form.excerpt}
                  onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))}
                  rows={2}
                  placeholder="Short summary (listing page pe dikhega)"
                  className="w-full border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-[#f26b31]"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea
                  value={form.content}
                  onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                  rows={10}
                  placeholder="Post ka full content (HTML ya plain text)"
                  className="w-full border rounded-lg px-3 py-2 text-sm font-mono resize-y focus:outline-none focus:border-[#f26b31]"
                />
                <p className="text-xs text-gray-400 mt-1">
                  {form.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length} words •{" "}
                  ~{Math.max(1, Math.ceil(form.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200))} min read
                </p>
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image</label>
                <div className="flex gap-3 items-start">
                  {form.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.image} alt="cover" className="w-20 h-14 object-cover rounded-lg border" />
                  )}
                  <div className="flex-1">
                    <button
                      type="button"
                      onClick={() => imgRef.current?.click()}
                      disabled={imgUploading}
                      className="border-2 border-dashed border-gray-300 hover:border-[#f26b31] rounded-lg px-4 py-2 text-sm text-gray-500 hover:text-[#f26b31] disabled:opacity-50"
                    >
                      {imgUploading ? "Uploading..." : form.image ? "Change Image" : "Upload Cover Image"}
                    </button>
                    {form.image && (
                      <button type="button" onClick={() => setForm(f => ({ ...f, image: "", imagePublicId: "" }))}
                        className="ml-2 text-xs text-red-500 hover:underline">Remove</button>
                    )}
                    <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={handleImgUpload} />
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Tag size={13} /> Tags</label>
                <input
                  value={form.tags}
                  onChange={e => setForm(f => ({ ...f, tags: e.target.value }))}
                  placeholder="technology, power, electrical (comma separated)"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]"
                />
              </div>

              {/* SEO Accordion */}
              <div className="border rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSeoOpen(o => !o)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  <span>SEO Settings</span>
                  <ChevronDown size={16} className={`transition-transform ${seoOpen ? "rotate-180" : ""}`} />
                </button>
                {seoOpen && (
                  <div className="p-4 space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">SEO Title</label>
                      <input value={form.seoTitle} onChange={e => setForm(f => ({ ...f, seoTitle: e.target.value }))}
                        placeholder={form.title} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
                      <p className="text-xs text-gray-400 mt-1">{form.seoTitle.length}/60 chars</p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Meta Description</label>
                      <textarea value={form.seoDescription} onChange={e => setForm(f => ({ ...f, seoDescription: e.target.value }))}
                        rows={2} placeholder={form.excerpt} className="w-full border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-[#f26b31]" />
                      <p className="text-xs text-gray-400 mt-1">{form.seoDescription.length}/160 chars</p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Keywords</label>
                      <input value={form.seoKeywords} onChange={e => setForm(f => ({ ...f, seoKeywords: e.target.value }))}
                        placeholder="keyword1, keyword2, keyword3" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]" />
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-[#f26b31] text-white py-2.5 rounded-lg font-medium disabled:opacity-50 hover:bg-[#d4581f]"
                >
                  {saving ? "Saving..." : editPost ? "Update Post" : "Create Post"}
                </button>
                <button type="button" onClick={() => setShowEditor(false)} className="px-6 py-2.5 border rounded-lg text-gray-600 hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
