"use client";
import { useState, useEffect, useCallback } from "react";
import { Save, Copy, CheckCircle, ExternalLink, Search, AlertTriangle } from "lucide-react";
import { getCMSPage, updateCMSPage } from "@/lib/adminApi";
import Swal from "sweetalert2";

interface SearchConsoleConfig {
  googleVerificationCode:  string;
  bingVerificationCode:    string;
  yandexVerificationCode:  string;
  sitemapUrl:              string;
  indexingApiKey:          string;
}

const EMPTY: SearchConsoleConfig = {
  googleVerificationCode:  "",
  bingVerificationCode:    "",
  yandexVerificationCode:  "",
  sitemapUrl:              "https://ramdaspower.com/sitemap.xml",
  indexingApiKey:          "",
};

export default function SearchConsolePage() {
  const [config, setConfig]     = useState<SearchConsoleConfig>(EMPTY);
  const [original, setOriginal] = useState<SearchConsoleConfig>(EMPTY);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [copied, setCopied]     = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getCMSPage("search-console-config");
      const merged = { ...EMPTY, ...(data as Partial<SearchConsoleConfig>) };
      setConfig(merged);
      setOriginal(merged);
    } catch {
      setConfig(EMPTY);
      setOriginal(EMPTY);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateCMSPage("search-console-config", config as unknown as Record<string, unknown>);
      setOriginal(config);
      Swal.fire({ icon: "success", title: "Saved!", text: "Search Console settings save ho gaye.", timer: 1500, showConfirmButton: false });
    } catch (err: unknown) {
      Swal.fire({ icon: "error", title: "Save failed", text: err instanceof Error ? err.message : "Error" });
    } finally { setSaving(false); }
  };

  const handleCopy = async (value: string, key: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const isDirty = JSON.stringify(config) !== JSON.stringify(original);
  const setC = (key: keyof SearchConsoleConfig, value: string) => setConfig(c => ({ ...c, [key]: value }));

  const googleMeta = config.googleVerificationCode
    ? `<meta name="google-site-verification" content="${config.googleVerificationCode}" />`
    : "";
  const bingMeta = config.bingVerificationCode
    ? `<meta name="msvalidate.01" content="${config.bingVerificationCode}" />`
    : "";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Google Search Console</h1>
          <p className="text-sm text-gray-500 mt-0.5">Webmaster tools verification aur sitemap settings</p>
        </div>
        <button form="sc-form" type="submit" disabled={saving || !isDirty}
          className="flex items-center gap-2 bg-[#f26b31] text-white px-5 py-2.5 rounded-lg hover:bg-[#d4581f] disabled:opacity-50 font-medium">
          <Save size={15} />{saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-sm text-amber-700">
        <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
        <p>Verification codes save karne ke baad, generated meta tags ko <code className="bg-amber-100 px-1 rounded">frontend/src/app/layout.tsx</code> ke &lt;head&gt; mein add karo.</p>
      </div>

      <form id="sc-form" onSubmit={handleSave}>
        <div className="space-y-5">
          {/* Google Search Console */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Search size={16} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Google Search Console</p>
                  <p className="text-xs text-gray-500">HTML meta tag verification</p>
                </div>
              </div>
              <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Open Console <ExternalLink size={11} />
              </a>
            </div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
            <input value={config.googleVerificationCode} onChange={e => setC("googleVerificationCode", e.target.value)}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              className="w-full border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-[#f26b31]" />
            <p className="text-xs text-gray-400 mt-1">
              Google Search Console → Settings → Ownership Verification → HTML tag → content attribute ki value copy karo
            </p>
            {googleMeta && (
              <div className="mt-3 bg-gray-900 rounded-lg p-3 flex items-center justify-between">
                <code className="text-green-400 text-xs break-all">{googleMeta}</code>
                <button type="button" onClick={() => handleCopy(googleMeta, "google")}
                  className="ml-3 flex-shrink-0 text-xs bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded">
                  {copied === "google" ? <CheckCircle size={13} className="text-green-400" /> : <Copy size={13} />}
                </button>
              </div>
            )}
          </div>

          {/* Bing Webmaster */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center">
                  <Search size={16} className="text-sky-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Bing Webmaster Tools</p>
                  <p className="text-xs text-gray-500">Microsoft Bing verification</p>
                </div>
              </div>
              <a href="https://www.bing.com/webmasters" target="_blank" rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Open Bing <ExternalLink size={11} />
              </a>
            </div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
            <input value={config.bingVerificationCode} onChange={e => setC("bingVerificationCode", e.target.value)}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxx"
              className="w-full border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-[#f26b31]" />
            {bingMeta && (
              <div className="mt-3 bg-gray-900 rounded-lg p-3 flex items-center justify-between">
                <code className="text-green-400 text-xs break-all">{bingMeta}</code>
                <button type="button" onClick={() => handleCopy(bingMeta, "bing")}
                  className="ml-3 flex-shrink-0 text-xs bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded">
                  {copied === "bing" ? <CheckCircle size={13} className="text-green-400" /> : <Copy size={13} />}
                </button>
              </div>
            )}
          </div>

          {/* Yandex */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <Search size={16} className="text-red-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Yandex Webmaster</p>
                  <p className="text-xs text-gray-500">Yandex search verification</p>
                </div>
              </div>
              <a href="https://webmaster.yandex.com" target="_blank" rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Open Yandex <ExternalLink size={11} />
              </a>
            </div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
            <input value={config.yandexVerificationCode} onChange={e => setC("yandexVerificationCode", e.target.value)}
              placeholder="xxxxxxxxxx"
              className="w-full border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-[#f26b31]" />
          </div>

          {/* Sitemap */}
          <div className="bg-white border rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <ExternalLink size={16} className="text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Sitemap URL</p>
                <p className="text-xs text-gray-500">Search Console mein submit karne ke liye</p>
              </div>
            </div>
            <div className="flex gap-2">
              <input value={config.sitemapUrl} onChange={e => setC("sitemapUrl", e.target.value)}
                placeholder="https://ramdaspower.com/sitemap.xml"
                className="flex-1 border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-[#f26b31]" />
              <button type="button" onClick={() => handleCopy(config.sitemapUrl, "sitemap")}
                className="px-3 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                {copied === "sitemap" ? <CheckCircle size={15} className="text-green-600" /> : <Copy size={15} />}
              </button>
              {config.sitemapUrl && (
                <a href={config.sitemapUrl} target="_blank" rel="noopener noreferrer"
                  className="px-3 py-2 border rounded-lg text-sm text-blue-600 hover:bg-blue-50">
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Google Search Console → Sitemaps → Add a new sitemap mein yeh URL paste karo
            </p>
          </div>

          {/* All meta tags combined */}
          {(googleMeta || bingMeta) && (
            <div className="bg-white border rounded-xl p-5">
              <p className="font-semibold text-gray-800 mb-3">All Verification Meta Tags</p>
              <div className="bg-gray-900 rounded-xl p-4 relative">
                <pre className="text-green-400 text-xs whitespace-pre-wrap break-all">
                  {[googleMeta, bingMeta, config.yandexVerificationCode ? `<meta name="yandex-verification" content="${config.yandexVerificationCode}" />` : ""]
                    .filter(Boolean).join("\n")}
                </pre>
                <button type="button"
                  onClick={() => handleCopy([googleMeta, bingMeta].filter(Boolean).join("\n"), "all")}
                  className="absolute top-3 right-3 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg">
                  {copied === "all" ? "Copied!" : "Copy All"}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Yeh tags <code className="bg-gray-100 px-1 rounded">layout.tsx</code> ke &lt;head&gt; ke andar add karo.
              </p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
