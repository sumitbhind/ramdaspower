"use client";

import { useEffect, useState } from "react";
import { getDashboardStats, getEnquiries } from "@/lib/adminApi";
import { Package, MessageSquare, FolderOpen, Layers, TrendingUp, Clock } from "lucide-react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company_name: string;
  message: string;
  status: "new" | "read" | "replied";
  createdAt: string;
}

interface Stats {
  totalProducts: number;
  totalCategories: number;
  totalGroups: number;
  totalEnquiries: number;
  newEnquiries: number;
  graph: { name: string; leads: number }[];
}

const STATUS_COLORS: Record<string, string> = {
  new: "bg-orange-100 text-orange-700",
  read: "bg-blue-100 text-blue-700",
  replied: "bg-green-100 text-green-700",
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [s, enq] = await Promise.all([
          getDashboardStats(),
          getEnquiries(1),
        ]);
        setStats(s);
        setRecent((enq.data ?? []).slice(0, 5));
      } catch {
        // stats will remain null
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = [
    {
      label: "Total Products",
      value: stats?.totalProducts ?? 0,
      icon: Package,
      color: "bg-blue-500",
      bg: "bg-blue-50",
      href: "/admin/products/list",
    },
    {
      label: "Categories",
      value: stats?.totalCategories ?? 0,
      icon: FolderOpen,
      color: "bg-purple-500",
      bg: "bg-purple-50",
      href: "/admin/products/categories",
    },
    {
      label: "Sub Categories",
      value: stats?.totalGroups ?? 0,
      icon: Layers,
      color: "bg-indigo-500",
      bg: "bg-indigo-50",
      href: "/admin/products/sub-categories",
    },
    {
      label: "Total Enquiries",
      value: stats?.totalEnquiries ?? 0,
      icon: MessageSquare,
      color: "bg-green-500",
      bg: "bg-green-50",
      href: "/admin/leads/enquiries",
    },
    {
      label: "New Enquiries",
      value: stats?.newEnquiries ?? 0,
      icon: Clock,
      color: "bg-orange-500",
      bg: "bg-orange-50",
      href: "/admin/leads/enquiries",
    },
    {
      label: "Monthly Trend",
      value: stats?.graph?.reduce((a, b) => a + b.leads, 0) ?? 0,
      icon: TrendingUp,
      color: "bg-rose-500",
      bg: "bg-rose-50",
      href: "/admin/leads/enquiries",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Dashboard Overview</h2>
        <span className="text-xs text-gray-400">
          {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </span>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {cards.map(({ label, value, icon: Icon, color, bg, href }) => (
          <Link
            key={label}
            href={href}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-0.5"
          >
            <div className={`${bg} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
              <Icon size={18} className={color.replace("bg-", "text-")} />
            </div>
            <p className="text-2xl font-bold text-gray-800">
              {loading ? <span className="text-gray-300 animate-pulse">—</span> : value}
            </p>
            <p className="text-xs text-gray-500 mt-0.5 leading-tight">{label}</p>
          </Link>
        ))}
      </div>

      {/* Monthly Leads Graph */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-800">Monthly Leads</h3>
            <p className="text-xs text-gray-400 mt-0.5">Last 6 months enquiry trend</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-3 h-3 rounded-full bg-[#f26b31] inline-block" />
            Enquiries
          </div>
        </div>

        {loading ? (
          <div className="h-48 flex items-center justify-center text-gray-300 text-sm animate-pulse">
            Loading graph…
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={stats?.graph ?? []} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f26b31" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#f26b31" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                labelStyle={{ fontWeight: 600, color: "#374151" }}
              />
              <Area
                type="monotone"
                dataKey="leads"
                stroke="#f26b31"
                strokeWidth={2.5}
                fill="url(#leadGrad)"
                dot={{ r: 4, fill: "#f26b31", strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Recent Enquiries */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h3 className="font-semibold text-gray-800 text-sm">Recent Enquiries</h3>
          <Link
            href="/admin/leads/enquiries"
            className="text-xs text-[#f26b31] hover:underline font-medium"
          >
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="px-5 py-10 text-center text-sm text-gray-300 animate-pulse">Loading…</div>
        ) : recent.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-gray-400">No enquiries yet</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {recent.map((enq) => (
              <div key={enq._id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-gray-50 transition-colors">
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center shrink-0 text-orange-600 font-bold text-sm">
                  {enq.name.charAt(0).toUpperCase()}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{enq.name}</p>
                  <p className="text-xs text-gray-500 truncate">
                    {enq.company_name} &middot; {enq.phone}
                  </p>
                </div>

                {/* Status badge */}
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize shrink-0 ${STATUS_COLORS[enq.status]}`}>
                  {enq.status}
                </span>

                {/* Date */}
                <p className="text-xs text-gray-400 shrink-0 hidden sm:block">
                  {new Date(enq.createdAt).toLocaleDateString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
