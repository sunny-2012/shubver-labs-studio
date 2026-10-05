import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Loader2, LogOut, RefreshCw, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import type { BusinessDiscoveryRow } from "@/integrations/supabase/database.types";
import { LeadDrawer } from "@/components/admin/LeadDrawer";
import { STATUSES, STATUS_STYLES, formatDate, statusOf } from "@/components/admin/lead-utils";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Lead CRM — ShubVer Labs Admin" },
      { name: "description", content: "Internal ShubVer Labs CRM: track, qualify and manage business discovery leads." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Lead CRM — ShubVer Labs Admin" },
      { property: "og:description", content: "Internal ShubVer Labs CRM: track, qualify and manage business discovery leads." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

const ALL = "All";

function AdminPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [leads, setLeads] = useState<BusinessDiscoveryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>(ALL);
  const [timelineFilter, setTimelineFilter] = useState<string>(ALL);
  const [typeFilter, setTypeFilter] = useState<string>(ALL);
  const [selected, setSelected] = useState<BusinessDiscoveryRow | null>(null);

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data, error: authError }) => {
      if (!active) return;
      if (authError || !data.user) {
        navigate({ to: "/login", replace: true });
        return;
      }
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") navigate({ to: "/login", replace: true });
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [navigate]);

  const load = async () => {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from("business_discovery")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (fetchError) {
      setError(fetchError.message);
      return;
    }
    setLeads(data ?? []);
  };

  useEffect(() => {
    if (ready) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const timelines = useMemo(
    () => [ALL, ...Array.from(new Set(leads.map((l) => l.timeline).filter(Boolean) as string[]))],
    [leads],
  );
  const types = useMemo(
    () => [ALL, ...Array.from(new Set(leads.map((l) => l.business_type).filter(Boolean) as string[]))],
    [leads],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((l) => {
      if (statusFilter !== ALL && statusOf(l.status) !== statusFilter) return false;
      if (timelineFilter !== ALL && l.timeline !== timelineFilter) return false;
      if (typeFilter !== ALL && l.business_type !== typeFilter) return false;
      if (!q) return true;
      return [l.full_name, l.business_name, l.email]
        .some((v) => (v ?? "").toLowerCase().includes(q));
    });
  }, [leads, query, statusFilter, timelineFilter, typeFilter]);

  const stats = useMemo(() => {
    const counts: Record<string, number> = Object.fromEntries(STATUSES.map((s) => [s, 0]));
    leads.forEach((l) => {
      const s = statusOf(l.status);
      if (s in counts) counts[s] += 1;
    });
    return [{ label: "Total Leads", value: leads.length }, ...STATUSES.map((s) => ({ label: s === "New" ? "New Leads" : s, value: counts[s] }))];
  }, [leads]);

  const updateLead = (updated: BusinessDiscoveryRow) => {
    setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    setSelected((prev) => (prev && prev.id === updated.id ? updated : prev));
  };

  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    setSelected(null);
  };

  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const deleteLeadFromTable = async (lead: BusinessDiscoveryRow) => {
    setDeletingId(lead.id);
    const { error: deleteError } = await supabase
      .from("business_discovery")
      .delete()
      .eq("id", lead.id);
    setDeletingId(null);
    setConfirmingId(null);
    if (deleteError) {
      console.error("[CRM] delete failed", deleteError);
      toast.error("Couldn't delete lead", { description: deleteError.message });
      return;
    }
    toast.success("Lead deleted");
    deleteLead(lead.id);
  };

  const changeStatus = async (lead: BusinessDiscoveryRow, status: string) => {
    const previous = lead.status;
    const authResult = await supabase.auth.getUser();
    console.info("[CRM] auth.getUser() before status update", authResult);

    if (authResult.error || !authResult.data.user) {
      console.error("[CRM] status update authentication failed", authResult.error);
      toast.error("Your session has expired", { description: "Sign in again to update this lead." });
      updateLead({ ...lead, status: previous });
      navigate({ to: "/login", replace: true });
      return;
    }

    const { error: updateError } = await supabase
      .from("business_discovery")
      .update({ status })
      .eq("id", lead.id);

    if (updateError) {
      console.error("[CRM] status update failed", updateError);
      toast.error("Couldn't update status", { description: updateError.message });
      updateLead({ ...lead, status: previous });
      return;
    }

    updateLead({ ...lead, status });
    toast.success(`Status set to ${status}`);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  if (!ready) {
    return (
      <main className="grid min-h-dvh place-items-center bg-background text-sm text-foreground/50">
        Checking your session…
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-background px-5 py-8 text-foreground md:px-10 md:py-12">
      <div
        aria-hidden
        className="pointer-events-none fixed left-1/2 top-0 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[160px]"
      />
      <div className="relative mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary/80">ShubVer Labs CRM</p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight tracking-tight md:text-5xl">
              Lead <span className="italic text-primary">pipeline.</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void load()}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-foreground/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              <RefreshCw size={14} strokeWidth={1.8} aria-hidden className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-foreground/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              <LogOut size={14} strokeWidth={1.8} aria-hidden /> Sign out
            </button>
          </div>
        </header>

        {/* stats */}
        <section className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-foreground/45">{s.label}</p>
              {loading ? (
                <div className="mt-3 h-8 w-12 animate-pulse rounded-md bg-white/[0.07]" />
              ) : (
                <p className="mt-2 font-[family-name:var(--font-display)] text-4xl leading-none tracking-tight">
                  {s.value}
                </p>
              )}
            </div>
          ))}
        </section>

        {/* controls */}
        <section className="mt-8 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search size={15} strokeWidth={1.8} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
            <label htmlFor="lead-search" className="sr-only">Search leads</label>
            <input
              id="lead-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, business or email"
              className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-11 pr-4 text-sm placeholder:text-foreground/35 transition-colors duration-300 focus:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            />
          </div>
          {[
            { id: "status", label: "Status", value: statusFilter, set: setStatusFilter, options: [ALL, ...STATUSES] },
            { id: "timeline", label: "Timeline", value: timelineFilter, set: setTimelineFilter, options: timelines },
            { id: "type", label: "Business Type", value: typeFilter, set: setTypeFilter, options: types },
          ].map((f) => (
            <div key={f.id}>
              <label htmlFor={`filter-${f.id}`} className="sr-only">{f.label}</label>
              <select
                id={`filter-${f.id}`}
                value={f.value}
                onChange={(e) => f.set(e.target.value)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-foreground/75 transition-colors duration-300 focus:border-primary/40 focus:outline-none"
              >
                {f.options.map((o) => (
                  <option key={o} value={o} className="bg-[#1A1F2B]">
                    {o === ALL ? `${f.label}: All` : o}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </section>

        {/* table */}
        <section className="glass-card mt-6 overflow-hidden rounded-3xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-[0.16em] text-foreground/45">
                  {["Name", "Business", "Email", "Phone", "Business Type", "Timeline", "Budget", "Primary Goal", "Status", "Created", ""].map((h) => (
                    <th key={h} className="whitespace-nowrap px-5 py-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading &&
                  Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i} className="border-b border-white/[0.05]">
                      {Array.from({ length: 11 }).map((__, j) => (
                        <td key={j} className="px-5 py-4">
                          <div className="h-3.5 w-full animate-pulse rounded bg-white/[0.06]" />
                        </td>
                      ))}
                    </tr>
                  ))}

                {!loading && filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelected(lead)}
                    className="cursor-pointer border-b border-white/[0.05] transition-colors duration-200 hover:bg-white/[0.035]"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium">{lead.full_name?.trim() || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/70">{lead.business_name?.trim() || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/70">{lead.email || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/70">{lead.phone || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/70">{lead.business_type || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/70">{lead.timeline || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/70">{lead.budget || "—"}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/70">{lead.primary_goal || "—"}</td>
                    <td className="px-5 py-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        aria-label={`Status for ${lead.full_name ?? "lead"}`}
                        value={statusOf(lead.status)}
                        onChange={(e) => void changeStatus(lead, e.target.value)}
                        className={`rounded-full border px-3 py-1.5 text-xs transition-colors duration-300 focus:outline-none ${STATUS_STYLES[statusOf(lead.status)] ?? "border-white/10 bg-white/[0.03] text-foreground/70"}`}
                      >
                        {(STATUSES as readonly string[]).includes(statusOf(lead.status)) ? null : (
                          <option value={statusOf(lead.status)} className="bg-[#1A1F2B] text-foreground">
                            {statusOf(lead.status)}
                          </option>
                        )}
                        {STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-[#1A1F2B] text-foreground">
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-foreground/55">{formatDate(lead.created_at)}</td>
                    <td className="px-5 py-4" onClick={(e) => e.stopPropagation()}>
                      {confirmingId === lead.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void deleteLeadFromTable(lead)}
                            disabled={deletingId === lead.id}
                            className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-400 disabled:opacity-60"
                          >
                            {deletingId === lead.id && <Loader2 size={12} className="animate-spin" aria-hidden />}
                            {deletingId === lead.id ? "Deleting…" : "Confirm"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingId(null)}
                            disabled={deletingId === lead.id}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-foreground/60 transition-colors hover:text-foreground"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmingId(lead.id)}
                          aria-label={`Delete ${lead.full_name ?? "lead"}`}
                          title="Delete lead"
                          className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-foreground/45 transition-all duration-300 hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-300"
                        >
                          <Trash2 size={14} strokeWidth={1.8} aria-hidden />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={11} className="px-5 py-16 text-center text-sm text-foreground/50">
                      {error ? `Couldn't load leads: ${error}` : "No leads match your filters yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-4 text-xs text-foreground/40">
          Showing {loading ? "…" : filtered.length} of {leads.length} leads
        </p>
      </div>

      <LeadDrawer lead={selected} onClose={() => setSelected(null)} onUpdated={updateLead} onDeleted={deleteLead} />
    </main>
  );
}
