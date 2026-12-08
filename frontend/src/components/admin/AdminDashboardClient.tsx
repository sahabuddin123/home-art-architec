"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  Copy,
  Database,
  Download,
  Edit3,
  ExternalLink,
  FolderKanban,
  Globe,
  HelpCircle,
  ImagePlus,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  MessageSquareQuote,
  Package,
  Plus,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldAlert,
  Trash2,
  Upload,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AdminOverviewWidgets } from "@/components/admin/AdminOverviewWidgets";
import { BrandLogoSvg } from "@/components/ui/BrandLogoSvg";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  DEFAULT_CALCULATOR_RATES,
  DEFAULT_UI_CONTENT,
  getApiBaseUrl,
  type DynamicCalculatorRates,
  type DynamicUiContent,
} from "@/lib/api";
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from "@/data/siteData";
import { ENGINEERING_WORKFLOW, type WorkflowStage } from "@/data/extendedData";

type AdminModule =
  | "overview"
  | "leads"
  | "branding"
  | "services"
  | "projects"
  | "packages"
  | "calculator"
  | "articles"
  | "testimonials"
  | "faqs"
  | "media"
  | "tracking"
  | "security";

interface LeadRecord {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  location: string;
  service_requested: string;
  land_size: string | null;
  floors: string | null;
  message: string | null;
  status: string;
  locale: string;
  ip_address?: string;
  created_at: string;
}

interface MediaRecord {
  id: string;
  original_name: string;
  public_url: string;
  mime_type: string;
  size_bytes: number;
  folder: string;
  created_at: string;
}

interface AuditRecord {
  id: string;
  user_email: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  ip_address: string | null;
  created_at: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
interface FullDashboardPayload {
  system: {
    db_connection: string;
    db_version: string;
    cache_store: string;
    redis_connected: boolean;
    redis_memory: string;
    cache_generation: number;
  };
  admin_user: {
    name: string;
    email: string;
    role: string;
    last_login_at: string | null;
    last_login_ip: string | null;
    active_sessions: number;
  };
  metrics: {
    total_leads: number;
    new_leads: number;
    leads_by_status: Record<string, number>;
    total_projects: number;
    total_services: number;
    total_packages: number;
    total_articles: number;
    total_testimonials: number;
    total_faqs: number;
    total_media: number;
    total_events: number;
    event_breakdown: Record<string, number>;
  };
  settings: Partial<SiteSettings>;
  ui_content: Partial<DynamicUiContent>;
  workflow: WorkflowStage[];
  calculator_rates: Partial<DynamicCalculatorRates>;
  tracking: {
    gtmId: string;
    ga4Id: string;
    fbPixelId: string;
    capiEnabled: boolean;
    hasMetaToken: boolean;
  };
  leads: LeadRecord[];
  services: any[];
  projects: any[];
  packages: any[];
  articles: any[];
  testimonials: any[];
  faqs: any[];
  media: MediaRecord[];
  audit_logs: AuditRecord[];
}

export function AdminDashboardClient() {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState("rezaul@homeartarchitects.com");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState<FullDashboardPayload | null>(null);
  const [activeModule, setActiveModule] = useState<AdminModule>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Leads filters
  const [leadFilter, setLeadFilter] = useState<string>("all");
  const [leadSearch, setLeadSearch] = useState<string>("");

  // Global Settings & Hero UI Editor states
  const [generalForm, setGeneralForm] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [uiForm, setUiForm] = useState<DynamicUiContent>(DEFAULT_UI_CONTENT);
  const [ratesForm, setRatesForm] = useState<DynamicCalculatorRates>(DEFAULT_CALCULATOR_RATES);
  const [workflowForm, setWorkflowForm] = useState<WorkflowStage[]>(ENGINEERING_WORKFLOW);

  // Tracking states
  const [gtmId, setGtmId] = useState("");
  const [ga4Id, setGa4Id] = useState("");
  const [fbPixelId, setFbPixelId] = useState("");
  const [metaCapiToken, setMetaCapiToken] = useState("");
  const [capiEnabled, setCapiEnabled] = useState(true);

  // CRUD Editors (supports both Create & Edit!)
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [srvForm, setSrvForm] = useState({
    title_bn: "",
    title_en: "",
    icon: "Building2",
    image: "/images/projects/proj-duplex-1.jpg",
    category: "design",
    short_description_bn: "",
    short_description_en: "",
    full_description_bn: "",
    full_description_en: "",
    deliverables_bn: "",
    deliverables_en: "",
    estimated_timeline_bn: "৫–১০ কার্যদিবস",
    estimated_timeline_en: "5–10 Business Days",
    starting_rate_bn: "",
    starting_rate_en: "",
    is_active: true,
  });

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [prjForm, setPrjForm] = useState({
    title_bn: "",
    title_en: "",
    client_bn: "",
    client_en: "",
    category: "residential",
    location_bn: "",
    location_en: "",
    district: "Noakhali",
    area_sqft: "",
    floors_bn: "",
    floors_en: "",
    foundation_bn: "",
    foundation_en: "",
    structural_system_bn: "",
    structural_system_en: "",
    status: "completed",
    image: "/images/projects/proj-duplex-1.jpg",
    gallery_text: "",
    summary_bn: "",
    summary_en: "",
    challenge_bn: "",
    challenge_en: "",
    solution_bn: "",
    solution_en: "",
    is_active: true,
  });

  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [pkgForm, setPkgForm] = useState({
    badge_bn: "",
    badge_en: "",
    name_bn: "",
    name_en: "",
    ideal_for_bn: "",
    ideal_for_en: "",
    rate_label_bn: "",
    rate_label_en: "",
    unit_bn: "প্রতি বর্গফুট",
    unit_en: "Per Sq.Ft",
    features_bn: "",
    features_en: "",
    highlighted: false,
    is_active: true,
  });

  const [editingArtId, setEditingArtId] = useState<string | null>(null);
  const [artForm, setArtForm] = useState({
    title_bn: "",
    title_en: "",
    category: "engineering",
    excerpt_bn: "",
    excerpt_en: "",
    body_bn: "",
    body_en: "",
    image: "/images/projects/proj-duplex-1.jpg",
    is_active: true,
  });

  const [editingTmId, setEditingTmId] = useState<string | null>(null);
  const [tmForm, setTmForm] = useState({
    client_name_bn: "",
    client_name_en: "",
    role_bn: "",
    role_en: "",
    location_bn: "",
    location_en: "",
    project_type_bn: "",
    project_type_en: "",
    quote_bn: "",
    quote_en: "",
    rating: 5,
    is_nrb: false,
    is_active: true,
  });

  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [faqForm, setFaqForm] = useState({
    category: "general",
    question_bn: "",
    question_en: "",
    answer_bn: "",
    answer_en: "",
    is_active: true,
  });

  // Security password form
  const [secForm, setSecForm] = useState({
    name: "",
    email: "",
    current_password: "",
    new_password: "",
  });

  const [uploadingMedia, setUploadingMedia] = useState(false);

  function notify(text: string, type: "ok" | "err" = "ok") {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4500);
  }

  const loadDashboard = useCallback(async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch(`${getApiBaseUrl()}/admin/dashboard`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
          Accept: "application/json",
        },
      });
      if (!res.ok) {
        if (res.status === 401) {
          sessionStorage.removeItem("home_art_admin_token");
          setToken(null);
        }
        return;
      }
      const json: FullDashboardPayload = await res.json();
      setData(json);

      // Hydrate dynamic settings forms
      setGeneralForm({
        ...DEFAULT_SITE_SETTINGS,
        ...(json.settings || {}),
        founder: { ...DEFAULT_SITE_SETTINGS.founder, ...(json.settings?.founder || {}) },
        contact: {
          ...DEFAULT_SITE_SETTINGS.contact,
          ...(json.settings?.contact || {}),
          geo: { ...DEFAULT_SITE_SETTINGS.contact.geo, ...(json.settings?.contact?.geo || {}) },
        },
        serviceAreas: json.settings?.serviceAreas || DEFAULT_SITE_SETTINGS.serviceAreas,
        stats:
          Array.isArray(json.settings?.stats) && json.settings.stats.length > 0
            ? json.settings.stats
            : DEFAULT_SITE_SETTINGS.stats,
      });

      setUiForm({
        ...DEFAULT_UI_CONTENT,
        ...(json.ui_content || {}),
        announcementBanner: {
          enabled: json.ui_content?.announcementBanner?.enabled ?? true,
          bn: json.ui_content?.announcementBanner?.bn || DEFAULT_UI_CONTENT.announcementBanner!.bn,
          en: json.ui_content?.announcementBanner?.en || DEFAULT_UI_CONTENT.announcementBanner!.en,
        },
      });

      setRatesForm({
        ...DEFAULT_CALCULATOR_RATES,
        ...(json.calculator_rates || {}),
      });

      if (Array.isArray(json.workflow) && json.workflow.length > 0) {
        setWorkflowForm(json.workflow);
      }

      setGtmId(json.tracking.gtmId || "");
      setGa4Id(json.tracking.ga4Id || "");
      setFbPixelId(json.tracking.fbPixelId || "");
      setCapiEnabled(json.tracking.capiEnabled);

      setSecForm((prev) => ({
        ...prev,
        name: json.admin_user?.name || "",
        email: json.admin_user?.email || "",
      }));
    } catch {
      setAuthError("Could not connect to Laravel API at " + getApiBaseUrl());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("home_art_admin_token");
    if (saved) {
      setToken(saved);
      loadDashboard(saved);
    }
  }, [loadDashboard]);

  async function apiRequest(path: string, method: string, body?: unknown) {
    if (!token) return null;
    const res = await fetch(`${getApiBaseUrl()}/admin/${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      notify(json.message || `Request failed (${res.status})`, "err");
      return null;
    }
    return json;
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setLoading(true);

    try {
      const res = await fetch(`${getApiBaseUrl()}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json();
      if (!res.ok || !json.token) {
        setAuthError(json.message || "Invalid credentials");
        return;
      }

      sessionStorage.setItem("home_art_admin_token", json.token);
      setToken(json.token);
      setPassword("");
      await loadDashboard(json.token);
    } catch {
      setAuthError("Ensure Laravel PostgreSQL+Redis backend is running on http://127.0.0.1:8000");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    if (token) {
      await fetch(`${getApiBaseUrl()}/admin/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      }).catch(() => {});
    }
    sessionStorage.removeItem("home_art_admin_token");
    setToken(null);
    setData(null);
  }

  async function handleFlushCache() {
    const res = await apiRequest("cache/flush", "POST");
    if (res && token) {
      notify("Redis Cache flushed & cache generation incremented!");
      loadDashboard(token);
    }
  }

  async function handleUploadImageFile(file: File, folder = "projects"): Promise<string | null> {
    if (!token) return null;
    setUploadingMedia(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch(`${getApiBaseUrl()}/admin/media`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.message || "Image upload failed (only JPG, PNG, WebP up to 6MB allowed).", "err");
        return null;
      }
      notify("Image uploaded securely & verified!");
      loadDashboard(token);
      return json.asset?.public_url || null;
    } finally {
      setUploadingMedia(false);
    }
  }

  function exportLeadsCsv() {
    if (!data?.leads.length) return;
    const headers = ["Name", "Phone", "Email", "Location", "Service", "LandSize", "Floors", "Status", "CreatedAt"];
    const rows = data.leads.map((l) =>
      [l.name, l.phone, l.email || "", l.location, l.service_requested, l.land_size || "", l.floors || "", l.status, l.created_at]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `home-art-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredLeads = useMemo(() => {
    const list = data?.leads || [];
    return list.filter((l) => {
      const matchStatus = leadFilter === "all" || l.status === leadFilter;
      const q = leadSearch.trim().toLowerCase();
      const matchQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q) ||
        l.service_requested.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [data?.leads, leadFilter, leadSearch]);

  // =========================================================
  // LOGIN VIEW (Clean Modern SaaS Aesthetic)
  // =========================================================
  if (!token) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#f4f5f7] px-4 py-12 dark:bg-[#0b0f17]">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-7 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-[#111315] p-2 text-white">
                <BrandLogoSvg className="size-7" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  Home Art Studio
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sign in to manage projects, leads &amp; CMS
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="adm-email" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <input
                id="adm-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-[#f8f9fb] px-4 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="adm-pass" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Password
              </label>
              <input
                id="adm-pass"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-[#f8f9fb] px-4 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/30 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-white dark:text-slate-950"
            >
              <Lock className="size-4" />
              <span>{loading ? "Signing in..." : "Sign In to Dashboard"}</span>
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-500" />
              Sanctum Guard Active
            </span>
            <Link href="/en" className="font-semibold text-slate-700 hover:underline dark:text-slate-300">
              ← Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navSections: Array<{
    heading: string;
    items: Array<{ id: AdminModule; label: string; icon: any; greenBadge?: number }>;
  }> = [
    {
      heading: "GENERAL",
      items: [
        { id: "overview", label: "Dashboard", icon: LayoutDashboard },
        { id: "projects", label: "Projects", icon: FolderKanban },
        { id: "services", label: "Services", icon: Briefcase },
        {
          id: "leads",
          label: "Customers / Leads",
          icon: Users,
          greenBadge: data?.metrics.new_leads || 0,
        },
        {
          id: "testimonials",
          label: "Review",
          icon: MessageSquareQuote,
          greenBadge: data?.testimonials.length || 0,
        },
        { id: "packages", label: "Packages", icon: Package },
        { id: "calculator", label: "BOQ Pricing", icon: Calculator },
        { id: "tracking", label: "Integration", icon: BarChart3 },
      ],
    },
    {
      heading: "CONTENT",
      items: [
        { id: "articles", label: "Guides & Blog", icon: BookOpen },
        { id: "faqs", label: "FAQ Schema", icon: HelpCircle },
        { id: "media", label: "Media Library", icon: ImagePlus },
      ],
    },
    {
      heading: "ACCOUNT",
      items: [
        { id: "branding", label: "Settings & SEO", icon: Settings },
        { id: "security", label: "Manage Security", icon: ShieldAlert },
      ],
    },
  ];

  const allNavItems = navSections.flatMap((s) => s.items);
  const currentModuleTitle =
    allNavItems.find((n) => n.id === activeModule)?.label || "Dashboard";

  const trimmedGlobal = globalQuery.trim().toLowerCase();
  const quickSearchResults = trimmedGlobal
    ? [
        ...allNavItems
          .filter((n) => n.label.toLowerCase().includes(trimmedGlobal))
          .map((n) => ({
            key: `mod-${n.id}`,
            title: n.label,
            sub: "Admin Section",
            onSelect: () => {
              setActiveModule(n.id);
              setGlobalQuery("");
            },
          })),
        ...(data?.projects || [])
          .filter(
            (p) =>
              p.title?.en?.toLowerCase().includes(trimmedGlobal) ||
              p.title?.bn?.toLowerCase().includes(trimmedGlobal)
          )
          .slice(0, 4)
          .map((p) => ({
            key: `prj-${p.id}`,
            title: p.title?.en,
            sub: `Project • ${p.district || "Noakhali"}`,
            onSelect: () => {
              setActiveModule("projects");
              setEditingProjectId(p.id);
              setPrjForm({
                title_bn: p.title.bn,
                title_en: p.title.en,
                client_bn: p.client?.bn || "",
                client_en: p.client?.en || "",
                category: p.category,
                location_bn: p.location.bn,
                location_en: p.location.en,
                district: p.district || "Noakhali",
                area_sqft: p.areaSqft || "",
                floors_bn: p.floors?.bn || "",
                floors_en: p.floors?.en || "",
                foundation_bn: p.foundation?.bn || "",
                foundation_en: p.foundation?.en || "",
                structural_system_bn: p.structuralSystem?.bn || "",
                structural_system_en: p.structuralSystem?.en || "",
                status: p.status || "completed",
                image: p.image,
                gallery_text: Array.isArray(p.gallery) ? p.gallery.join("\n") : p.image,
                summary_bn: p.summary.bn,
                summary_en: p.summary.en,
                challenge_bn: p.challenge?.bn || "",
                challenge_en: p.challenge?.en || "",
                solution_bn: p.solution?.bn || "",
                solution_en: p.solution?.en || "",
                is_active: p.is_active ?? true,
              });
              setGlobalQuery("");
            },
          })),
        ...(data?.leads || [])
          .filter(
            (l) =>
              l.name.toLowerCase().includes(trimmedGlobal) ||
              l.phone.toLowerCase().includes(trimmedGlobal)
          )
          .slice(0, 3)
          .map((l) => ({
            key: `ld-${l.id}`,
            title: `${l.name} (${l.phone})`,
            sub: `Lead • ${l.service_requested}`,
            onSelect: () => {
              setActiveModule("leads");
              setLeadSearch(l.name);
              setGlobalQuery("");
            },
          })),
      ].slice(0, 7)
    : [];

  return (
    <div className="flex min-h-dvh bg-[#f8f9fb] text-slate-900 dark:bg-[#0b0f17] dark:text-slate-100">
      {/* MOBILE SIDEBAR SCRIM */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* OBSIDIAN DARK LEFT SIDEBAR (Matches Reference Screenshot) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col bg-[#111315] px-4 py-5 text-slate-300 transition-transform duration-200 lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Brand Row */}
        <div className="mb-7 flex items-center justify-between px-2">
          <button
            type="button"
            onClick={() => {
              setActiveModule("overview");
              setSidebarOpen(false);
            }}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/15 p-1.5">
              <BrandLogoSvg className="size-6" />
            </div>
            <span className="text-[17px] font-bold tracking-tight text-white">
              HomeArt
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X className="size-5" />
          </button>
          <span className="hidden text-slate-500 lg:inline-flex">
            <Menu className="size-4" />
          </span>
        </div>

        {/* Grouped Navigation Sections */}
        <nav className="flex-1 space-y-6 overflow-y-auto pr-1 no-scrollbar">
          {navSections.map((sec) => (
            <div key={sec.heading}>
              <p className="mb-2 px-3 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                {sec.heading}
              </p>
              <div className="space-y-1">
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveModule(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors ${
                        active
                          ? "bg-[#22252a] font-semibold text-white shadow-2xs"
                          : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`size-4 shrink-0 ${
                            active ? "text-white" : "text-slate-400"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>

                      {item.greenBadge !== undefined && item.greenBadge > 0 && (
                        <span className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400 tabular-nums">
                          {String(item.greenBadge).padStart(2, "0")}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Pinned Logout */}
        <div className="mt-4 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
          >
            <LogOut className="size-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean White Top Header Bar (Search + Utility Icons + Avatar) */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 sm:px-7">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 lg:hidden"
            >
              <Menu className="size-4.5" />
            </button>

            {/* Pill Search Input */}
            <div className="relative w-full max-w-xs sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search projects, leads, settings..."
                className="h-10 w-full rounded-xl bg-[#f4f5f7] pr-3.5 pl-10 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:outline-none dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
              />

              {quickSearchResults.length > 0 && (
                <div className="absolute top-11 right-0 left-0 z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  {quickSearchResults.map((res) => (
                    <button
                      key={res.key}
                      type="button"
                      onClick={res.onSelect}
                      className="flex w-full cursor-pointer flex-col px-3.5 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {res.title}
                      </span>
                      <span className="text-[10px] text-slate-400">{res.sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Utility Action Icons & Avatar */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/en"
              target="_blank"
              title="Open Live Website"
              aria-label="Open Live Website"
              className="inline-flex size-9 items-center justify-center rounded-full border border-slate-200/80 bg-[#f8f9fb] text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <Globe className="size-4" />
            </Link>

            <button
              type="button"
              onClick={handleFlushCache}
              title="Flush Redis Cache"
              aria-label="Flush Redis Cache"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-[#f8f9fb] text-slate-600 transition-colors hover:bg-amber-50 hover:text-amber-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <Zap className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => token && loadDashboard(token)}
              title="Refresh Data"
              aria-label="Refresh Data"
              className="hidden size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-[#f8f9fb] text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 sm:inline-flex"
            >
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setActiveModule("leads")}
              title="Client Inquiries"
              aria-label="Client Inquiries"
              className="relative inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-[#f8f9fb] text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <Bell className="size-4" />
              {(data?.metrics.new_leads || 0) > 0 && (
                <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveModule("security")}
              title={data?.admin_user?.name || "Engr. Rezaul Hoque"}
              className="relative ml-1 size-9 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-slate-200 bg-slate-100 dark:border-slate-700"
            >
              <Image
                src={generalForm.founder.image || "/images/brand/founder-rezaul.jpg"}
                alt="Admin Avatar"
                fill
                sizes="36px"
                className="object-cover"
              />
            </button>
          </div>
        </header>

        {toast && (
          <div
            role="status"
            className={`mx-4 mt-4 flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold sm:mx-7 sm:text-sm ${
              toast.type === "ok"
                ? "border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                : "border-rose-500/30 bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
            }`}
          >
            <CheckCircle2 className="size-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-7">
          {activeModule !== "overview" && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  {currentModuleTitle}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Live PostgreSQL 18 + Redis CMS • Changes reflect immediately on public pages
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModule("overview")}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                ← Back to Dashboard
              </button>
            </div>
          )}

          {/* =========================================================
              1. OVERVIEW DASHBOARD (Subcom Reference Style)
             ========================================================= */}
          {activeModule === "overview" && data && (
            <AdminOverviewWidgets
              data={data}
              onNavigate={(mod: AdminModule) => setActiveModule(mod)}
              onEditProject={(p: any) => {
                setActiveModule("projects");
                setEditingProjectId(p.id);
                setPrjForm({
                  title_bn: p.title.bn,
                  title_en: p.title.en,
                  client_bn: p.client?.bn || "",
                  client_en: p.client?.en || "",
                  category: p.category,
                  location_bn: p.location.bn,
                  location_en: p.location.en,
                  district: p.district || "Noakhali",
                  area_sqft: p.areaSqft || "",
                  floors_bn: p.floors?.bn || "",
                  floors_en: p.floors?.en || "",
                  foundation_bn: p.foundation?.bn || "",
                  foundation_en: p.foundation?.en || "",
                  structural_system_bn: p.structuralSystem?.bn || "",
                  structural_system_en: p.structuralSystem?.en || "",
                  status: p.status || "completed",
                  image: p.image,
                  gallery_text: Array.isArray(p.gallery) ? p.gallery.join("\n") : p.image,
                  summary_bn: p.summary.bn,
                  summary_en: p.summary.en,
                  challenge_bn: p.challenge?.bn || "",
                  challenge_en: p.challenge?.en || "",
                  solution_bn: p.solution?.bn || "",
                  solution_en: p.solution?.en || "",
                  is_active: p.is_active ?? true,
                });
              }}
            />
          )}

          {/* =========================================================
              2. CLIENT LEADS CRM
             ========================================================= */}
          {activeModule === "leads" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {["all", "new", "contacted", "site_visit", "converted", "archived"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setLeadFilter(st)}
                      className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold capitalize ${
                        leadFilter === st
                          ? "bg-primary text-white"
                          : "border border-border bg-card text-foreground"
                      }`}
                    >
                      {st.replace("_", " ")}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    placeholder="Search name, phone, area..."
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    className="rounded-xl border border-border bg-card px-3.5 py-2 text-xs text-foreground"
                  />
                  <button
                    type="button"
                    onClick={exportLeadsCsv}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-border bg-card">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-muted/60 text-xs uppercase text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3.5">Client & Phone</th>
                      <th className="px-4 py-3.5">Location</th>
                      <th className="px-4 py-3.5">Service & Land</th>
                      <th className="px-4 py-3.5">Notes</th>
                      <th className="px-4 py-3.5">Status & Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredLeads.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-10 text-center text-sm text-muted-foreground">
                          No matching consultation leads found.
                        </td>
                      </tr>
                    )}
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-muted/30">
                        <td className="px-4 py-3.5">
                          <p className="font-bold text-foreground">{lead.name}</p>
                          <div className="mt-1 flex items-center gap-2 text-xs">
                            <a href={`tel:${lead.phone}`} className="font-semibold text-primary hover:underline">
                              {lead.phone}
                            </a>
                            <a
                              href={`https://wa.me/88${lead.phone.replace(/\D+/g, "").replace(/^88/, "")}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600"
                            >
                              WhatsApp
                            </a>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium">{lead.location}</td>
                        <td className="px-4 py-3.5 text-xs">
                          <p className="font-bold text-foreground">{lead.service_requested}</p>
                          <p className="text-muted-foreground">
                            {[lead.land_size, lead.floors].filter(Boolean).join(" • ")}
                          </p>
                        </td>
                        <td className="max-w-xs px-4 py-3.5 text-xs text-muted-foreground">
                          {lead.message || "—"}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <select
                              value={lead.status}
                              onChange={async (e) => {
                                await apiRequest(`leads/${lead.id}/status`, "PATCH", {
                                  status: e.target.value,
                                });
                                notify("Lead status updated");
                                if (token) loadDashboard(token);
                              }}
                              className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-bold"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="site_visit">Site Visit</option>
                              <option value="converted">Converted</option>
                              <option value="archived">Archived</option>
                            </select>
                            <button
                              type="button"
                              onClick={async () => {
                                await apiRequest(`leads/${lead.id}`, "DELETE");
                                notify("Lead deleted");
                                if (token) loadDashboard(token);
                              }}
                              aria-label="Delete lead"
                              className="cursor-pointer rounded-lg p-1.5 text-red-500 hover:bg-red-500/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================================
              3. BRAND, HERO, FOUNDER, CONTACT & STATS (100% Dynamic)
             ========================================================= */}
          {activeModule === "branding" && (
            <div className="space-y-8 max-w-5xl">
              {/* Hero & Announcement Banner */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await apiRequest("settings", "PUT", {
                    section: "ui_content",
                    payload: uiForm,
                  });
                  if (ok && token) {
                    notify("Homepage Hero & Announcement Banner updated live!");
                    loadDashboard(token);
                  }
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6 sm:p-8"
              >
                <h2 className="text-lg font-extrabold text-foreground">
                  Homepage Hero Section & Top Announcement Bar
                </h2>

                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-3">
                  <label className="flex items-center gap-2 text-xs font-bold text-foreground">
                    <input
                      type="checkbox"
                      checked={uiForm.announcementBanner?.enabled ?? true}
                      onChange={(e) =>
                        setUiForm({
                          ...uiForm,
                          announcementBanner: {
                            enabled: e.target.checked,
                            bn: uiForm.announcementBanner?.bn || "",
                            en: uiForm.announcementBanner?.en || "",
                          },
                        })
                      }
                      className="h-4 w-4 accent-primary"
                    />
                    <span>Show Top Announcement Offer Banner on Public Website</span>
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={uiForm.announcementBanner?.bn || ""}
                      onChange={(e) =>
                        setUiForm({
                          ...uiForm,
                          announcementBanner: {
                            enabled: uiForm.announcementBanner?.enabled ?? true,
                            bn: e.target.value,
                            en: uiForm.announcementBanner?.en || "",
                          },
                        })
                      }
                      placeholder="অ্যানাউন্সমেন্ট টেক্সট (বাংলা)"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={uiForm.announcementBanner?.en || ""}
                      onChange={(e) =>
                        setUiForm({
                          ...uiForm,
                          announcementBanner: {
                            enabled: uiForm.announcementBanner?.enabled ?? true,
                            bn: uiForm.announcementBanner?.bn || "",
                            en: e.target.value,
                          },
                        })
                      }
                      placeholder="Announcement Text (English)"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold">Hero Main Line (বাংলা)</label>
                    <input
                      type="text"
                      value={uiForm.heroTitleLine1.bn}
                      onChange={(e) =>
                        setUiForm({ ...uiForm, heroTitleLine1: { ...uiForm.heroTitleLine1, bn: e.target.value } })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">Hero Main Line (English)</label>
                    <input
                      type="text"
                      value={uiForm.heroTitleLine1.en}
                      onChange={(e) =>
                        setUiForm({ ...uiForm, heroTitleLine1: { ...uiForm.heroTitleLine1, en: e.target.value } })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold">Hero Highlight Gradient Line (বাংলা)</label>
                    <input
                      type="text"
                      value={uiForm.heroTitleHighlight.bn}
                      onChange={(e) =>
                        setUiForm({
                          ...uiForm,
                          heroTitleHighlight: { ...uiForm.heroTitleHighlight, bn: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">Hero Highlight Gradient Line (English)</label>
                    <input
                      type="text"
                      value={uiForm.heroTitleHighlight.en}
                      onChange={(e) =>
                        setUiForm({
                          ...uiForm,
                          heroTitleHighlight: { ...uiForm.heroTitleHighlight, en: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold">Hero Subtitle (বাংলা)</label>
                    <textarea
                      rows={3}
                      value={uiForm.heroSubtitle.bn}
                      onChange={(e) =>
                        setUiForm({ ...uiForm, heroSubtitle: { ...uiForm.heroSubtitle, bn: e.target.value } })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">Hero Subtitle (English)</label>
                    <textarea
                      rows={3}
                      value={uiForm.heroSubtitle.en}
                      onChange={(e) =>
                        setUiForm({ ...uiForm, heroSubtitle: { ...uiForm.heroSubtitle, en: e.target.value } })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold">Hero Featured 3D Render Image URL</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={uiForm.heroImage}
                      onChange={(e) => setUiForm({ ...uiForm, heroImage: e.target.value })}
                      className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-muted px-4 py-2.5 text-xs font-bold text-foreground hover:bg-primary hover:text-white">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploadingMedia ? "Uploading..." : "Upload"}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            const url = await handleUploadImageFile(f, "brand");
                            if (url) setUiForm({ ...uiForm, heroImage: url });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-orange-700"
                >
                  Save Hero & Banner Content
                </button>
              </form>

              {/* Brand Identity, Founder, Contact & Stats */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await apiRequest("settings", "PUT", {
                    section: "general",
                    payload: generalForm,
                  });
                  if (ok && token) {
                    notify("Brand Identity, Founder, Contact & Stats updated across entire site!");
                    loadDashboard(token);
                  }
                }}
                className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8"
              >
                <h2 className="text-lg font-extrabold text-foreground">
                  Brand Identity, Principal Engineer, Contact & Counter Stats
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold">Brand Name (বাংলা)</label>
                    <input
                      type="text"
                      value={generalForm.brandName.bn}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          brandName: { ...generalForm.brandName, bn: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">Brand Name (English)</label>
                    <input
                      type="text"
                      value={generalForm.brandName.en}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          brandName: { ...generalForm.brandName, en: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold">Founder Name (বাংলা)</label>
                    <input
                      type="text"
                      value={generalForm.founder.name.bn}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          founder: {
                            ...generalForm.founder,
                            name: { ...generalForm.founder.name, bn: e.target.value },
                          },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">Founder Name (English)</label>
                    <input
                      type="text"
                      value={generalForm.founder.name.en}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          founder: {
                            ...generalForm.founder,
                            name: { ...generalForm.founder.name, en: e.target.value },
                          },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">IDEB Registration No</label>
                    <input
                      type="text"
                      value={generalForm.founder.idebNo}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          founder: { ...generalForm.founder, idebNo: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold">Primary Office Phone</label>
                    <input
                      type="text"
                      value={generalForm.contact.phonePrimary}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          contact: { ...generalForm.contact, phonePrimary: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">WhatsApp Display Number</label>
                    <input
                      type="text"
                      value={generalForm.contact.phoneWhatsapp}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          contact: { ...generalForm.contact, phoneWhatsapp: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">Official Email</label>
                    <input
                      type="email"
                      value={generalForm.contact.emailOfficial}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          contact: { ...generalForm.contact, emailOfficial: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold">Office Address (বাংলা)</label>
                    <textarea
                      rows={2}
                      value={generalForm.contact.address.bn}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          contact: {
                            ...generalForm.contact,
                            address: { ...generalForm.contact.address, bn: e.target.value },
                          },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold">Office Address (English)</label>
                    <textarea
                      rows={2}
                      value={generalForm.contact.address.en}
                      onChange={(e) =>
                        setGeneralForm({
                          ...generalForm,
                          contact: {
                            ...generalForm.contact,
                            address: { ...generalForm.contact.address, en: e.target.value },
                          },
                        })
                      }
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                {/* Homepage 4 Counter Stats */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-primary">
                    Homepage Counter Metrics (4 Stats)
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {generalForm.stats.map((st, idx) => (
                      <div key={idx} className="space-y-2 rounded-2xl border border-border bg-background p-3">
                        <input
                          type="text"
                          value={st.value}
                          onChange={(e) => {
                            const next = [...generalForm.stats];
                            next[idx] = { ...next[idx], value: e.target.value };
                            setGeneralForm({ ...generalForm, stats: next });
                          }}
                          placeholder="180+"
                          className="w-full rounded-lg border border-border bg-card px-2.5 py-1.5 text-sm font-extrabold text-primary"
                        />
                        <input
                          type="text"
                          value={st.label.bn}
                          onChange={(e) => {
                            const next = [...generalForm.stats];
                            next[idx] = { ...next[idx], label: { ...next[idx].label, bn: e.target.value } };
                            setGeneralForm({ ...generalForm, stats: next });
                          }}
                          placeholder="Label বাংলা"
                          className="w-full rounded-lg border border-border bg-card px-2.5 py-1 text-xs"
                        />
                        <input
                          type="text"
                          value={st.label.en}
                          onChange={(e) => {
                            const next = [...generalForm.stats];
                            next[idx] = { ...next[idx], label: { ...next[idx].label, en: e.target.value } };
                            setGeneralForm({ ...generalForm, stats: next });
                          }}
                          placeholder="Label English"
                          className="w-full rounded-lg border border-border bg-card px-2.5 py-1 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dynamic SEO & AI Search Keywords (Google / ChatGPT / Gemini) */}
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-primary">
                    Google, ChatGPT & Gemini Target SEO Keywords (Comma separated)
                  </label>
                  <textarea
                    rows={3}
                    value={(generalForm.seoKeywords || []).join(", ")}
                    onChange={(e) =>
                      setGeneralForm({
                        ...generalForm,
                        seoKeywords: e.target.value
                          .split(",")
                          .map((k) => k.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="chowmuhani engineer, chowmuhuni engineer, architect in noakhali, soil test noakhali..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-blue-800"
                >
                  Save Global Brand & Contact Settings
                </button>
              </form>
            </div>
          )}

          {/* =========================================================
              4. SERVICES CRUD (All 14+ Engineering Services)
             ========================================================= */}
          {activeModule === "services" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const payload = {
                    ...srvForm,
                    deliverables_bn: srvForm.deliverables_bn.split("\n").filter(Boolean),
                    deliverables_en: srvForm.deliverables_en.split("\n").filter(Boolean),
                  };
                  const ok = editingServiceId
                    ? await apiRequest(`services/${editingServiceId}`, "PUT", payload)
                    : await apiRequest("services", "POST", payload);

                  if (ok && token) {
                    notify(editingServiceId ? "Service updated!" : "New service created!");
                    setEditingServiceId(null);
                    setSrvForm({
                      title_bn: "",
                      title_en: "",
                      icon: "Building2",
                      image: "/images/projects/proj-duplex-1.jpg",
                      category: "design",
                      short_description_bn: "",
                      short_description_en: "",
                      full_description_bn: "",
                      full_description_en: "",
                      deliverables_bn: "",
                      deliverables_en: "",
                      estimated_timeline_bn: "৫–১০ কার্যদিবস",
                      estimated_timeline_en: "5–10 Business Days",
                      starting_rate_bn: "",
                      starting_rate_en: "",
                      is_active: true,
                    });
                    loadDashboard(token);
                  }
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6 lg:col-span-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-foreground">
                    {editingServiceId ? "Edit Engineering Service" : "Add New Engineering Service"}
                  </h2>
                  {editingServiceId && (
                    <button
                      type="button"
                      onClick={() => setEditingServiceId(null)}
                      className="text-xs font-bold text-accent hover:underline"
                    >
                      + Switch to Create New
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="সেবার নাম (বাংলা) *"
                    value={srvForm.title_bn}
                    onChange={(e) => setSrvForm({ ...srvForm, title_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Service Title (English) *"
                    value={srvForm.title_en}
                    onChange={(e) => setSrvForm({ ...srvForm, title_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={srvForm.category}
                    onChange={(e) => setSrvForm({ ...srvForm, category: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  >
                    <option value="design">Architectural & 3D Design</option>
                    <option value="engineering">Structural & Civil Engineering</option>
                    <option value="testing">Soil Test & Digital Survey</option>
                    <option value="approval">Approvals & Bank BOQ</option>
                  </select>
                  <select
                    value={srvForm.icon}
                    onChange={(e) => setSrvForm({ ...srvForm, icon: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  >
                    {[
                      "Compass",
                      "Building2",
                      "Layers",
                      "Sparkles",
                      "ShieldCheck",
                      "HardHat",
                      "Wrench",
                      "Droplets",
                      "Activity",
                      "MapPin",
                      "Calculator",
                      "FileCheck2",
                      "Landmark",
                      "Banknote",
                    ].map((ic) => (
                      <option key={ic} value={ic}>
                        Icon: {ic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold">Service Cover Photo (URL or Upload)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="/images/projects/proj-duplex-1.jpg"
                      value={srvForm.image}
                      onChange={(e) => setSrvForm({ ...srvForm, image: e.target.value })}
                      className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-700">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploadingMedia ? "..." : "Upload"}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            const url = await handleUploadImageFile(f, "services");
                            if (url) setSrvForm({ ...srvForm, image: url });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={2}
                    required
                    placeholder="সংক্ষিপ্ত বিবরণ (বাংলা) *"
                    value={srvForm.short_description_bn}
                    onChange={(e) => setSrvForm({ ...srvForm, short_description_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Short Description (English) *"
                    value={srvForm.short_description_en}
                    onChange={(e) => setSrvForm({ ...srvForm, short_description_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={3}
                    placeholder="বিস্তারিত বিবরণ (বাংলা)"
                    value={srvForm.full_description_bn}
                    onChange={(e) => setSrvForm({ ...srvForm, full_description_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <textarea
                    rows={3}
                    placeholder="Full Description (English)"
                    value={srvForm.full_description_en}
                    onChange={(e) => setSrvForm({ ...srvForm, full_description_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={3}
                    placeholder="ডেলিভারেবলস (প্রতি লাইনে একটি - বাংলা)"
                    value={srvForm.deliverables_bn}
                    onChange={(e) => setSrvForm({ ...srvForm, deliverables_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                  />
                  <textarea
                    rows={3}
                    placeholder="Deliverables (One per line - English)"
                    value={srvForm.deliverables_en}
                    onChange={(e) => setSrvForm({ ...srvForm, deliverables_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={srvForm.is_active}
                    onChange={(e) => setSrvForm({ ...srvForm, is_active: e.target.checked })}
                    className="h-4 w-4 accent-primary"
                  />
                  <span>Visible on Public Website</span>
                </label>

                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-blue-800"
                >
                  {editingServiceId ? "Update Service" : "Publish Service"}
                </button>
              </form>

              <div className="space-y-2.5 rounded-3xl border border-border bg-card p-6 lg:col-span-6 max-h-[760px] overflow-y-auto">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                  All Services ({data?.services.length || 0})
                </h3>
                {data?.services.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-background p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-foreground">
                        {s.title.bn}{" "}
                        {!s.is_active && (
                          <span className="ml-1 rounded bg-red-500/15 px-1.5 py-0.5 text-[10px] text-red-500">
                            Hidden
                          </span>
                        )}
                      </p>
                      <p className="text-muted-foreground">{s.title.en}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingServiceId(s.id);
                          setSrvForm({
                            title_bn: s.title.bn,
                            title_en: s.title.en,
                            icon: s.icon || "Building2",
                            image: s.image || "/images/projects/proj-duplex-1.jpg",
                            category: s.category || "design",
                            short_description_bn: s.shortDescription.bn,
                            short_description_en: s.shortDescription.en,
                            full_description_bn: s.fullDescription.bn,
                            full_description_en: s.fullDescription.en,
                            deliverables_bn: (s.deliverables?.bn || []).join("\n"),
                            deliverables_en: (s.deliverables?.en || []).join("\n"),
                            estimated_timeline_bn: s.estimatedTimeline?.bn || "",
                            estimated_timeline_en: s.estimatedTimeline?.en || "",
                            starting_rate_bn: s.startingRate?.bn || "",
                            starting_rate_en: s.startingRate?.en || "",
                            is_active: s.is_active ?? true,
                          });
                        }}
                        className="cursor-pointer rounded-lg bg-primary/10 px-2.5 py-1.5 font-bold text-primary hover:bg-primary/20"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`services/${s.id}`, "DELETE");
                          notify("Service deleted");
                          if (token) loadDashboard(token);
                        }}
                        className="cursor-pointer rounded-lg bg-red-500/10 px-2.5 py-1.5 font-bold text-red-600 hover:bg-red-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================
              5. PORTFOLIO PROJECTS CRUD + DIRECT IMAGE UPLOAD
             ========================================================= */}
          {activeModule === "projects" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const galleryLines = prjForm.gallery_text
                    .split("\n")
                    .map((u) => u.trim())
                    .filter(Boolean);
                  const prjPayload = {
                    ...prjForm,
                    gallery: galleryLines.length > 0 ? galleryLines : [prjForm.image],
                  };
                  const ok = editingProjectId
                    ? await apiRequest(`projects/${editingProjectId}`, "PUT", prjPayload)
                    : await apiRequest("projects", "POST", prjPayload);

                  if (ok && token) {
                    notify(editingProjectId ? "Project updated!" : "New portfolio project published!");
                    setEditingProjectId(null);
                    setPrjForm({
                      ...prjForm,
                      title_bn: "",
                      title_en: "",
                      gallery_text: "",
                      summary_bn: "",
                      summary_en: "",
                      challenge_bn: "",
                      challenge_en: "",
                      solution_bn: "",
                      solution_en: "",
                    });
                    loadDashboard(token);
                  }
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6 lg:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-foreground">
                    {editingProjectId ? "Edit Portfolio Case Study" : "Publish New Portfolio Project"}
                  </h2>
                  {editingProjectId && (
                    <button
                      type="button"
                      onClick={() => setEditingProjectId(null)}
                      className="text-xs font-bold text-accent hover:underline"
                    >
                      + Create New Instead
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="প্রজেক্টের নাম (বাংলা) *"
                    value={prjForm.title_bn}
                    onChange={(e) => setPrjForm({ ...prjForm, title_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Project Title (English) *"
                    value={prjForm.title_en}
                    onChange={(e) => setPrjForm({ ...prjForm, title_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <select
                    value={prjForm.category}
                    onChange={(e) => setPrjForm({ ...prjForm, category: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  >
                    <option value="residential">Residential</option>
                    <option value="duplex">Duplex & Villa</option>
                    <option value="commercial">Commercial</option>
                    <option value="supervision">Supervision</option>
                    <option value="geotechnical">Soil Test</option>
                  </select>
                  <select
                    value={prjForm.status}
                    onChange={(e) => setPrjForm({ ...prjForm, status: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  >
                    <option value="completed">Completed</option>
                    <option value="ongoing">Ongoing</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Area (e.g. 3,200 Sq.Ft)"
                    value={prjForm.area_sqft}
                    onChange={(e) => setPrjForm({ ...prjForm, area_sqft: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="লোকেশন (বাংলা) *"
                    value={prjForm.location_bn}
                    onChange={(e) => setPrjForm({ ...prjForm, location_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Location (English) *"
                    value={prjForm.location_en}
                    onChange={(e) => setPrjForm({ ...prjForm, location_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="ফাউন্ডেশন সিস্টেম (বাংলা)"
                    value={prjForm.foundation_bn}
                    onChange={(e) => setPrjForm({ ...prjForm, foundation_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Foundation System (English)"
                    value={prjForm.foundation_en}
                    onChange={(e) => setPrjForm({ ...prjForm, foundation_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold">Cover Image (URL or Direct Upload)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={prjForm.image}
                      onChange={(e) => setPrjForm({ ...prjForm, image: e.target.value })}
                      className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-white hover:bg-orange-700">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploadingMedia ? "..." : "Upload Photo"}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            const url = await handleUploadImageFile(f, "projects");
                            if (url) setPrjForm({ ...prjForm, image: url });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="block text-xs font-bold">
                      Multi-Photo Gallery (One Image URL per line)
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary hover:bg-primary/20">
                      <Upload className="h-3 w-3" />
                      <span>+ Upload to Gallery</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            const url = await handleUploadImageFile(f, "projects");
                            if (url) {
                              setPrjForm((prev) => ({
                                ...prev,
                                gallery_text: prev.gallery_text
                                  ? `${prev.gallery_text}\n${url}`
                                  : `${prev.image}\n${url}`,
                              }));
                            }
                          }
                        }}
                      />
                    </label>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="/images/projects/proj-duplex-1.jpg&#10;/images/projects/luxury-stair-interior.jpg"
                    value={prjForm.gallery_text}
                    onChange={(e) => setPrjForm({ ...prjForm, gallery_text: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 font-mono text-xs"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={3}
                    required
                    placeholder="প্রজেক্ট সারসংক্ষেপ (বাংলা) *"
                    value={prjForm.summary_bn}
                    onChange={(e) => setPrjForm({ ...prjForm, summary_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="Project Summary (English) *"
                    value={prjForm.summary_en}
                    onChange={(e) => setPrjForm({ ...prjForm, summary_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-blue-800"
                >
                  {editingProjectId ? "Save Project Changes" : "Publish Project"}
                </button>
              </form>

              <div className="space-y-3 rounded-3xl border border-border bg-card p-6 lg:col-span-5 max-h-[760px] overflow-y-auto">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                  Published Projects ({data?.projects.length || 0})
                </h3>
                {data?.projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-background p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-foreground">{p.title.bn}</p>
                      <p className="text-muted-foreground">
                        {p.location.en} • {p.areaSqft}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProjectId(p.id);
                          setPrjForm({
                            title_bn: p.title.bn,
                            title_en: p.title.en,
                            client_bn: p.client?.bn || "",
                            client_en: p.client?.en || "",
                            category: p.category,
                            location_bn: p.location.bn,
                            location_en: p.location.en,
                            district: p.district || "Noakhali",
                            area_sqft: p.areaSqft || "",
                            floors_bn: p.floors?.bn || "",
                            floors_en: p.floors?.en || "",
                            foundation_bn: p.foundation?.bn || "",
                            foundation_en: p.foundation?.en || "",
                            structural_system_bn: p.structuralSystem?.bn || "",
                            structural_system_en: p.structuralSystem?.en || "",
                            status: p.status || "completed",
                            image: p.image,
                            gallery_text: Array.isArray(p.gallery) ? p.gallery.join("\n") : p.image,
                            summary_bn: p.summary.bn,
                            summary_en: p.summary.en,
                            challenge_bn: p.challenge?.bn || "",
                            challenge_en: p.challenge?.en || "",
                            solution_bn: p.solution?.bn || "",
                            solution_en: p.solution?.en || "",
                            is_active: p.is_active ?? true,
                          });
                        }}
                        className="cursor-pointer rounded-lg bg-primary/10 px-2.5 py-1.5 text-primary"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`projects/${p.id}`, "DELETE");
                          notify("Project deleted");
                          if (token) loadDashboard(token);
                        }}
                        className="cursor-pointer rounded-lg bg-red-500/10 px-2.5 py-1.5 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================
              6. DESIGN PACKAGES & 6-STAGE NRB WORKFLOW
             ========================================================= */}
          {activeModule === "packages" && (
            <div className="space-y-8">
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const payload = {
                      ...pkgForm,
                      features_bn: pkgForm.features_bn.split("\n").filter(Boolean),
                      features_en: pkgForm.features_en.split("\n").filter(Boolean),
                    };
                    const ok = editingPkgId
                      ? await apiRequest(`packages/${editingPkgId}`, "PUT", payload)
                      : await apiRequest("packages", "POST", payload);

                    if (ok && token) {
                      notify(editingPkgId ? "Design package updated!" : "New package added!");
                      setEditingPkgId(null);
                      setPkgForm({
                        badge_bn: "",
                        badge_en: "",
                        name_bn: "",
                        name_en: "",
                        ideal_for_bn: "",
                        ideal_for_en: "",
                        rate_label_bn: "",
                        rate_label_en: "",
                        unit_bn: "প্রতি বর্গফুট",
                        unit_en: "Per Sq.Ft",
                        features_bn: "",
                        features_en: "",
                        highlighted: false,
                        is_active: true,
                      });
                      loadDashboard(token);
                    }
                  }}
                  className="space-y-4 rounded-3xl border border-border bg-card p-6 lg:col-span-7"
                >
                  <h2 className="text-lg font-extrabold text-foreground">
                    {editingPkgId ? "Edit Design Pricing Package" : "Create Design Pricing Package"}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="প্যাকেজের নাম (বাংলা) *"
                      value={pkgForm.name_bn}
                      onChange={(e) => setPkgForm({ ...pkgForm, name_bn: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Package Name (English) *"
                      value={pkgForm.name_en}
                      onChange={(e) => setPkgForm({ ...pkgForm, name_en: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="রেট (যেমন: ৳ ২৫ – ৩৫) *"
                      value={pkgForm.rate_label_bn}
                      onChange={(e) => setPkgForm({ ...pkgForm, rate_label_bn: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Rate Label (e.g. ৳ 25 – 35) *"
                      value={pkgForm.rate_label_en}
                      onChange={(e) => setPkgForm({ ...pkgForm, rate_label_en: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="কাদের জন্য উপযুক্ত (বাংলা) *"
                      value={pkgForm.ideal_for_bn}
                      onChange={(e) => setPkgForm({ ...pkgForm, ideal_for_bn: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Ideal For (English) *"
                      value={pkgForm.ideal_for_en}
                      onChange={(e) => setPkgForm({ ...pkgForm, ideal_for_en: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <textarea
                      rows={4}
                      required
                      placeholder="ফিচারসমূহ (প্রতি লাইনে একটি - বাংলা) *"
                      value={pkgForm.features_bn}
                      onChange={(e) => setPkgForm({ ...pkgForm, features_bn: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                    />
                    <textarea
                      rows={4}
                      required
                      placeholder="Features (One per line - English) *"
                      value={pkgForm.features_en}
                      onChange={(e) => setPkgForm({ ...pkgForm, features_en: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={pkgForm.highlighted}
                      onChange={(e) => setPkgForm({ ...pkgForm, highlighted: e.target.checked })}
                      className="h-4 w-4 accent-accent"
                    />
                    <span>Highlight as &ldquo;Most Popular&rdquo; Tier</span>
                  </label>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white"
                  >
                    {editingPkgId ? "Update Package" : "Save Package"}
                  </button>
                </form>

                <div className="space-y-3 rounded-3xl border border-border bg-card p-6 lg:col-span-5">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                    Active Design Packages ({data?.packages.length || 0})
                  </h3>
                  {data?.packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4 text-xs"
                    >
                      <div>
                        <p className="font-bold text-foreground">
                          {pkg.name.bn} ({pkg.rateLabel.en})
                        </p>
                        <p className="text-muted-foreground">{pkg.name.en}</p>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingPkgId(pkg.id);
                            setPkgForm({
                              badge_bn: pkg.badge?.bn || "",
                              badge_en: pkg.badge?.en || "",
                              name_bn: pkg.name.bn,
                              name_en: pkg.name.en,
                              ideal_for_bn: pkg.idealFor.bn,
                              ideal_for_en: pkg.idealFor.en,
                              rate_label_bn: pkg.rateLabel.bn,
                              rate_label_en: pkg.rateLabel.en,
                              unit_bn: pkg.unit.bn,
                              unit_en: pkg.unit.en,
                              features_bn: (pkg.features?.bn || []).join("\n"),
                              features_en: (pkg.features?.en || []).join("\n"),
                              highlighted: pkg.highlighted,
                              is_active: pkg.is_active ?? true,
                            });
                          }}
                          className="cursor-pointer rounded-lg bg-primary/10 p-1.5 text-primary"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await apiRequest(`packages/${pkg.id}`, "DELETE");
                            notify("Package deleted");
                            if (token) loadDashboard(token);
                          }}
                          className="cursor-pointer rounded-lg bg-red-500/10 p-1.5 text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6-Stage Engineering Workflow Editor */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await apiRequest("settings", "PUT", {
                    section: "workflow",
                    payload: workflowForm,
                  });
                  if (ok && token) {
                    notify("6-Stage Engineering & NRB Workflow updated live!");
                    loadDashboard(token);
                  }
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6"
              >
                <h3 className="text-base font-extrabold text-foreground">
                  6-Stage Local & NRB Engineering Roadmap Steps
                </h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {workflowForm.map((wf, idx) => (
                    <div key={wf.step} className="space-y-2 rounded-2xl border border-border bg-background p-4">
                      <span className="font-mono text-xs font-black text-accent">STEP {wf.step}</span>
                      <input
                        type="text"
                        value={wf.title.bn}
                        onChange={(e) => {
                          const next = [...workflowForm];
                          next[idx] = { ...next[idx], title: { ...next[idx].title, bn: e.target.value } };
                          setWorkflowForm(next);
                        }}
                        className="w-full rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={wf.title.en}
                        onChange={(e) => {
                          const next = [...workflowForm];
                          next[idx] = { ...next[idx], title: { ...next[idx].title, en: e.target.value } };
                          setWorkflowForm(next);
                        }}
                        className="w-full rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs"
                      />
                      <textarea
                        rows={2}
                        value={wf.description.bn}
                        onChange={(e) => {
                          const next = [...workflowForm];
                          next[idx] = {
                            ...next[idx],
                            description: { ...next[idx].description, bn: e.target.value },
                          };
                          setWorkflowForm(next);
                        }}
                        className="w-full rounded-lg border border-border bg-card px-2.5 py-1 text-[11px]"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-accent px-5 py-2.5 text-xs font-bold text-white"
                >
                  Save 6-Stage Roadmap
                </button>
              </form>
            </div>
          )}

          {/* =========================================================
              7. BOQ CALCULATOR ENGINE RATES (Market Rate Control)
             ========================================================= */}
          {activeModule === "calculator" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await apiRequest("settings", "PUT", {
                  section: "calculator_rates",
                  payload: ratesForm,
                });
                if (ok && token) {
                  notify("BOQ Construction Market Rates updated immediately on Public Calculator!");
                  loadDashboard(token);
                }
              }}
              className="max-w-4xl space-y-6 rounded-3xl border border-border bg-card p-6 sm:p-8"
            >
              <div>
                <h2 className="text-lg font-extrabold text-foreground">
                  Dynamic BOQ Construction Market Rates (BDT / Material Factors)
                </h2>
                <p className="text-xs text-muted-foreground">
                  Adjusting rod, cement, or per-sq.ft rates here immediately updates all calculations on `/bn/calculator`, `/en/calculator` & the Homepage Estimator.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold">Standard Finish (BDT / Sq.Ft)</label>
                  <input
                    type="number"
                    value={ratesForm.standardRateSqft}
                    onChange={(e) => setRatesForm({ ...ratesForm, standardRateSqft: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">Premium Finish (BDT / Sq.Ft)</label>
                  <input
                    type="number"
                    value={ratesForm.premiumRateSqft}
                    onChange={(e) => setRatesForm({ ...ratesForm, premiumRateSqft: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">Luxury Finish (BDT / Sq.Ft)</label>
                  <input
                    type="number"
                    value={ratesForm.luxuryRateSqft}
                    onChange={(e) => setRatesForm({ ...ratesForm, luxuryRateSqft: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-bold">Deep Pile Adder (BDT/Sq.Ft)</label>
                  <input
                    type="number"
                    value={ratesForm.pileAdderSqft}
                    onChange={(e) => setRatesForm({ ...ratesForm, pileAdderSqft: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">Footing Adder (BDT/Sq.Ft)</label>
                  <input
                    type="number"
                    value={ratesForm.footingAdderSqft}
                    onChange={(e) => setRatesForm({ ...ratesForm, footingAdderSqft: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">Rebar Kg/Sq.Ft (Pile)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={ratesForm.rodKgPerSqftPile}
                    onChange={(e) => setRatesForm({ ...ratesForm, rodKgPerSqftPile: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">Cement Bags/Sq.Ft (Pile)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={ratesForm.cementBagsPerSqftPile}
                    onChange={(e) =>
                      setRatesForm({ ...ratesForm, cementBagsPerSqftPile: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-orange-700"
              >
                Save BOQ Calculator Rates
              </button>
            </form>
          )}

          {/* =========================================================
              8. ENGINEERING BLOG / INSIGHTS CRUD
             ========================================================= */}
          {activeModule === "articles" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = editingArtId
                    ? await apiRequest(`articles/${editingArtId}`, "PUT", artForm)
                    : await apiRequest("articles", "POST", artForm);
                  if (ok && token) {
                    notify(editingArtId ? "Article updated!" : "New Engineering Guide published!");
                    setEditingArtId(null);
                    setArtForm({
                      title_bn: "",
                      title_en: "",
                      category: "engineering",
                      excerpt_bn: "",
                      excerpt_en: "",
                      body_bn: "",
                      body_en: "",
                      image: "/images/projects/proj-duplex-1.jpg",
                      is_active: true,
                    });
                    loadDashboard(token);
                  }
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6 lg:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-foreground">
                    {editingArtId ? "Edit Engineering Guide" : "Publish Engineering Guide"}
                  </h2>
                  {editingArtId && (
                    <button
                      type="button"
                      onClick={() => setEditingArtId(null)}
                      className="text-xs font-bold text-accent"
                    >
                      + New Article
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="শিরোনাম (বাংলা) *"
                    value={artForm.title_bn}
                    onChange={(e) => setArtForm({ ...artForm, title_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Article Title (English) *"
                    value={artForm.title_en}
                    onChange={(e) => setArtForm({ ...artForm, title_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={artForm.category}
                    onChange={(e) => setArtForm({ ...artForm, category: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  >
                    <option value="engineering">Structural Engineering</option>
                    <option value="soil">Soil Test & Foundation</option>
                    <option value="approval">Plan Approval Guide</option>
                    <option value="cost">Budget & Home Loan</option>
                    <option value="nrb">NRB Home Building</option>
                  </select>
                  <input
                    type="text"
                    value={artForm.image}
                    onChange={(e) => setArtForm({ ...artForm, image: e.target.value })}
                    placeholder="Cover Image URL"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={2}
                    required
                    placeholder="সারসংক্ষেপ (বাংলা) *"
                    value={artForm.excerpt_bn}
                    onChange={(e) => setArtForm({ ...artForm, excerpt_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Excerpt (English) *"
                    value={artForm.excerpt_en}
                    onChange={(e) => setArtForm({ ...artForm, excerpt_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={5}
                    required
                    placeholder="বিস্তারিত আর্টিকেল (বাংলা) *"
                    value={artForm.body_bn}
                    onChange={(e) => setArtForm({ ...artForm, body_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <textarea
                    rows={5}
                    required
                    placeholder="Full Article Body (English) *"
                    value={artForm.body_en}
                    onChange={(e) => setArtForm({ ...artForm, body_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white"
                >
                  {editingArtId ? "Update Guide" : "Publish Guide"}
                </button>
              </form>

              <div className="space-y-3 rounded-3xl border border-border bg-card p-6 lg:col-span-5">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                  Published Guides ({data?.articles.length || 0})
                </h3>
                {data?.articles.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-border bg-background p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-foreground">{a.title.bn}</p>
                      <p className="mt-0.5 text-muted-foreground">{a.title.en}</p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingArtId(a.id);
                          setArtForm({
                            title_bn: a.title.bn,
                            title_en: a.title.en,
                            category: a.category || "engineering",
                            excerpt_bn: a.excerpt.bn,
                            excerpt_en: a.excerpt.en,
                            body_bn: (a.sections?.bn || []).map((s: any) => s.body).join("\n\n"),
                            body_en: (a.sections?.en || []).map((s: any) => s.body).join("\n\n"),
                            image: a.image,
                            is_active: a.is_active ?? true,
                          });
                        }}
                        className="cursor-pointer rounded-lg bg-primary/10 p-1.5 text-primary"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`articles/${a.id}`, "DELETE");
                          notify("Article deleted");
                          if (token) loadDashboard(token);
                        }}
                        className="cursor-pointer rounded-lg bg-red-500/10 p-1.5 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================
              9. CLIENT & NRB TESTIMONIALS CRUD
             ========================================================= */}
          {activeModule === "testimonials" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = editingTmId
                    ? await apiRequest(`testimonials/${editingTmId}`, "PUT", tmForm)
                    : await apiRequest("testimonials", "POST", tmForm);
                  if (ok && token) {
                    notify(editingTmId ? "Testimonial updated!" : "New client review added!");
                    setEditingTmId(null);
                    setTmForm({
                      client_name_bn: "",
                      client_name_en: "",
                      role_bn: "",
                      role_en: "",
                      location_bn: "",
                      location_en: "",
                      project_type_bn: "",
                      project_type_en: "",
                      quote_bn: "",
                      quote_en: "",
                      rating: 5,
                      is_nrb: false,
                      is_active: true,
                    });
                    loadDashboard(token);
                  }
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6 lg:col-span-6"
              >
                <h2 className="text-lg font-extrabold text-foreground">
                  {editingTmId ? "Edit Client Review" : "Add Client / NRB Testimonial"}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="ক্লায়েন্টের নাম (বাংলা) *"
                    value={tmForm.client_name_bn}
                    onChange={(e) => setTmForm({ ...tmForm, client_name_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Client Name (English) *"
                    value={tmForm.client_name_en}
                    onChange={(e) => setTmForm({ ...tmForm, client_name_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="পেশা/পরিচয় (বাংলা) *"
                    value={tmForm.role_bn}
                    onChange={(e) => setTmForm({ ...tmForm, role_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Role (English) *"
                    value={tmForm.role_en}
                    onChange={(e) => setTmForm({ ...tmForm, role_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="লোকেশন (বাংলা) *"
                    value={tmForm.location_bn}
                    onChange={(e) => setTmForm({ ...tmForm, location_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Location (English) *"
                    value={tmForm.location_en}
                    onChange={(e) => setTmForm({ ...tmForm, location_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="প্রজেক্টের ধরন (বাংলা) *"
                    value={tmForm.project_type_bn}
                    onChange={(e) => setTmForm({ ...tmForm, project_type_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Project Type (English) *"
                    value={tmForm.project_type_en}
                    onChange={(e) => setTmForm({ ...tmForm, project_type_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={3}
                    required
                    placeholder="মতামত (বাংলা) *"
                    value={tmForm.quote_bn}
                    onChange={(e) => setTmForm({ ...tmForm, quote_bn: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="Client Quote (English) *"
                    value={tmForm.quote_en}
                    onChange={(e) => setTmForm({ ...tmForm, quote_en: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={tmForm.is_nrb}
                    onChange={(e) => setTmForm({ ...tmForm, is_nrb: e.target.checked })}
                    className="h-4 w-4 accent-emerald-600"
                  />
                  <span>Show &ldquo;NRB Client&rdquo; Expatriate Verification Badge</span>
                </label>
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white"
                >
                  {editingTmId ? "Update Testimonial" : "Publish Testimonial"}
                </button>
              </form>

              <div className="space-y-3 rounded-3xl border border-border bg-card p-6 lg:col-span-6">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                  Client Testimonials ({data?.testimonials.length || 0})
                </h3>
                {data?.testimonials.map((tm) => (
                  <div
                    key={tm.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-border bg-background p-4 text-xs"
                  >
                    <div>
                      <p className="font-bold text-foreground">
                        {tm.clientName.bn} {tm.isNrb && <span className="text-emerald-600">(NRB)</span>}
                      </p>
                      <p className="mt-1 line-clamp-2 text-muted-foreground">{tm.quote.bn}</p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTmId(tm.id);
                          setTmForm({
                            client_name_bn: tm.clientName.bn,
                            client_name_en: tm.clientName.en,
                            role_bn: tm.role.bn,
                            role_en: tm.role.en,
                            location_bn: tm.location.bn,
                            location_en: tm.location.en,
                            project_type_bn: tm.projectType.bn,
                            project_type_en: tm.projectType.en,
                            quote_bn: tm.quote.bn,
                            quote_en: tm.quote.en,
                            rating: tm.rating,
                            is_nrb: tm.isNrb,
                            is_active: tm.is_active ?? true,
                          });
                        }}
                        className="cursor-pointer rounded-lg bg-primary/10 p-1.5 text-primary"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`testimonials/${tm.id}`, "DELETE");
                          notify("Testimonial deleted");
                          if (token) loadDashboard(token);
                        }}
                        className="cursor-pointer rounded-lg bg-red-500/10 p-1.5 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================
              10. AEO FAQs CRUD
             ========================================================= */}
          {activeModule === "faqs" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = editingFaqId
                    ? await apiRequest(`faqs/${editingFaqId}`, "PUT", faqForm)
                    : await apiRequest("faqs", "POST", faqForm);
                  if (ok && token) {
                    notify(editingFaqId ? "FAQ updated!" : "New AEO FAQ published!");
                    setEditingFaqId(null);
                    setFaqForm({
                      category: "general",
                      question_bn: "",
                      question_en: "",
                      answer_bn: "",
                      answer_en: "",
                      is_active: true,
                    });
                    loadDashboard(token);
                  }
                }}
                className="space-y-4 rounded-3xl border border-border bg-card p-6 lg:col-span-6"
              >
                <h2 className="text-lg font-extrabold text-foreground">
                  {editingFaqId ? "Edit AEO FAQ Entry" : "Add AEO Structured FAQ"}
                </h2>
                <input
                  type="text"
                  required
                  placeholder="প্রশ্ন (বাংলা) *"
                  value={faqForm.question_bn}
                  onChange={(e) => setFaqForm({ ...faqForm, question_bn: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Question (English) *"
                  value={faqForm.question_en}
                  onChange={(e) => setFaqForm({ ...faqForm, question_en: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="উত্তর (বাংলা) *"
                  value={faqForm.answer_bn}
                  onChange={(e) => setFaqForm({ ...faqForm, answer_bn: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Answer (English) *"
                  value={faqForm.answer_en}
                  onChange={(e) => setFaqForm({ ...faqForm, answer_en: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white"
                >
                  {editingFaqId ? "Save FAQ Changes" : "Publish FAQ"}
                </button>
              </form>

              <div className="space-y-3 rounded-3xl border border-border bg-card p-6 lg:col-span-6">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                  Active FAQPage JSON-LD Items ({data?.faqs.length || 0})
                </h3>
                {data?.faqs.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-border bg-background p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-foreground">{f.question.bn}</p>
                      <p className="mt-0.5 text-muted-foreground">{f.question.en}</p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingFaqId(f.id);
                          setFaqForm({
                            category: f.category || "general",
                            question_bn: f.question.bn,
                            question_en: f.question.en,
                            answer_bn: f.answer.bn,
                            answer_en: f.answer.en,
                            is_active: f.is_active ?? true,
                          });
                        }}
                        className="cursor-pointer rounded-lg bg-primary/10 p-1.5 text-primary"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`faqs/${f.id}`, "DELETE");
                          notify("FAQ deleted");
                          if (token) loadDashboard(token);
                        }}
                        className="cursor-pointer rounded-lg bg-red-500/10 p-1.5 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================
              11. SECURE MEDIA UPLOAD LIBRARY
             ========================================================= */}
          {activeModule === "media" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6">
                <div>
                  <h2 className="text-lg font-extrabold text-foreground">
                    Secure Media Library (Magic-Byte Verified, No-SVG XSS Protection)
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Upload 3D architectural renders, site photos, or team portraits (JPG, PNG, WebP up to 6MB) and copy URLs into any project or article.
                  </p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-700">
                  <Plus className="h-4 w-4" />
                  <span>{uploadingMedia ? "Uploading..." : "Upload New Image"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) await handleUploadImageFile(f, "projects");
                    }}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {data?.media.map((m) => (
                  <div key={m.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.public_url} alt={m.original_name} className="h-40 w-full object-cover bg-muted" />
                    <div className="p-3 text-xs">
                      <p className="truncate font-bold text-foreground">{m.original_name}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {(m.size_bytes / 1024).toFixed(1)} KB • {m.mime_type}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(m.public_url);
                            notify("Copied image URL to clipboard!");
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-primary/10 px-2.5 py-1 font-bold text-primary"
                        >
                          <Copy className="h-3 w-3" />
                          <span>Copy URL</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await apiRequest(`media/${m.id}`, "DELETE");
                            notify("Media deleted");
                            if (token) loadDashboard(token);
                          }}
                          className="cursor-pointer rounded-lg bg-red-500/10 p-1 text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =========================================================
              12. GA4, GTM & FACEBOOK PIXEL / META CAPI
             ========================================================= */}
          {activeModule === "tracking" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await apiRequest("tracking", "PUT", {
                  gtmId,
                  ga4Id,
                  fbPixelId,
                  metaCapiToken: metaCapiToken || undefined,
                  capiEnabled,
                });
                if (ok && token) {
                  setMetaCapiToken("");
                  notify("GA4, GTM & Meta Pixel/CAPI configuration saved & Redis cache refreshed!");
                  loadDashboard(token);
                }
              }}
              className="max-w-2xl space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-lg font-extrabold text-foreground">
                GA4, Google Tag Manager & Facebook Pixel + Server CAPI
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold">GTM Container ID</label>
                  <input
                    type="text"
                    value={gtmId}
                    onChange={(e) => setGtmId(e.target.value)}
                    placeholder="GTM-XXXXXXX"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold">GA4 Measurement ID</label>
                  <input
                    type="text"
                    value={ga4Id}
                    onChange={(e) => setGa4Id(e.target.value)}
                    placeholder="G-XXXXXXXXXX"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">Facebook / Meta Pixel ID</label>
                <input
                  type="text"
                  value={fbPixelId}
                  onChange={(e) => setFbPixelId(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">
                  Meta Conversions API (CAPI) Server Access Token{" "}
                  {data?.tracking.hasMetaToken && (
                    <span className="text-emerald-600">(Encrypted Server Token Active)</span>
                  )}
                </label>
                <input
                  type="password"
                  value={metaCapiToken}
                  onChange={(e) => setMetaCapiToken(e.target.value)}
                  placeholder="EAA... (Never exposed to browser JS bundle)"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={capiEnabled}
                  onChange={(e) => setCapiEnabled(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                <span>Enable Event-ID Deduplicated Server-Side Meta CAPI Forwarding</span>
              </label>
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white"
              >
                Save Marketing Configuration
              </button>
            </form>
          )}

          {/* =========================================================
              13. SECURITY HARDENING, PASSWORD & AUDIT LOGS
             ========================================================= */}
          {activeModule === "security" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await apiRequest("security/password", "PUT", secForm);
                    if (ok && token) {
                      setSecForm({ ...secForm, current_password: "", new_password: "" });
                      notify("Admin credentials & password updated securely!");
                      loadDashboard(token);
                    }
                  }}
                  className="space-y-4 rounded-3xl border border-border bg-card p-6"
                >
                  <h2 className="text-base font-extrabold text-foreground">
                    Update Admin Profile & Password
                  </h2>
                  <input
                    type="text"
                    value={secForm.name}
                    onChange={(e) => setSecForm({ ...secForm, name: e.target.value })}
                    placeholder="Admin Name"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="email"
                    value={secForm.email}
                    onChange={(e) => setSecForm({ ...secForm, email: e.target.value })}
                    placeholder="Admin Email"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="password"
                    required
                    value={secForm.current_password}
                    onChange={(e) => setSecForm({ ...secForm, current_password: e.target.value })}
                    placeholder="Current Password *"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="password"
                    required
                    value={secForm.new_password}
                    onChange={(e) => setSecForm({ ...secForm, new_password: e.target.value })}
                    placeholder="New Strong Password (min 8, upper/lower + number) *"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-white"
                  >
                    Update Password
                  </button>
                </form>

                <div className="rounded-3xl border border-border bg-card p-6 space-y-3">
                  <h3 className="text-sm font-extrabold text-foreground">
                    Active Sanctum Token Sessions ({data?.admin_user?.active_sessions || 1})
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Last Login IP: <strong>{data?.admin_user?.last_login_ip || "127.0.0.1"}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      await apiRequest("security/revoke-sessions", "POST");
                      notify("All other device tokens revoked!");
                      if (token) loadDashboard(token);
                    }}
                    className="cursor-pointer rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-500/20"
                  >
                    Revoke All Other Device Sessions
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 lg:col-span-7">
                <h2 className="mb-4 text-base font-extrabold text-foreground">
                  Immutable Admin & Security Audit Log (PostgreSQL)
                </h2>
                <div className="max-h-[540px] space-y-2 overflow-y-auto">
                  {data?.audit_logs.map((log) => (
                    <div
                      key={log.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-mono font-bold text-primary">{log.action}</span>
                        <span className="ml-2 text-muted-foreground">
                          by {log.user_email || "system"} {log.entity_type ? `• ${log.entity_type}` : ""}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {log.ip_address} • {new Date(log.created_at).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
