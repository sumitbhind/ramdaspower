"use client";
import { useState, useEffect, useCallback } from "react";
import { Search, CheckCircle, AlertCircle, XCircle, ChevronDown, Pencil } from "lucide-react";
import { getBlogPosts, updateBlogPost, type BlogPost } from "@/lib/adminApi";
import Swal from "sweetalert2";

type SeoStatus = "good" | "warn" | "missing";

function seoScore(post: BlogPost): { status: SeoStatus; issues: string[] } {
  const issues: string[] = [];
  if (!post.seoTitle && !post.title) issues.push("SEO title missing");
  else if ((post.seoTitle || post.title).length > 60) issues.push("SEO title too long (>60 chars)");
  if (!post.seoDescription && !post.excerpt) issues.push("Meta description missing");
  else if ((post.seoDescription || post.excerpt).length > 160) issues.push("Meta description too long (>160 chars)");
  if (!post.seoKeywords) issues.push("Keywords missing");
  if (!post.image) issues.push("Cover image missing");
  if (!post.excerpt) issues.push("Excerpt missing");

  if (issues.length === 0) return { status: "good", issues: [] };
  if (issues.length <= 2) return { status: "warn", issues };
  return { status: "missing", issues };
}

const STATUS_ICON = {
  good:    <CheckCircle size={16} className="text-green-600" />,
  warn:    <AlertCircle size={16} className="text-yellow-500" />,
  missing: <XCircle size={16} className="text-red-500" />,
};

interface EditState { id: string; seoTitle: string; seoDescription: string; seoKeywords: string }

export default function SeosBlogPage() {
  const [posts, setPosts]       = useState<BlogPost[]>([]);
  const [loading, setLoading]   = useState(true);
  const [q, setQ]               = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [editing, setEditing]   = useState<EditState | null>(null);
  const [saving, setSaving]     = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBlogPosts({ limit: 50 } as Parameters<typeof getBlogPosts>[0]);
      setPosts(res.data);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = posts.filter(p => !q || p.title.toLowerCase().includes(q.toLowerCase()));

  const handleSaveSeo = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const updated = await updateBlogPost(editing.id, {
        seoTitle: editing.seoTitle,
        seoDescription: editing.seoDescription,
        seoKeywords: editing.seoKeywords,
      });
      setPosts(prev => prev.map(p => p._id === editing.id ? { ...p, ...updated } : p));
      setEditing(null);
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Save failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSaving(false); }
  };

  const stats = {
    good:    posts.filter(p => seoScore(p).status === "good").length,
    warn:    posts.filter(p => seoScore(p).status === "warn").length,
    missing: posts.filter(p => seoScore(p).status === "missing").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">SEO Blog Manager</h1>
        <p className="text-sm text-gray-500 mt-0.5">Saare posts ka SEO status aur metadata ek jagah manage karo</p>
      </div>

      {/* Score cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{stats.good}</p>
          <p className="text-sm text-green-600 mt-1">Good SEO</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-yellow-700">{stats.warn}</p>
          <p className="text-sm text-yellow-600 mt-1">Needs Attention</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-red-700">{stats.missing}</p>
          <p className="text-sm text-red-600 mt-1">Missing SEO</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-2 max-w-sm">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Post naam se search karo..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#f26b31]"
        />
        <button className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg"><Search size={16} /></button>
      </div>

      {/* Posts list */}
      <div className="space-y-2">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-white border rounded-xl p-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></div>
          ))
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-400">Koi post nahi mili.</div>
        ) : filtered.map(post => {
          const { status, issues } = seoScore(post);
          const isExpanded = expanded === post._id;
          const isEditing  = editing?.id === post._id;
          return (
            <div key={post._id} className="bg-white border rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left"
                onClick={() => setExpanded(isExpanded ? null : post._id)}
              >
                {STATUS_ICON[status]}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate">{post.title}</p>
                  <p className="text-xs text-gray-400 truncate font-mono">{post.slug}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 ${
                  post.status === "published" ? "bg-green-100 text-green-700" :
                  post.status === "draft"     ? "bg-yellow-100 text-yellow-700" :
                  "bg-gray-100 text-gray-600"
                }`}>{post.status}</span>
                <ChevronDown size={16} className={`text-gray-400 flex-shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 border-t bg-gray-50">
                  {/* Issues */}
                  {issues.length > 0 && (
                    <div className="pt-3 mb-3">
                      <p className="text-xs font-semibold text-gray-600 mb-1">Issues:</p>
                      <ul className="space-y-1">
                        {issues.map((issue, i) => (
                          <li key={i} className="text-xs text-red-600 flex items-center gap-1">
                            <XCircle size={11} /> {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* SEO Fields view/edit */}
                  {isEditing ? (
                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">SEO Title</label>
                        <input
                          value={editing.seoTitle}
                          onChange={e => setEditing(prev => prev ? { ...prev, seoTitle: e.target.value } : null)}
                          placeholder={post.title}
                          className="w-full border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#f26b31]"
                        />
                        <p className="text-xs text-gray-400 mt-0.5">{editing.seoTitle.length}/60</p>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Meta Description</label>
                        <textarea
                          value={editing.seoDescription}
                          onChange={e => setEditing(prev => prev ? { ...prev, seoDescription: e.target.value } : null)}
                          placeholder={post.excerpt}
                          rows={2}
                          className="w-full border rounded-lg px-3 py-1.5 text-sm resize-none focus:outline-none focus:border-[#f26b31]"
                        />
                        <p className="text-xs text-gray-400 mt-0.5">{editing.seoDescription.length}/160</p>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Keywords</label>
                        <input
                          value={editing.seoKeywords}
                          onChange={e => setEditing(prev => prev ? { ...prev, seoKeywords: e.target.value } : null)}
                          placeholder="keyword1, keyword2"
                          className="w-full border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-[#f26b31]"
                        />
                      </div>
                      <div className="flex gap-2 pt-1">
                        <button onClick={handleSaveSeo} disabled={saving} className="bg-[#f26b31] text-white px-5 py-1.5 rounded-lg text-sm font-medium disabled:opacity-50">
                          {saving ? "Saving..." : "Save SEO"}
                        </button>
                        <button onClick={() => setEditing(null)} className="border px-5 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 pt-3">
                      <div className="text-xs">
                        <span className="font-medium text-gray-600">SEO Title: </span>
                        <span className="text-gray-700">{post.seoTitle || <em className="text-gray-400">{post.title}</em>}</span>
                      </div>
                      <div className="text-xs">
                        <span className="font-medium text-gray-600">Description: </span>
                        <span className="text-gray-700">{post.seoDescription || <em className="text-gray-400">{post.excerpt || "—"}</em>}</span>
                      </div>
                      <div className="text-xs">
                        <span className="font-medium text-gray-600">Keywords: </span>
                        <span className="text-gray-700">{post.seoKeywords || <em className="text-gray-400">none</em>}</span>
                      </div>
                      <button
                        onClick={() => setEditing({ id: post._id, seoTitle: post.seoTitle, seoDescription: post.seoDescription, seoKeywords: post.seoKeywords })}
                        className="flex items-center gap-1 text-xs text-blue-600 hover:underline mt-1"
                      >
                        <Pencil size={11} /> Edit SEO
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
