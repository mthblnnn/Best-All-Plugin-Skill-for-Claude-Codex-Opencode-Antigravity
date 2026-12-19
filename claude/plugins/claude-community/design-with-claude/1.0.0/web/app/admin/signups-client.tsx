"use client";

import { useState, useEffect, useCallback } from "react";
import {
  AuthGate,
  ErrorBanner,
  PageHeader,
  Pill,
  StatBand,
  TableShell,
  fmtDate,
  fmtRelative,
  styles as s,
} from "./_ui";

type Signup = {
  token_hash: string;
  email: string;
  status: string;
  command_count: number;
  created_at: string;
  last_seen_at: string;
};

type Pagination = { page: number; limit: number; total: number; totalPages: number };
type Stats = { total: number; paid: number; free: number };

const statusTone = (status: string): "success" | "danger" | "neutral" =>
  status === "paid" ? "success" : status === "cancelled" ? "danger" : "neutral";

export default function SignupsClient({ initialAuth = false }: { initialAuth?: boolean }) {
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuth);
  const [rows, setRows] = useState<Signup[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRows = useCallback(
    async (page = 1) => {
      setIsLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({ page: String(page), limit: "50" });
        if (statusFilter !== "all") params.set("status", statusFilter);
        if (searchQuery) params.set("search", searchQuery);
        const res = await fetch(`/api/admin/signups?${params}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to fetch signups");
          return;
        }
        setRows(data.signups);
        setPagination(data.pagination);
        if (data.stats) setStats(data.stats);
      } catch {
        setError("Failed to fetch signups");
      } finally {
        setIsLoading(false);
      }
    },
    [statusFilter, searchQuery],
  );

  useEffect(() => {
    if (isAuthenticated) fetchRows(1);
  }, [isAuthenticated, fetchRows]);

  const exportCsv = async () => {
    const params = new URLSearchParams({ limit: "10000" });
    if (statusFilter !== "all") params.set("status", statusFilter);
    const res = await fetch(`/api/admin/signups?${params}`);
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to export");
      return;
    }
    const csv = [
      "Email,Status,Commands,Created,Last Seen",
      ...data.signups.map(
        (x: Signup) =>
          `${x.email},${x.status},${x.command_count},${x.created_at},${x.last_seen_at}`,
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dwic-signups-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isAuthenticated) return <AuthGate onAuthenticated={() => setIsAuthenticated(true)} />;

  return (
    <>
      <PageHeader
        eyebrow="Signups · /get-started"
        title="Email captures"
        description="Every email submitted through the get-started form."
        actions={
          <button className={s.btnPrimary} onClick={exportCsv}>
            Export CSV
          </button>
        }
      />

      {stats && (
        <StatBand
          items={[
            { label: "Total", value: stats.total, tone: "accent" },
            { label: "Paid", value: stats.paid, tone: "success" },
            { label: "Free", value: stats.free, tone: "muted" },
            {
              label: "Conversion",
              value: stats.total > 0 ? `${Math.round((stats.paid / stats.total) * 100)}%` : "—",
              hint: "paid / total",
            },
          ]}
        />
      )}

      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

      <div className={s.filters}>
        <div className={s.search}>
          <span className={s.searchIcon} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="text"
            className={s.searchInput}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setSearchQuery(searchInput);
            }}
            placeholder="Search by email…"
          />
        </div>
        <select
          className={s.select}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="free">Free</option>
          <option value="paid">Paid</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <button className={s.btnGhost} onClick={() => setSearchQuery(searchInput)}>
          Search
        </button>
      </div>

      <TableShell
        loading={isLoading}
        empty="No signups found"
        emptyHint="Try a different filter or search term."
        columns={[
          { label: "Email" },
          { label: "Status" },
          { label: "Commands", align: "right" },
          { label: "Joined" },
          { label: "Last seen" },
        ]}
        rows={rows.map((x) => (
          <tr key={x.token_hash}>
            <td className={`${s.td} ${s.tdEmail}`}>{x.email}</td>
            <td className={s.td}>
              <Pill tone={statusTone(x.status)}>{x.status}</Pill>
            </td>
            <td className={`${s.td} ${s.tdRight}`}>
              <span className={`${s.mono} ${s.tnum}`}>{x.command_count}</span>
            </td>
            <td className={s.td}>{fmtDate(x.created_at)}</td>
            <td className={s.td} title={new Date(x.last_seen_at).toLocaleString()}>
              {fmtRelative(x.last_seen_at)}
            </td>
          </tr>
        ))}
        pagination={
          pagination
            ? {
                page: pagination.page,
                totalPages: pagination.totalPages,
                total: pagination.total,
                limit: pagination.limit,
                onPage: fetchRows,
              }
            : undefined
        }
      />
    </>
  );
}
