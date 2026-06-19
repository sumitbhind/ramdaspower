"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { isLoggedIn, removeToken, getMe } from "@/lib/adminApi";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Home,
  Info,
  Briefcase,
  FileText,
  Award,
  DollarSign,
  Users,
  Phone,
  Tag,
  Layers,
  Image as ImageIcon,
  Video,
  File,
  Download,
  Search,
  Map,
  Bot,
  Link2,
  Code,
  Mail,
  Megaphone,
  Layout,
  BarChart2,
  PieChart,
  Globe,
  Shield,
  BookOpen,
  Newspaper,
  FolderOpen,
  Star,
  Zap,
} from "lucide-react";

// ── Sidebar nav structure ────────────────────────────────────────────────────

type NavItem = { label: string; href: string; icon: React.ElementType };
type NavGroup = { section: string; icon: React.ElementType; items: NavItem[] };

const NAV_GROUPS: NavGroup[] = [
  {
    section: "Dashboard",
    icon: LayoutDashboard,
    items: [
      { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
      { label: "Analytics", href: "/admin/analytics", icon: BarChart2 },
      { label: "Reports", href: "/admin/reports", icon: PieChart },
    ],
  },
  {
    section: "CMS Management",
    icon: Layout,
    items: [
      { label: "Homepage", href: "/admin/cms/homepage", icon: Home },
      { label: "About Us", href: "/admin/cms/about", icon: Info },
      { label: "Company Profile", href: "/admin/cms/company-profile", icon: Briefcase },
      { label: "Products Page", href: "/admin/cms/products", icon: Package },
      { label: "Certifications", href: "/admin/cms/certifications", icon: Award },
      { label: "Pricelist", href: "/admin/cms/pricelist", icon: DollarSign },
      { label: "Careers", href: "/admin/cms/careers", icon: Users },
      { label: "Contact Us", href: "/admin/cms/contact", icon: Phone },
    ],
  },
  {
    section: "Product Management",
    icon: Package,
    items: [
      { label: "Categories", href: "/admin/products/categories", icon: FolderOpen },
      { label: "Sub Categories", href: "/admin/products/sub-categories", icon: Layers },
      { label: "Brands", href: "/admin/products/brands", icon: Star },
      { label: "Products", href: "/admin/products/list", icon: Package },
      { label: "PDF Catalogues", href: "/admin/products/catalogues", icon: File },
      { label: "Product Images", href: "/admin/products/images", icon: ImageIcon },
    ],
  },
  {
    section: "Lead Management",
    icon: MessageSquare,
    items: [
      { label: "Enquiries", href: "/admin/leads/enquiries", icon: MessageSquare },
      { label: "Quote Requests", href: "/admin/leads/quotes", icon: FileText },
      { label: "Contact Forms", href: "/admin/leads/contacts", icon: Phone },
      { label: "Product Enquiries", href: "/admin/leads/product-enquiries", icon: Package },
    ],
  },
  {
    section: "Blog Management",
    icon: BookOpen,
    items: [
      { label: "Blog Categories", href: "/admin/blogs/categories", icon: Tag },
      { label: "Articles", href: "/admin/blogs/articles", icon: BookOpen },
      { label: "News Updates", href: "/admin/blogs/news", icon: Newspaper },
      { label: "SEO Blog Manager", href: "/admin/blogs/seo", icon: Search },
    ],
  },
  {
    section: "Media Manager",
    icon: ImageIcon,
    items: [
      { label: "Images", href: "/admin/media/images", icon: ImageIcon },
      { label: "Videos", href: "/admin/media/videos", icon: Video },
      { label: "PDF Files", href: "/admin/media/pdfs", icon: File },
      { label: "Downloads", href: "/admin/media/downloads", icon: Download },
    ],
  },
  {
    section: "SEO Manager",
    icon: Search,
    items: [
      { label: "Meta Tags", href: "/admin/seo/meta", icon: Tag },
      { label: "Sitemap", href: "/admin/seo/sitemap", icon: Map },
      { label: "Robots.txt", href: "/admin/seo/robots", icon: Bot },
      { label: "URL Redirects", href: "/admin/seo/redirects", icon: Link2 },
    ],
  },
  {
    section: "Marketing Tools",
    icon: Megaphone,
    items: [
      { label: "Newsletter", href: "/admin/marketing/newsletter", icon: Mail },
      { label: "Popup Management", href: "/admin/marketing/popups", icon: Zap },
      { label: "Banner Management", href: "/admin/marketing/banners", icon: Megaphone },
    ],
  },
  {
    section: "Settings",
    icon: Settings,
    items: [
      { label: "General Settings", href: "/admin/settings", icon: Settings },
      { label: "Social Media", href: "/admin/settings/social", icon: Globe },
      { label: "Google Analytics", href: "/admin/settings/analytics", icon: BarChart2 },
      { label: "Google Search Console", href: "/admin/settings/search-console", icon: Search },
    ],
  },
  {
    section: "Users & Roles",
    icon: Shield,
    items: [
      { label: "Admin Users", href: "/admin/users/admins", icon: Shield },
      { label: "Team Members", href: "/admin/users/team", icon: Users },
    ],
  },
];

// ── Sidebar group component ──────────────────────────────────────────────────

function SidebarGroup({
  group,
  pathname,
  onLinkClick,
}: {
  group: NavGroup;
  pathname: string;
  onLinkClick: () => void;
}) {
  const isAnyActive = group.items.some((item) => pathname === item.href || pathname.startsWith(item.href + "/"));
  const [open, setOpen] = useState(isAnyActive);
  const GroupIcon = group.icon;

  return (
    <div className="mb-1">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors
          ${isAnyActive ? "text-[#f26b31]" : "text-gray-400 hover:text-gray-200"}`}
      >
        <GroupIcon size={14} className="shrink-0" />
        <span className="flex-1 text-left">{group.section}</span>
        {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
      </button>

      {open && (
        <div className="ml-3 mt-0.5 border-l border-white/10 pl-2 space-y-0.5">
          {group.items.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                onClick={onLinkClick}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors
                  ${active
                    ? "bg-[#f26b31] text-white font-medium"
                    : "text-gray-400 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon size={14} className="shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Main layout ──────────────────────────────────────────────────────────────

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [adminUser, setAdminUser] = useState<{ id: string; username: string } | null>(null);

  useEffect(() => {
    if (pathname === "/admin/login") { setChecked(true); return; }
    if (!isLoggedIn()) { router.replace("/admin/login"); return; }
    setChecked(true);

    getMe()
      .then((res) => {
        if (res.status === "success" && res.data) {
          setAdminUser(res.data);
        }
      })
      .catch(() => {});
  }, [pathname, router]);

  if (!checked) return null;
  if (pathname === "/admin/login") return <>{children}</>;

  const handleLogout = () => {
    removeToken();
    router.replace("/admin/login");
  };

  // Current page title from active nav item
  const activeItem = NAV_GROUPS.flatMap((g) => g.items).find(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/")
  );

  return (
    <div className="min-h-screen flex bg-gray-100 font-inter">

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#1a1a2e] text-white flex flex-col z-30
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/10 shrink-0">
          <Link href="/admin/dashboard" className="flex-1 min-w-0">
            <Image
              src="/images/logo/without_bg.png"
              alt="Ramdas Power Innovations"
              width={400}
              height={145}
              className="w-full max-w-[160px] h-auto object-contain"
              priority
            />
          </Link>
          <button
            className="lg:hidden text-gray-400 hover:text-white ml-2 shrink-0"
            onClick={() => setOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 py-3 px-2 overflow-y-auto space-y-0.5 scrollbar-thin">
          {NAV_GROUPS.map((group) => (
            <SidebarGroup
              key={group.section}
              group={group}
              pathname={pathname}
              onLinkClick={() => setOpen(false)}
            />
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-white/10 shrink-0">
          {adminUser && (
            <div className="flex items-center gap-3 px-3 py-2.5 mb-2 bg-white/5 rounded-lg border border-white/5">
              <div className="w-8 h-8 rounded-full bg-[#f26b31] flex items-center justify-center text-white text-xs font-bold capitalize shrink-0">
                {adminUser.username.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate capitalize">{adminUser.username}</p>
                <p className="text-[10px] text-gray-400">Logged In</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:bg-red-600/20 hover:text-red-400 transition-colors"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col lg:ml-64 min-h-screen">
        {/* Top bar */}
        <header className="bg-white border-b px-4 py-3 flex items-center gap-3 sticky top-0 z-10 shadow-sm">
          <button
            className="lg:hidden text-gray-600 hover:text-gray-900"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
          <span className="text-sm font-semibold text-gray-700">
            {activeItem?.label ?? "Admin"}
          </span>

          <div className="ml-auto flex items-center gap-4">
            {adminUser && (
              <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full text-xs text-gray-600 font-semibold shadow-inner">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span>Active: <strong className="text-[#f26b31] capitalize">{adminUser.username}</strong></span>
              </div>
            )}
            <Link
              href="/"
              target="_blank"
              className="text-xs font-semibold text-gray-400 hover:text-[#f26b31] transition-colors"
            >
              View Site →
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
