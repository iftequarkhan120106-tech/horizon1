"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Inbox,
  Sparkles,
  PhoneCall,
  Clock,
  CheckCircle2,
  Search,
  Filter,
  ArrowUpDown,
  RefreshCw,
  LogOut,
  ExternalLink,
  Phone,
  Mail,
  MessageSquare,
  Building,
  Calendar,
  Trash2,
  X,
  Eye,
  Loader2,
  Check,
} from "lucide-react";
import { InquiryRecord, InquiryStats, InquiryStatus } from "@/lib/db";

const STATUS_CONFIG: Record<
  InquiryStatus,
  { label: string; bg: string; text: string; border: string }
> = {
  NEW: {
    label: "NEW",
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    border: "border-emerald-200",
  },
  CONTACTED: {
    label: "CONTACTED",
    bg: "bg-blue-50",
    text: "text-blue-800",
    border: "border-blue-200",
  },
  IN_PROGRESS: {
    label: "IN PROGRESS",
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
  },
  COMPLETED: {
    label: "COMPLETED",
    bg: "bg-stone-100",
    text: "text-stone-700",
    border: "border-stone-200",
  },
};

export default function AdminDashboardPage() {
  const router = useRouter();

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [stats, setStats] = useState<InquiryStats>({
    total: 0,
    newCount: 0,
    contactedCount: 0,
    inProgressCount: 0,
    completedCount: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [authError, setAuthError] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>("admin@horizondigital.hq");

  // Filter & Search state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  // Selected Inquiry for Modal View
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Fetch enquiries and stats from API
  const fetchDashboardData = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      try {
        const queryParams = new URLSearchParams();
        if (searchTerm.trim()) queryParams.set("search", searchTerm.trim());
        if (statusFilter !== "ALL") queryParams.set("status", statusFilter);
        queryParams.set("sort", sortOrder);

        const res = await fetch(`/api/admin/inquiries?${queryParams.toString()}`);

        if (res.status === 401) {
          setAuthError(true);
          router.push("/admin/login");
          return;
        }

        const data = await res.json();
        if (data.success) {
          setInquiries(data.inquiries || []);
          if (data.stats) setStats(data.stats);
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [searchTerm, statusFilter, sortOrder, router]
  );

  // Initial Auth & Data Load
  useEffect(() => {
    let isMounted = true;

    async function initializeDashboard() {
      try {
        const res = await fetch("/api/admin/auth/me");
        if (!res.ok) {
          router.push("/admin/login");
          return;
        }
        const data = await res.json();
        if (data.authenticated && data.email && isMounted) {
          setAdminEmail(data.email);
        }
      } catch {
        router.push("/admin/login");
        return;
      }

      if (isMounted) {
        fetchDashboardData();
      }
    }

    initializeDashboard();

    return () => {
      isMounted = false;
    };
  }, [fetchDashboardData, router]);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Status Update
  const handleStatusChange = async (id: string, newStatus: InquiryStatus) => {
    setUpdatingStatus(true);
    setActionSuccess(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (data.success && data.inquiry) {
        // Update local state
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
        );
        if (selectedInquiry && selectedInquiry.id === id) {
          setSelectedInquiry({ ...selectedInquiry, status: newStatus });
        }
        setActionSuccess(`Status updated to ${newStatus}`);
        setTimeout(() => setActionSuccess(null), 3000);
        // Refresh stats
        fetchDashboardData(true);
      }
    } catch (err) {
      console.error("Status update error:", err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Handle Delete Inquiry
  const handleDeleteInquiry = async (id: string) => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
        setSelectedInquiry(null);
        setConfirmDelete(false);
        fetchDashboardData(true);
      }
    } catch (err) {
      console.error("Delete error:", err);
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (isoString: string) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCleanPhone = (phone: string) => {
    return phone.replace(/[^0-9+]/g, "");
  };

  if (authError) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#121312]">
      {/* 1. TOP ADMIN NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 group focus:outline-none"
              title="Horizon Digital Home"
            >
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#121312]">
                HORIZON DIGITAL
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E3B2E] inline-block" />
            </Link>
            <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-widest bg-[#E4ECE8] text-[#0E3B2E] rounded border border-[#0E3B2E]/20">
              Admin CRM
            </span>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="hidden md:flex items-center gap-2 text-xs text-[#615E59]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{adminEmail}</span>
            </div>

            <Link
              href="/"
              target="_blank"
              className="btn-editorial-secondary text-xs uppercase tracking-wider font-semibold py-2 px-3 sm:px-4 flex items-center gap-1.5"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 text-[#615E59] hover:text-red-700 hover:bg-red-50 rounded transition-colors focus:outline-none flex items-center gap-1.5 text-xs font-semibold"
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Header Title & Subheading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
              Client Inquiries & CRM
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#121312] mt-1">
              Enquiry Management
            </h1>
          </div>

          <button
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            className="btn-editorial-secondary text-xs uppercase tracking-wider font-semibold py-2.5 px-4 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh Enquiries</span>
          </button>
        </div>

        {/* 2. OVERVIEW METRIC CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {/* Total Enquiries */}
          <button
            type="button"
            onClick={() => setStatusFilter("ALL")}
            className={`text-left p-5 bg-[#FAF8F5] border transition-all rounded-xs hover:border-[#0E3B2E] ${
              statusFilter === "ALL"
                ? "border-[#0E3B2E] bg-[#FCFAF6] ring-1 ring-[#0E3B2E]/20"
                : "border-[#E5E0D8]"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#615E59]">
                Total
              </span>
              <Inbox className="w-4 h-4 text-[#0E3B2E]" />
            </div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-[#121312]">
              {stats.total}
            </p>
            <p className="text-[11px] text-[#8C877E] mt-1">All incoming enquiries</p>
          </button>

          {/* New Enquiries */}
          <button
            type="button"
            onClick={() => setStatusFilter("NEW")}
            className={`text-left p-5 bg-[#FAF8F5] border transition-all rounded-xs hover:border-emerald-600 ${
              statusFilter === "NEW"
                ? "border-emerald-600 bg-emerald-50/40 ring-1 ring-emerald-600/30"
                : "border-[#E5E0D8]"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
                New
              </span>
              <Sparkles className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-emerald-900">
              {stats.newCount}
            </p>
            <p className="text-[11px] text-emerald-700/80 mt-1">Awaiting review</p>
          </button>

          {/* Contacted */}
          <button
            type="button"
            onClick={() => setStatusFilter("CONTACTED")}
            className={`text-left p-5 bg-[#FAF8F5] border transition-all rounded-xs hover:border-blue-600 ${
              statusFilter === "CONTACTED"
                ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600/30"
                : "border-[#E5E0D8]"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-semibold text-blue-800">
                Contacted
              </span>
              <PhoneCall className="w-4 h-4 text-blue-600" />
            </div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-blue-900">
              {stats.contactedCount}
            </p>
            <p className="text-[11px] text-blue-700/80 mt-1">Response initiated</p>
          </button>

          {/* In Progress */}
          <button
            type="button"
            onClick={() => setStatusFilter("IN_PROGRESS")}
            className={`text-left p-5 bg-[#FAF8F5] border transition-all rounded-xs hover:border-amber-600 ${
              statusFilter === "IN_PROGRESS"
                ? "border-amber-600 bg-amber-50/40 ring-1 ring-amber-600/30"
                : "border-[#E5E0D8]"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-800">
                In Progress
              </span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-amber-900">
              {stats.inProgressCount}
            </p>
            <p className="text-[11px] text-amber-700/80 mt-1">Active discussion</p>
          </button>

          {/* Completed */}
          <button
            type="button"
            onClick={() => setStatusFilter("COMPLETED")}
            className={`text-left p-5 bg-[#FAF8F5] border transition-all rounded-xs col-span-2 sm:col-span-1 hover:border-stone-600 ${
              statusFilter === "COMPLETED"
                ? "border-stone-600 bg-stone-100/60 ring-1 ring-stone-600/30"
                : "border-[#E5E0D8]"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-semibold text-stone-700">
                Completed
              </span>
              <CheckCircle2 className="w-4 h-4 text-stone-600" />
            </div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              {stats.completedCount}
            </p>
            <p className="text-[11px] text-stone-600/80 mt-1">Closed / converted</p>
          </button>
        </div>

        {/* 3. SEARCH & FILTER TOOLBAR */}
        <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-4 sm:p-5 rounded-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#8C877E] absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by name, email, phone, company, service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#FCFAF6] border border-[#E5E0D8] text-sm text-[#121312] placeholder-[#8C877E] focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-3 text-[#8C877E] hover:text-[#121312]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Status Filter */}
            <div className="md:col-span-3 flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#615E59] shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter enquiries by status"
                className="w-full px-3 py-2.5 bg-[#FCFAF6] border border-[#E5E0D8] text-xs font-semibold uppercase tracking-wider text-[#121312] focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors cursor-pointer"
              >
                <option value="ALL">All Statuses ({stats.total})</option>
                <option value="NEW">NEW ({stats.newCount})</option>
                <option value="CONTACTED">CONTACTED ({stats.contactedCount})</option>
                <option value="IN_PROGRESS">IN PROGRESS ({stats.inProgressCount})</option>
                <option value="COMPLETED">COMPLETED ({stats.completedCount})</option>
              </select>
            </div>

            {/* Sort Order */}
            <div className="md:col-span-3 flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-[#615E59] shrink-0" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
                aria-label="Sort enquiries by date"
                className="w-full px-3 py-2.5 bg-[#FCFAF6] border border-[#E5E0D8] text-xs font-semibold uppercase tracking-wider text-[#121312] focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors cursor-pointer"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="oldest">Sort: Oldest First</option>
              </select>
            </div>
          </div>

          {/* Active Filter summary */}
          {(searchTerm || statusFilter !== "ALL") && (
            <div className="flex items-center gap-2 text-xs text-[#615E59] pt-2 border-t border-[#E5E0D8]/60">
              <span>Active filters:</span>
              {statusFilter !== "ALL" && (
                <span className="px-2 py-0.5 bg-[#E4ECE8] text-[#0E3B2E] font-semibold rounded">
                  Status: {statusFilter}
                </span>
              )}
              {searchTerm && (
                <span className="px-2 py-0.5 bg-[#E4ECE8] text-[#0E3B2E] font-semibold rounded">
                  Search: &quot;{searchTerm}&quot;
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("ALL");
                }}
                className="ml-auto text-xs text-[#0E3B2E] hover:underline font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* 4. ENQUIRY LIST */}
        {loading ? (
          <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-16 text-center space-y-3 rounded-xs">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#0E3B2E]" />
            <p className="text-sm font-medium text-[#615E59]">Loading client enquiries...</p>
          </div>
        ) : inquiries.length === 0 ? (
          <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-16 text-center space-y-4 rounded-xs">
            <Inbox className="w-12 h-12 mx-auto text-[#8C877E]" />
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-semibold text-[#121312]">
                No Enquiries Found
              </h2>
              <p className="text-xs text-[#615E59] max-w-sm mx-auto">
                {searchTerm || statusFilter !== "ALL"
                  ? "No enquiries match your current search or filter criteria. Try adjusting filters."
                  : "No enquiries have been submitted yet. Test the contact form on the public website."}
              </p>
            </div>
            {(searchTerm || statusFilter !== "ALL") && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("ALL");
                }}
                className="btn-editorial-secondary text-xs uppercase tracking-wider py-2 px-4 inline-block"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div>
            {/* Desktop Table View (>= 768px) */}
            <div className="hidden md:block bg-[#FAF8F5] border border-[#E5E0D8] rounded-xs overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#EFECE6] border-b border-[#E5E0D8] text-[11px] uppercase tracking-wider font-semibold text-[#615E59]">
                      <th className="py-3.5 px-4">Client / Name</th>
                      <th className="py-3.5 px-4">Contact Info</th>
                      <th className="py-3.5 px-4">Service</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Submitted Date</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8] text-sm">
                    {inquiries.map((inquiry) => {
                      const statusStyle =
                        STATUS_CONFIG[inquiry.status] || STATUS_CONFIG.NEW;

                      return (
                        <tr
                          key={inquiry.id}
                          className="hover:bg-[#FCFAF6] transition-colors group"
                        >
                          {/* Name & Company */}
                          <td className="py-4 px-4">
                            <div className="font-medium text-[#121312] group-hover:text-[#0E3B2E] transition-colors">
                              {inquiry.name}
                            </div>
                            {inquiry.company ? (
                              <div className="text-xs text-[#615E59] flex items-center gap-1 mt-0.5">
                                <Building className="w-3 h-3 text-[#8C877E]" />
                                <span>{inquiry.company}</span>
                              </div>
                            ) : (
                              <span className="text-[11px] text-[#8C877E] italic">Individual</span>
                            )}
                          </td>

                          {/* Email & Phone (Clickable direct links) */}
                          <td className="py-4 px-4 space-y-1">
                            <div>
                              <a
                                href={`mailto:${inquiry.email}`}
                                className="text-xs text-[#0E3B2E] hover:underline font-medium flex items-center gap-1.5"
                                title="Compose email reply"
                              >
                                <Mail className="w-3 h-3 shrink-0 text-[#0E3B2E]" />
                                <span className="truncate max-w-[180px]">{inquiry.email}</span>
                              </a>
                            </div>
                            <div>
                              <a
                                href={`tel:${formatCleanPhone(inquiry.phone)}`}
                                className="text-xs text-[#615E59] hover:text-[#0E3B2E] hover:underline flex items-center gap-1.5"
                                title="Initiate phone call"
                              >
                                <Phone className="w-3 h-3 shrink-0 text-[#8C877E]" />
                                <span>{inquiry.phone}</span>
                              </a>
                            </div>
                          </td>

                          {/* Service */}
                          <td className="py-4 px-4">
                            <span className="text-xs font-semibold text-[#121312]">
                              {inquiry.service}
                            </span>
                          </td>

                          {/* Status Badge */}
                          <td className="py-4 px-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                            >
                              {statusStyle.label}
                            </span>
                          </td>

                          {/* Date */}
                          <td className="py-4 px-4 text-xs text-[#615E59]">
                            {formatDate(inquiry.created_at)}
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-4 text-right">
                            <button
                              onClick={() => {
                                setSelectedInquiry(inquiry);
                                setConfirmDelete(false);
                              }}
                              className="btn-editorial-primary text-xs uppercase tracking-wider py-1.5 px-3 inline-flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards View (< 768px) */}
            <div className="md:hidden space-y-4">
              {inquiries.map((inquiry) => {
                const statusStyle =
                  STATUS_CONFIG[inquiry.status] || STATUS_CONFIG.NEW;

                return (
                  <div
                    key={inquiry.id}
                    className="bg-[#FAF8F5] border border-[#E5E0D8] p-5 rounded-xs shadow-xs space-y-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#121312]">
                          {inquiry.name}
                        </h3>
                        {inquiry.company && (
                          <p className="text-xs text-[#615E59] flex items-center gap-1 mt-0.5">
                            <Building className="w-3 h-3" />
                            {inquiry.company}
                          </p>
                        )}
                      </div>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded border shrink-0 ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                      >
                        {statusStyle.label}
                      </span>
                    </div>

                    <div className="text-xs space-y-1.5 pt-2 border-t border-[#E5E0D8]/60">
                      <div className="flex items-center justify-between text-[#615E59]">
                        <span>Service:</span>
                        <span className="font-semibold text-[#121312]">{inquiry.service}</span>
                      </div>
                      <div className="flex items-center justify-between text-[#615E59]">
                        <span>Date:</span>
                        <span>{formatDate(inquiry.created_at)}</span>
                      </div>
                    </div>

                    {/* Quick Direct Actions for Mobile */}
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      <a
                        href={`tel:${formatCleanPhone(inquiry.phone)}`}
                        className="p-2 text-center text-xs bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] rounded flex flex-col items-center justify-center gap-1 hover:border-[#0E3B2E]"
                      >
                        <Phone className="w-4 h-4 text-[#0E3B2E]" />
                        <span className="text-[10px] font-medium">Call</span>
                      </a>
                      <a
                        href={`mailto:${inquiry.email}`}
                        className="p-2 text-center text-xs bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] rounded flex flex-col items-center justify-center gap-1 hover:border-[#0E3B2E]"
                      >
                        <Mail className="w-4 h-4 text-[#0E3B2E]" />
                        <span className="text-[10px] font-medium">Email</span>
                      </a>
                      <button
                        onClick={() => {
                          setSelectedInquiry(inquiry);
                          setConfirmDelete(false);
                        }}
                        className="p-2 text-center text-xs bg-[#0E3B2E] text-[#FAF8F5] rounded flex flex-col items-center justify-center gap-1 font-semibold"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="text-[10px]">Details</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* 5. FULL ENQUIRY DETAIL MODAL / DRAWER */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="bg-[#FAF8F5] border border-[#E5E0D8] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xs shadow-xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-[#E5E0D8] flex items-center justify-between sticky top-0 bg-[#FAF8F5] z-10">
              <div className="flex items-center gap-3">
                <span className="font-serif text-xl font-bold text-[#121312]">
                  Enquiry Details
                </span>
                <span
                  className={`px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${
                    STATUS_CONFIG[selectedInquiry.status]?.bg || ""
                  } ${STATUS_CONFIG[selectedInquiry.status]?.text || ""} ${
                    STATUS_CONFIG[selectedInquiry.status]?.border || ""
                  }`}
                >
                  {selectedInquiry.status}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="p-1 text-[#8C877E] hover:text-[#121312] rounded transition-colors focus:outline-none"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 flex-grow">
              {actionSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{actionSuccess}</span>
                </div>
              )}

              {/* Client Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FCFAF6] border border-[#E5E0D8] p-4 rounded-xs text-sm">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#615E59] block">
                    Client Full Name
                  </span>
                  <p className="font-medium text-[#121312] text-base mt-0.5">
                    {selectedInquiry.name}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#615E59] block">
                    Company / Organization
                  </span>
                  <p className="font-medium text-[#121312] mt-0.5">
                    {selectedInquiry.company || "Not Specified (Individual)"}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#615E59] block">
                    Service Requested
                  </span>
                  <p className="font-semibold text-[#0E3B2E] mt-0.5">
                    {selectedInquiry.service}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#615E59] block">
                    Submission Timestamp
                  </span>
                  <p className="text-xs text-[#615E59] mt-0.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(selectedInquiry.created_at)}
                  </p>
                </div>
              </div>

              {/* Direct Communication Channels */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#615E59] block">
                  Direct Contact & Replies
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Email */}
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#0E3B2E] transition-colors rounded-xs flex items-center gap-2.5 text-xs text-[#121312] font-medium"
                  >
                    <Mail className="w-4 h-4 text-[#0E3B2E] shrink-0" />
                    <span className="truncate">Email Client</span>
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${formatCleanPhone(selectedInquiry.phone)}`}
                    className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#0E3B2E] transition-colors rounded-xs flex items-center gap-2.5 text-xs text-[#121312] font-medium"
                  >
                    <Phone className="w-4 h-4 text-[#0E3B2E] shrink-0" />
                    <span className="truncate">Call {selectedInquiry.phone}</span>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${formatCleanPhone(selectedInquiry.phone).replace("+", "")}?text=Hello%20${encodeURIComponent(
                      selectedInquiry.name
                    )}%2C%20thank%20you%20for%20contacting%20Horizon%20Digital%20regarding%20${encodeURIComponent(
                      selectedInquiry.service
                    )}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#0E3B2E] transition-colors rounded-xs flex items-center gap-2.5 text-xs text-[#121312] font-medium"
                  >
                    <MessageSquare className="w-4 h-4 text-[#0E3B2E] shrink-0" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>

              {/* Message Box */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#615E59] block">
                  Project Scope & Message
                </span>
                <div className="p-4 bg-[#FCFAF6] border border-[#E5E0D8] rounded-xs text-sm text-[#121312] leading-relaxed whitespace-pre-wrap">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Status Management Bar */}
              <div className="space-y-2 pt-2 border-t border-[#E5E0D8]">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#615E59] block">
                  Update Enquiry Status
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    disabled={updatingStatus || selectedInquiry.status === "NEW"}
                    onClick={() => handleStatusChange(selectedInquiry.id, "NEW")}
                    className={`py-2 px-3 text-xs uppercase tracking-wider font-bold rounded border transition-colors cursor-pointer ${
                      selectedInquiry.status === "NEW"
                        ? "bg-emerald-100 border-emerald-600 text-emerald-900"
                        : "bg-[#FAF8F5] border-[#E5E0D8] text-[#615E59] hover:border-emerald-600 hover:text-emerald-800"
                    }`}
                  >
                    Mark NEW
                  </button>

                  <button
                    type="button"
                    disabled={updatingStatus || selectedInquiry.status === "CONTACTED"}
                    onClick={() => handleStatusChange(selectedInquiry.id, "CONTACTED")}
                    className={`py-2 px-3 text-xs uppercase tracking-wider font-bold rounded border transition-colors cursor-pointer ${
                      selectedInquiry.status === "CONTACTED"
                        ? "bg-blue-100 border-blue-600 text-blue-900"
                        : "bg-[#FAF8F5] border-[#E5E0D8] text-[#615E59] hover:border-blue-600 hover:text-blue-800"
                    }`}
                  >
                    Mark CONTACTED
                  </button>

                  <button
                    type="button"
                    disabled={updatingStatus || selectedInquiry.status === "IN_PROGRESS"}
                    onClick={() => handleStatusChange(selectedInquiry.id, "IN_PROGRESS")}
                    className={`py-2 px-3 text-xs uppercase tracking-wider font-bold rounded border transition-colors cursor-pointer ${
                      selectedInquiry.status === "IN_PROGRESS"
                        ? "bg-amber-100 border-amber-600 text-amber-900"
                        : "bg-[#FAF8F5] border-[#E5E0D8] text-[#615E59] hover:border-amber-600 hover:text-amber-800"
                    }`}
                  >
                    Mark IN PROGRESS
                  </button>

                  <button
                    type="button"
                    disabled={updatingStatus || selectedInquiry.status === "COMPLETED"}
                    onClick={() => handleStatusChange(selectedInquiry.id, "COMPLETED")}
                    className={`py-2 px-3 text-xs uppercase tracking-wider font-bold rounded border transition-colors cursor-pointer ${
                      selectedInquiry.status === "COMPLETED"
                        ? "bg-stone-200 border-stone-600 text-stone-900"
                        : "bg-[#FAF8F5] border-[#E5E0D8] text-[#615E59] hover:border-stone-600 hover:text-stone-800"
                    }`}
                  >
                    Mark COMPLETED
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer / Delete Option */}
            <div className="p-4 sm:p-6 bg-[#EFECE6] border-t border-[#E5E0D8] flex flex-col sm:flex-row items-center justify-between gap-4">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="text-xs text-red-700 hover:text-red-900 hover:underline flex items-center gap-1.5 font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete this Enquiry</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-red-800 font-semibold">Confirm delete?</span>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                    className="px-3 py-1 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded uppercase tracking-wider"
                  >
                    {deleting ? "Deleting..." : "Yes, Delete"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-3 py-1 bg-stone-200 text-stone-800 text-xs font-semibold rounded"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="btn-editorial-secondary text-xs uppercase tracking-wider py-2 px-6 w-full sm:w-auto"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
